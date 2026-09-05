import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader } from '@/components/shared';
import { Send, Mail } from 'lucide-react';
import { useSettings } from '@/hooks';

// Custom YouTube icon since lucide-react doesn't have it
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export function ContactPage() {
  const { siteSettings } = useSettings();

  const vkUrl = siteSettings?.vk || 'https://vk.com';
  const telegramUrl = siteSettings?.telegram || 'https://t.me';
  const youtubeUrl = siteSettings?.youtube || 'https://youtube.com';
  const email = siteSettings?.email || 'contact@vectorfpv.ru';

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="СВЯЖИТЕСЬ С НАМИ"
              title="Контакты"
              subtitle="Хотите поддержать команду, предложить сотрудничество или просто связаться с нами?"
            />
          </div>
        </section>

        <section className="section bg-background-secondary">
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <ContactCard
                  icon={<VkIcon />}
                  label="VKONTAKTE"
                  value="VECTOR FPV"
                  href={vkUrl}
                />
                <ContactCard
                  icon={<Send className="w-6 h-6" />}
                  label="TELEGRAM"
                  value="@vectorfpv"
                  href={telegramUrl}
                />
                <ContactCard
                  icon={<YoutubeIcon className="w-6 h-6" />}
                  label="YOUTUBE"
                  value="VECTOR FPV"
                  href={youtubeUrl}
                />
                <ContactCard
                  icon={<Mail className="w-6 h-6" />}
                  label="EMAIL"
                  value={email}
                  href={`mailto:${email}`}
                />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

function ContactCard({ icon, label, value, href }: ContactCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-surface border border-border-subtle rounded-lg p-6 hover:border-border transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-surface-hover rounded-lg text-muted group-hover:text-white transition-colors">
          {icon}
        </div>
        <div>
          <p className="font-mono text-xs text-muted tracking-widest mb-1">{label}</p>
          <p className="text-white group-hover:text-accent transition-colors">{value}</p>
        </div>
      </div>
    </a>
  );
}

function VkIcon() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4 8.57 4 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
    </svg>
  );
}