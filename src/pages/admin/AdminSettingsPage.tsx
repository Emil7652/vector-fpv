import { useState } from 'react';
import { Upload } from 'lucide-react';
import { useSettings } from '@/hooks';
import { Card, LoadingState, ErrorState } from '@/components/ui';

export function AdminSettingsPage() {
  const { siteSettings, teamStats, loading, error, updateSiteSettings, updateTeamStats, uploadHeroImage } = useSettings();
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [uploadingHero, setUploadingHero] = useState(false);

  const handleHeroUpload = async () => {
    if (!heroFile) return;
    setUploadingHero(true);
    const url = await uploadHeroImage(heroFile);
    if (url) {
      setHeroFile(null);
    }
    setUploadingHero(false);
  };

  if (loading) return <LoadingState message="Загрузка..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-3xl text-white">Настройки</h1>
        <p className="text-muted mt-1">Настройки сайта и статистика команды</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-display font-bold text-xl text-white mb-4">Настройки сайта</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-muted mb-1">Название команды</label>
              <input type="text" value={siteSettings?.team_name || ''} onChange={(e) => updateSiteSettings({ team_name: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white focus:border-accent focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Слоган</label>
              <input type="text" value={siteSettings?.tagline || ''} onChange={(e) => updateSiteSettings({ tagline: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Описание</label>
              <textarea value={siteSettings?.description || ''} onChange={(e) => updateSiteSettings({ description: e.target.value })} rows={2} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white resize-none" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Email</label>
              <input type="email" value={siteSettings?.email || ''} onChange={(e) => updateSiteSettings({ email: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">ВКонтакте</label>
              <input type="url" value={siteSettings?.vk || ''} onChange={(e) => updateSiteSettings({ vk: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" placeholder="https://vk.com/..." />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Telegram</label>
              <input type="url" value={siteSettings?.telegram || ''} onChange={(e) => updateSiteSettings({ telegram: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" placeholder="https://t.me/..." />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">YouTube</label>
              <input type="url" value={siteSettings?.youtube || ''} onChange={(e) => updateSiteSettings({ youtube: e.target.value })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" placeholder="https://youtube.com/..." />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Фото команды (главная страница)</label>
              <div className="flex items-center gap-4">
                {siteSettings?.hero_image && (
                  <img src={siteSettings.hero_image} alt="Hero" className="w-20 h-14 object-cover rounded" />
                )}
                <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-surface-hover hover:bg-surface rounded cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span className="text-sm">{heroFile ? heroFile.name : 'Выбрать файл'}</span>
                  <input type="file" accept="image/*" onChange={(e) => setHeroFile(e.target.files?.[0] || null)} className="hidden" />
                </label>
                {heroFile && (
                  <button onClick={handleHeroUpload} disabled={uploadingHero} className="px-4 py-2 bg-accent text-white rounded hover:bg-accent/80 disabled:opacity-50">
                    {uploadingHero ? 'Загрузка...' : 'Загрузить'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="font-display font-bold text-xl text-white mb-4">Статистика команды</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-1">Всего полётов</label>
              <input type="number" value={teamStats?.total_flights || 0} onChange={(e) => updateTeamStats({ total_flights: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Всего кругов</label>
              <input type="number" value={teamStats?.total_laps || 0} onChange={(e) => updateTeamStats({ total_laps: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Всего гонок</label>
              <input type="number" value={teamStats?.total_races || 0} onChange={(e) => updateTeamStats({ total_races: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Часов тренировок</label>
              <input type="number" value={teamStats?.training_hours || 0} onChange={(e) => updateTeamStats({ training_hours: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Лучший круг (сек)</label>
              <input type="number" step="0.001" value={teamStats?.best_lap || ''} onChange={(e) => updateTeamStats({ best_lap: parseFloat(e.target.value) || null })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">Крушений</label>
              <input type="number" value={teamStats?.crashes || 0} onChange={(e) => updateTeamStats({ crashes: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-background border border-border-subtle rounded text-white" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}