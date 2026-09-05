import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { useAircraft } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { Aircraft, AircraftCategory, AircraftStatus } from '@/types';

const CATEGORIES: AircraftCategory[] = ['RACING', 'TRAINING', 'CINEMATIC', 'WHOOP', 'EXPERIMENTAL', 'OTHER'];
const STATUSES: AircraftStatus[] = ['ACTIVE', 'MAINTENANCE', 'RETIRED'];

const CATEGORY_LABELS: Record<AircraftCategory, string> = {
  RACING: 'Гоночный', TRAINING: 'Тренировочный', CINEMATIC: 'Кинематографический',
  WHOOP: 'Whoop', EXPERIMENTAL: 'Экспериментальный', OTHER: 'Другой',
};

const STATUS_LABELS: Record<AircraftStatus, string> = {
  ACTIVE: 'Активен', MAINTENANCE: 'На обслуживании', RETIRED: 'Списан',
};

export function AdminFleetPage() {
  const { aircraft, loading, error, createAircraft, updateAircraft, deleteAircraft, uploadImage } = useAircraft();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAircraft, setEditingAircraft] = useState<Aircraft | null>(null);
  const [formData, setFormData] = useState<Partial<Aircraft>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => {
    setEditingAircraft(null); setFormData({ name: '', category: 'RACING', status: 'ACTIVE' });
    setImageFile(null); setIsModalOpen(true);
  };
  const openEditModal = (item: Aircraft) => {
    setEditingAircraft(item); setFormData(item); setImageFile(null); setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false); setEditingAircraft(null); setFormData({}); setImageFile(null);
  };

      const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;
    setSaving(true);
    try {
      if (editingAircraft) {
        let imageUrl = formData.image;
        if (imageFile) {
          const url = await uploadImage(imageFile, editingAircraft.id);
          if (url) imageUrl = url;
        }
        await updateAircraft(editingAircraft.id, { ...formData, image: imageUrl });
      } else {
        // Сначала создаём дрон
        const newAircraft = await createAircraft({
          name: formData.name,
          team_code: formData.team_code,
          manufacturer: formData.manufacturer,
          model: formData.model,
          category: formData.category as AircraftCategory,
          weight: formData.weight ? Number(formData.weight) : undefined,
          prop_size: formData.prop_size,
          radio_system: formData.radio_system,
          video_system: formData.video_system,
          battery: formData.battery,
          description: formData.description,
          status: (formData.status as AircraftStatus) || 'ACTIVE',
        });
        // Потом загружаем изображение если есть
        if (newAircraft && imageFile) {
          const url = await uploadImage(imageFile, newAircraft.id);
          if (url) {
            await updateAircraft(newAircraft.id, { image: url });
          }
        }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Удалить дрон?')) await deleteAircraft(id);
  };

  if (loading) return <LoadingState message="Загрузка флота..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Управление флотом</h1>
          <p className="text-muted mt-1">Добавление и редактирование дронов</p>
        </div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>

      {aircraft.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted">Дроны не добавлены</p>
          <Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первый дрон</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aircraft.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-lg bg-surface-hover flex items-center justify-center overflow-hidden flex-shrink-0">
                  {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" /> : <ImageIcon className="w-8 h-8 text-muted" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-white truncate">{item.name}</h3>
                  {item.team_code && <p className="font-mono text-accent text-sm">{item.team_code}</p>}
                  <p className="text-muted text-sm">{CATEGORY_LABELS[item.category]}</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs ${item.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : item.status === 'MAINTENANCE' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'}`}>{STATUS_LABELS[item.status]}</span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEditModal(item)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded transition-colors"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"><Trash2 className="w-4 h-4" /></button>
                                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingAircraft ? 'Edit' : 'New'} size="xl">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Name *</label><input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white focus:border-accent focus:outline-none" required /></div>
            <div><label className="block text-sm text-muted mb-1">Code</label><input type="text" value={formData.team_code || ''} onChange={(e) => setFormData({ ...formData, team_code: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm text-muted mb-1">Категория</label><select value={formData.category || 'RACING'} onChange={(e) => setFormData({ ...formData, category: e.target.value as AircraftCategory })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{CATEGORIES.map((c) => (<option key={c} value={c}>{CATEGORY_LABELS[c]}</option>))}</select></div>
            <div><label className="block text-sm text-muted mb-1">Статус</label><select value={formData.status || 'ACTIVE'} onChange={(e) => setFormData({ ...formData, status: e.target.value as AircraftStatus })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{STATUSES.map((s) => (<option key={s} value={s}>{STATUS_LABELS[s]}</option>))}</select></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Производитель</label><input type="text" value={formData.manufacturer || ''} onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
            <div><label className="block text-sm text-muted mb-1">Модель</label><input type="text" value={formData.model || ''} onChange={(e) => setFormData({ ...formData, model: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="block text-sm text-muted mb-1">Вес (г)</label><input type="number" value={formData.weight || ''} onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) || undefined })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
            <div><label className="block text-sm text-muted mb-1">Пропы</label><input type="text" value={formData.prop_size || ''} onChange={(e) => setFormData({ ...formData, prop_size: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
            <div><label className="block text-sm text-muted mb-1">Аккумулятор</label><input type="text" value={formData.battery || ''} onChange={(e) => setFormData({ ...formData, battery: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <div><label className="block text-sm text-muted mb-1">Описание</label><textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" /></div>
                    <div><label className="block text-sm text-muted mb-1">Изображение</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{imageFile ? imageFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}