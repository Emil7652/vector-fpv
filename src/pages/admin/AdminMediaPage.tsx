import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { useMedia } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { MediaItem, MediaType, MediaCategory } from '@/types';

const TYPES: MediaType[] = ['PHOTO', 'VIDEO', 'SHORT'];
const CATEGORIES: MediaCategory[] = ['TRAINING', 'RACING', 'TEAM', 'ENGINEERING', 'EVENTS', 'BEHIND_THE_SCENES'];
const TYPE_LABELS: Record<MediaType, string> = { PHOTO: 'Фото', VIDEO: 'Видео', SHORT: 'Shorts' };
const CATEGORY_LABELS: Record<MediaCategory, string> = { TRAINING: 'Тренировки', RACING: 'Гонки', TEAM: 'Команда', ENGINEERING: 'Инженерия', EVENTS: 'События', BEHIND_THE_SCENES: 'За кадром' };

export function AdminMediaPage() {
  const { media, loading, error, createMedia, updateMedia, deleteMedia, uploadImage } = useMedia();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [formData, setFormData] = useState<Partial<MediaItem>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openCreateModal = () => { setEditingItem(null); setFormData({ type: 'PHOTO', category: 'TEAM', published: false }); setImageFile(null); setIsModalOpen(true); };
  const openEditModal = (item: MediaItem) => { setEditingItem(item); setFormData(item); setImageFile(null); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingItem(null); setFormData({}); setImageFile(null); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editingItem) {
        let imageUrl = formData.image;
        if (imageFile) { const url = await uploadImage(imageFile, editingItem.id); if (url) imageUrl = url; }
        await updateMedia(editingItem.id, { ...formData, image: imageUrl });
      } else {
        const newItem = await createMedia({ type: formData.type as MediaType, category: formData.category as MediaCategory, title: formData.title, published: formData.published || false });
        if (newItem && imageFile) { const url = await uploadImage(imageFile, newItem.id); if (url) await updateMedia(newItem.id, { image: url }); }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить медиа?')) await deleteMedia(id); };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-3xl text-white">Медиа</h1><p className="text-muted mt-1">Управление фото и видео</p></div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {media.length === 0 ? (<Card className="p-8 text-center"><p className="text-muted">Нет медиа</p><Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первое</Button></Card>) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((item) => (
            <Card key={item.id} className="p-2">
              <div className="aspect-video bg-surface-hover rounded-lg flex items-center justify-center overflow-hidden mb-2">{item.image ? <img src={item.image} alt={item.title || ''} className="w-full h-full object-cover" /> : <ImageIcon className="w-8 h-8 text-muted" />}</div>
              <div className="flex justify-between items-center px-1">
                <div className="flex-1 min-w-0"><p className="text-white text-sm truncate">{item.title || 'Без названия'}</p><span className={`text-xs px-1.5 py-0.5 rounded `}>{item.published ? 'Опубликован' : 'Черновик'}</span></div>
                <div className="flex gap-1"><button onClick={() => openEditModal(item)} className="p-1.5 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-3.5 h-3.5" /></button><button onClick={() => handleDelete(item.id)} className="p-1.5 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-3.5 h-3.5" /></button></div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'Редактировать' : 'Новое медиа'} size="lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm text-muted mb-1">Тип</label><select value={formData.type || 'PHOTO'} onChange={(e) => setFormData({ ...formData, type: e.target.value as MediaType })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{TYPES.map((t) => (<option key={t} value={t}>{TYPE_LABELS[t]}</option>))}</select></div>
            <div><label className="block text-sm text-muted mb-1">Категория</label><select value={formData.category || 'TEAM'} onChange={(e) => setFormData({ ...formData, category: e.target.value as MediaCategory })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white">{CATEGORIES.map((c) => (<option key={c} value={c}>{CATEGORY_LABELS[c]}</option>))}</select></div>
          </div>
          <div><label className="block text-sm text-muted mb-1">Название</label><input type="text" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          <div><label className="block text-sm text-muted mb-1">Изображение</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{imageFile ? imageFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          {formData.type === 'VIDEO' && <div><label className="block text-sm text-muted mb-1">Ссылка на видео</label><input type="url" value={formData.video_url || ''} onChange={(e) => setFormData({ ...formData, video_url: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" placeholder="https://youtube.com/..." /></div>}
          <div className="flex items-center gap-2"><input type="checkbox" id="published" checked={formData.published || false} onChange={(e) => setFormData({ ...formData, published: e.target.checked })} className="rounded border-border-subtle" /><label htmlFor="published" className="text-sm text-muted">Опубликовать</label></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
