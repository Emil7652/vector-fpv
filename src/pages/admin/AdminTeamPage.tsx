import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import { useTeam } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { TeamMember, TeamRole, TeamStatus } from '@/types';

const ROLES: TeamRole[] = ['Captain', 'Pilot', 'Co-Pilot', 'Engineer', 'Mechanic', 'Media', 'Manager'];
const ROLE_LABELS: Record<TeamRole, string> = {
  Captain: 'Капитан', Pilot: 'Пилот', 'Co-Pilot': 'Второй пилот',
  Engineer: 'Инженер', Mechanic: 'Механик', Media: 'Медиа', Manager: 'Менеджер'
};

export function AdminTeamPage() {
  const { members, loading, error, createMember, updateMember, deleteMember, uploadPhoto } = useTeam();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [formData, setFormData] = useState<Partial<TeamMember>>({});
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => {
    setEditingMember(null); setFormData({ name: '', nickname: '', role: 'Pilot', status: 'Active' });
    setPhotoFile(null); setIsModalOpen(true);
  };
  const openEditModal = (member: TeamMember) => {
    setEditingMember(member); setFormData(member); setPhotoFile(null); setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false); setEditingMember(null); setFormData({}); setPhotoFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role) return;
    setSaving(true);
    try {
      if (editingMember) {
        let photoUrl = formData.photo;
        if (photoFile) { const url = await uploadPhoto(photoFile, editingMember.id); if (url) photoUrl = url; }
        await updateMember(editingMember.id, { ...formData, photo: photoUrl });
      } else {
        const newMember = await createMember({
          name: formData.name, nickname: formData.nickname, role: formData.role as TeamRole,
          number: formData.number, short_description: formData.short_description, bio: formData.bio,
          status: (formData.status as TeamStatus) || 'Active'
        });
                        if (newMember && photoFile) {
          const url = await uploadPhoto(photoFile, newMember.id);
          if (url) {
            await updateMember(newMember.id, { photo: url });
          }
        }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить участника?')) await deleteMember(id); };

    if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Управление командой</h1>
          <p className="text-muted mt-1">Добавление и редактирование участников</p>
        </div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {members.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted">Нет участников</p>
          <Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первого</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {members.map((member) => (
            <Card key={member.id} className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-surface-hover flex items-center justify-center overflow-hidden flex-shrink-0">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-display text-2xl text-muted">{member.name.charAt(0)}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-white truncate">{member.name}</h3>
                  {member.nickname && <p className="font-mono text-accent text-sm">"{member.nickname}"</p>}
                  <p className="text-muted text-sm">{ROLE_LABELS[member.role] || member.role}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEditModal(member)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(member.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
                        </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingMember ? 'Редактировать' : 'Новый участник'} size="lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Имя *</label><input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white focus:border-accent focus:outline-none" required /></div>
            <div><label className="block text-sm text-muted mb-1">Никнейм</label><input type="text" value={formData.nickname || ''} onChange={(e) => setFormData({ ...formData, nickname: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Роль</label><select value={formData.role || 'Pilot'} onChange={(e) => setFormData({ ...formData, role: e.target.value as TeamRole })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{ROLES.map((r) => (<option key={r} value={r}>{ROLE_LABELS[r]}</option>))}</select></div>
            <div><label className="block text-sm text-muted mb-1">Номер</label><input type="number" value={formData.number || ''} onChange={(e) => setFormData({ ...formData, number: parseInt(e.target.value) || undefined })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <div><label className="block text-sm text-muted mb-1">Краткое описание</label><input type="text" value={formData.short_description || ''} onChange={(e) => setFormData({ ...formData, short_description: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          <div><label className="block text-sm text-muted mb-1">Биография</label><textarea value={formData.bio || ''} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} rows={2} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" /></div>
          <div><label className="block text-sm text-muted mb-1">Фото</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{photoFile ? photoFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}