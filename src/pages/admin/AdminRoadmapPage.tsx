import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useRoadmap } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { RoadmapItem, RoadmapStatus } from '@/types';

const STATUSES: RoadmapStatus[] = ['PLANNED', 'IN_PROGRESS', 'COMPLETED'];
const STATUS_LABELS: Record<RoadmapStatus, string> = { PLANNED: 'Запланировано', IN_PROGRESS: 'В работе', COMPLETED: 'Выполнено' };

export function AdminRoadmapPage() {
  const { items, loading, error, createItem, updateItem, deleteItem } = useRoadmap();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RoadmapItem | null>(null);
  const [formData, setFormData] = useState<Partial<RoadmapItem>>({});
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => { setEditingItem(null); setFormData({ title: '', status: 'PLANNED', order: items.length }); setIsModalOpen(true); };
  const openEditModal = (item: RoadmapItem) => { setEditingItem(item); setFormData(item); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingItem(null); setFormData({}); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!formData.title) return;
    setSaving(true);
    try {
      if (editingItem) { await updateItem(editingItem.id, formData); }
      else { await createItem({ title: formData.title!, status: (formData.status as RoadmapStatus) || 'PLANNED', order: formData.order || 0, description: formData.description }); }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить цель?')) await deleteItem(id); };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">План развития</h1>
          <p className="text-muted mt-1">Управление целями и этапами</p>
        </div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {items.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted">Нет целей</p>
          <Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первую</Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${item.status === 'COMPLETED' ? 'bg-green-500' : item.status === 'IN_PROGRESS' ? 'bg-yellow-500' : 'bg-gray-500'}`} />
                  <div>
                    <h3 className="font-display font-bold text-white">{item.title}</h3>
                    {item.description && <p className="text-muted text-sm">{item.description}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded text-xs font-mono ${item.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : item.status === 'IN_PROGRESS' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'}`}>{STATUS_LABELS[item.status]}</span>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(item)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'Редактировать' : 'Новая цель'} size="md">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="block text-sm text-muted mb-1">Название *</label><input type="text" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" required /></div>
          <div><label className="block text-sm text-muted mb-1">Описание</label><textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Статус</label><select value={formData.status || 'PLANNED'} onChange={(e) => setFormData({ ...formData, status: e.target.value as RoadmapStatus })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{STATUSES.map((s) => (<option key={s} value={s}>{STATUS_LABELS[s]}</option>))}</select></div>
            <div><label className="block text-sm text-muted mb-1">Порядок</label><input type="number" value={formData.order || 0} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          </div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}