import { useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { useNews } from '@/hooks';
import { Button, Card, LoadingState, ErrorState, Modal, ModalFooter } from '@/components/ui';
import type { NewsItem } from '@/types';

export function AdminNewsPage() {
  const { news, loading, error, createNews, updateNews, deleteNews, uploadCover } = useNews();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [formData, setFormData] = useState<Partial<NewsItem>>({});
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const generateSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9а-яё\s-]/gi,'').replace(/\s+/g, '-').substring(0, 50);

  const openCreateModal = () => { setEditingItem(null); setFormData({ title: '', content: '', published: false }); setCoverFile(null); setIsModalOpen(true); };
  const openEditModal = (item: NewsItem) => { setEditingItem(item); setFormData(item); setCoverFile(null); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingItem(null); setFormData({}); setCoverFile(null); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!formData.title || !formData.content) return;
    setSaving(true);
    try {
      const slug = formData.slug || generateSlug(formData.title!);
      if (editingItem) {
        let coverUrl = formData.cover_image;
        if (coverFile) { const url = await uploadCover(coverFile, editingItem.id); if (url) coverUrl = url; }
        await updateNews(editingItem.id, { ...formData, slug, cover_image: coverUrl });
      } else {
        const newItem = await createNews({ title: formData.title!, slug, content: formData.content!, excerpt: formData.excerpt, published: formData.published || false });
        if (newItem && coverFile) { const url = await uploadCover(coverFile, newItem.id); if (url) await updateNews(newItem.id, { cover_image: url }); }
      }
      closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => { if (confirm('Удалить новость?')) await deleteNews(id); };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-3xl text-white">Новости</h1><p className="text-muted mt-1">Управление новостями</p></div>
        <Button onClick={openCreateModal} leftIcon={<Plus className="w-4 h-4" />}>Добавить</Button>
      </div>
      {news.length === 0 ? (<Card className="p-8 text-center"><p className="text-muted">Нет новостей</p><Button onClick={openCreateModal} variant="secondary" className="mt-4">Добавить первую</Button></Card>) : (
        <div className="space-y-4">
          {news.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-surface-hover rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">{item.cover_image ? <img src={item.cover_image} alt={item.title} className="w-full h-full object-cover" /> : <ImageIcon className="w-6 h-6 text-muted" />}</div>
                  <div>
                    <h3 className="font-display font-bold text-white">{item.title}</h3>
                    <p className="text-muted text-sm">{item.excerpt || item.content?.substring(0, 100)}...</p>
                    <div className="flex gap-2 mt-2"><span className="text-xs text-muted">{new Date(item.created_at).toLocaleDateString('ru-RU')}</span><span className={`text-xs px-1.5 py-0.5 rounded `}>{item.published ? 'Опубликована' : 'Черновик'}</span></div>
                  </div>
                </div>
                <div className="flex gap-1"><button onClick={() => openEditModal(item)} className="p-2 text-muted hover:text-white hover:bg-surface-hover rounded"><Pencil className="w-4 h-4" /></button><button onClick={() => handleDelete(item.id)} className="p-2 text-muted hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 className="w-4 h-4" /></button></div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'Редактировать' : 'Новая новость'} size="lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div><label className="block text-sm text-muted mb-1">Заголовок *</label><input type="text" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" required /></div>
          <div><label className="block text-sm text-muted mb-1">Содержание *</label><textarea value={formData.content || ''} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={6} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" required /></div>
          <div><label className="block text-sm text-muted mb-1">Краткое описание</label><input type="text" value={formData.excerpt || ''} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" /></div>
          <div><label className="block text-sm text-muted mb-1">Обложка</label><label className="flex items-center gap-2 px-4 py-2 bg-background border border-border-subtle rounded cursor-pointer hover:border-accent w-fit"><Upload className="w-4 h-4 text-muted" /><span className="text-sm text-muted">{coverFile ? coverFile.name : 'Выбрать файл'}</span><input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} className="hidden" /></label></div>
          <div className="flex items-center gap-2"><input type="checkbox" id="published" checked={formData.published || false} onChange={(e) => setFormData({ ...formData, published: e.target.checked })} className="rounded border-border-subtle" /><label htmlFor="published" className="text-sm text-muted">Опубликовать</label></div>
          <ModalFooter><Button type="button" variant="secondary" onClick={closeModal}>Отмена</Button><Button type="submit" disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить'}</Button></ModalFooter>
        </form>
      </Modal>
    </div>
  );
}
