import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { usePartners } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { Partner, PartnerType, PartnerStatus } from '@/types';

const TYPES: PartnerType[] = ['MAIN_PARTNER', 'TECH_PARTNER', 'MEDIA_PARTNER', 'EVENT_PARTNER'];
const TYPE_LABELS: Record<PartnerType, string> = { MAIN_PARTNER: 'Главный партнёр', TECH_PARTNER: 'Технический партнёр', MEDIA_PARTNER: 'Медиа-партнёр', EVENT_PARTNER: 'Партнёр мероприятий' };

export function AdminPartnersPage() {
  const { partners, loading, error, createPartner, updatePartner, deletePartner, uploadLogo } = usePartners();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [formData, setFormData] = useState<Partial<Partner>>({});
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => { setEditingPartner(null); setFormData({ name: '', type: 'TECH_PARTNER', status: 'ACTIVE' }); setLogoFile(null); setIsModalOpen(true); };
  const openEditModal = (partner: Partner) => { setEditingPartner(partner); setFormData(partner); setLogoFile(null); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingPartner(null); setFormData({}); setLogoFile(null); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!formData.name) return;
    setSaving(true);
    try {
      if (editingPartner) {
        let logoUrl = formData.logo;
        if (logoFile) { const url = await uploadLogo(logoFile, editingPartner.id); if (url) logoUrl = url; }
        await updatePartner(editingPartner.id, { ...formData, logo: logoUrl });
      } else {
        const newPartner = await createPartner({ name: formData.name!, type: formData.type as PartnerType, status: (formData.status as PartnerStatus) || 'ACTIVE' });
        if (newPartner && logoFile) { const url = await uploadLogo(logoFile, newPartner.id); if (url) await updatePartner(newPartner.id, { logo: url }); }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить партнёра?')) await deletePartner(id); };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-3xl text-white">Партнёры</h1><p className="text-muted mt-1">Управление партнёрами</p></div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {partners.length === 0 ? (<Card className="p-8 text-center"><p className="text-muted">Нет партнёров</p><Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первого</Button></Card>) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {partners.map((partner) => (
            <Card key={partner.id} className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-surface-hover rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">{partner.logo ? <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" /> : <ImageIcon className="w-6 h-6 text-muted" />}</div>
                <div className="flex-1 min-w-0"><h3 className="font-display font-bold text-white truncate">{partner.name}</h3><p className="text-muted text-sm">{TYPE_LABELS[partner.type] || partner.type}</p><span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-mono `}>{partner.status === 'ACTIVE' ? 'Активен' : 'Неактивен'}</span></div>
                <div className="flex gap-1"><button onClick={() => openEditModal(partner)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-4 h-4" /></button><button onClick={() => handleDelete(partner.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button></div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingPartner ? 'Редактировать' : 'Новый партнёр'} size="lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="block text-sm text-muted mb-1">Название *</label><input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Тип</label><select value={formData.type || 'TECH_PARTNER'} onChange={(e) => setFormData({ ...formData, type: e.target.value as PartnerType })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{TYPES.map((t) => (<option key={t} value={t}>{TYPE_LABELS[t]}</option>))}</select></div>
            <div><label className="block text-sm text-muted mb-1">Статус</label><select value={formData.status || 'ACTIVE'} onChange={(e) => setFormData({ ...formData, status: e.target.value as PartnerStatus })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white"><option value="ACTIVE">Активен</option><option value="INACTIVE">Неактивен</option></select></div>
          </div>
          <div><label className="block text-sm text-muted mb-1">Логотип</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{logoFile ? logoFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          <div><label className="block text-sm text-muted mb-1">Сайт</label><input type="url" value={formData.website || ''} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" placeholder="https://..." /></div>
          <div><label className="block text-sm text-muted mb-1">Описание</label><textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" /></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
