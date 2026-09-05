import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { useEvents } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { Event, EventStatus } from '@/types';

const STATUS_OPTIONS: EventStatus[] = ['UPCOMING', 'LIVE', 'COMPLETED'];
const STATUS_LABELS: Record<EventStatus, string> = { UPCOMING: 'Предстоящее', LIVE: 'В прямом эфире', COMPLETED: 'Завершено' };

export function AdminEventsPage() {
  const { events, loading, error, createEvent, updateEvent, deleteEvent, uploadCoverImage } = useEvents();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState<Partial<Event>>({});
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => { setEditingEvent(null); setFormData({ name: '', status: 'UPCOMING' }); setCoverFile(null); setIsModalOpen(true); };
  const openEditModal = (event: Event) => { setEditingEvent(event); setFormData(event); setCoverFile(null); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingEvent(null); setFormData({}); setCoverFile(null); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!formData.name) return;
    setSaving(true);
    try {
      if (editingEvent) {
        let coverUrl = formData.cover_image;
        if (coverFile) { const url = await uploadCoverImage(coverFile, editingEvent.id); if (url) coverUrl = url; }
        await updateEvent(editingEvent.id, { ...formData, cover_image: coverUrl });
      } else {
        const newEvent = await createEvent({ name: formData.name!, date: formData.date || new Date().toISOString(), location: formData.location, description: formData.description, status: (formData.status as EventStatus) || 'UPCOMING' });
        if (newEvent && coverFile) { const url = await uploadCoverImage(coverFile, newEvent.id); if (url) await updateEvent(newEvent.id, { cover_image: url }); }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить событие?')) await deleteEvent(id); };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-3xl text-white">События</h1><p className="text-muted mt-1">Управление соревнованиями</p></div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {events.length === 0 ? (<Card className="p-8 text-center"><p className="text-muted">Нет событий</p><Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первое</Button></Card>) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => (
            <Card key={event.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-surface-hover rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">{event.cover_image ? <img src={event.cover_image} alt={event.name} className="w-full h-full object-cover" /> : <ImageIcon className="w-6 h-6 text-muted" />}</div>
                  <div><h3 className="font-display font-bold text-white">{event.name}</h3><p className="text-muted text-sm">{event.location || 'Без локации'}</p><span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-mono `}>{STATUS_LABELS[event.status]}</span></div>
                </div>
                <div className="flex gap-1"><button onClick={() => openEditModal(event)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-4 h-4" /></button><button onClick={() => handleDelete(event.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button></div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingEvent ? 'Редактировать' : 'Новое событие'} size="lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="block text-sm text-muted mb-1">Название *</label><input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Дата</label><input type="datetime-local" value={formData.date ? formData.date.slice(0, 16) : ''} onChange={(e) => setFormData({ ...formData, date: e.target.value ? new Date(e.target.value).toISOString() : undefined })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
            <div><label className="block text-sm text-muted mb-1">Статус</label><select value={formData.status || 'UPCOMING'} onChange={(e) => setFormData({ ...formData, status: e.target.value as EventStatus })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{STATUS_OPTIONS.map((s) => (<option key={s} value={s}>{STATUS_LABELS[s]}</option>))}</select></div>
          </div>
          <div><label className="block text-sm text-muted mb-1">Локация</label><input type="text" value={formData.location || ''} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          <div><label className="block text-sm text-muted mb-1">Описание</label><textarea value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" /></div>
          <div><label className="block text-sm text-muted mb-1">Обложка</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{coverFile ? coverFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
