import React from 'react';
import { useScopedI18n } from '@/locales/client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  const t = useScopedI18n('about');
  // Build features from i18n keys
  const features: string[] = [];
  let i = 0;
  while (true) {
    try {
      const key = `features.${i}` as any;
      const feature = t(key);
      if (feature && feature !== key) {
        features.push(feature);
        i++;
      } else {
        break;
      }
    } catch {
      break;
    }
  }
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="max-w-4xl max-h-[85vh] font-mono border-2" 
        style={{
          backgroundColor: 'var(--theme-bg)',
          borderColor: 'var(--theme-border)',
          color: 'var(--theme-text)',
          boxShadow: 'var(--theme-glow)'
        }}
        aria-describedby="about-modal-desc"
      >
        <div id="about-modal-desc" className="sr-only">{t('description')}</div>
        <DialogHeader className="border-b pb-4" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 flex items-center justify-center font-bold rounded"
              style={{
                backgroundColor: 'var(--theme-primary)',
                color: 'var(--theme-bg)'
              }}
            >
              🏴‍☠️
            </div>
            <DialogTitle className="text-2xl font-bold tracking-wider" style={{ color: 'var(--theme-primary)' }}>
              {t('title')} <span style={{ color: 'var(--theme-accent)' }}>v1.0.0</span>
            </DialogTitle>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm" style={{ color: 'var(--theme-accent)' }}>
            <span>●</span>
            <span>Status: OPERATIONAL</span>
            <span>●</span>
            <span>Local Edition</span>
            <span>●</span>
            <span>Ready for CTF</span>
          </div>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh] pr-4">
          <div className="space-y-6 py-2">
            {/* Mission */}
            <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.1)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.3)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🎯</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>MISSION</h3>
              </div>
              <p className="text-sm leading-relaxed">{t('description')}</p>
            </div>
            {/* Features */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⚡</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>{t('featuresTitle')}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span style={{ color: 'var(--theme-accent)' }}>▶</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Tech Stack */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🛠️</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>TECH STACK</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="rounded p-2 text-center" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.2)' }}>
                  <div className="font-bold" style={{ color: 'var(--theme-accent)' }}>Frontend</div>
                  <div>Next.js 15</div>
                  <div>React 18</div>
                  <div>TypeScript</div>
                </div>
                <div className="rounded p-2 text-center" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.2)' }}>
                  <div className="font-bold" style={{ color: 'var(--theme-accent)' }}>Styling</div>
                  <div>Tailwind CSS</div>
                  <div>Custom Terminal</div>
                  <div>Responsive</div>
                </div>
                <div className="rounded p-2 text-center" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.2)' }}>
                  <div className="font-bold" style={{ color: 'var(--theme-accent)' }}>AI</div>
                  <div>Google Gemini</div>
                  <div>OpenAI GPT</div>
                  <div>Smart Prompts</div>
                </div>
                <div className="rounded p-2 text-center" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.2)' }}>
                  <div className="font-bold" style={{ color: 'var(--theme-accent)' }}>Security</div>
                  <div>DOMPurify</div>
                  <div>Input Sanitization</div>
                  <div>XSS Protection</div>
                </div>
              </div>
            </div>
            {/* Local Edition Info */}
            <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.1)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.3)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">💻</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>LOCAL EDITION</h3>
              </div>
              <div className="text-sm space-y-2">
                <p>Diese lokale Version läuft vollständig auf deinem Rechner.</p>
                <p>Alle Daten werden lokal im Browser gespeichert.</p>
                <p>Keine externe Datenübertragung (außer AI-API wenn konfiguriert).</p>
              </div>
            </div>
            {/* Stats */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📊</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>PROJECT STATS</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: 'var(--theme-accent)' }}>100%</div>
                  <div>Privacy Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: 'var(--theme-accent)' }}>7</div>
                  <div>Themes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: 'var(--theme-accent)' }}>∞</div>
                  <div>Write-ups</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" style={{ color: 'var(--theme-accent)' }}>0</div>
                  <div>Data Tracking</div>
                </div>
              </div>
            </div>
            {/* Acknowledgments */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🙏</span>
                <h3 className="text-lg font-bold" style={{ color: 'var(--theme-accent)' }}>{t('acknowledgements')}</h3>
              </div>
              <p className="text-sm leading-relaxed rounded p-3" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.2)' }}>
                {t('thanks')}
              </p>
            </div>
            {/* Call to Action */}
            <div className="rounded-lg p-4 text-center" style={{ background: 'linear-gradient(to right, rgba(var(--theme-primary-rgb), 0.2), rgba(var(--theme-primary-rgb), 0.1))', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.4)' }}>
              <div className="text-lg font-bold mb-2" style={{ color: 'var(--theme-accent)' }}>Ready to dominate CTFs? 🏴‍☠️</div>
              <div className="text-sm" style={{ color: 'var(--theme-text)' }}>
                Create professional write-ups with AI assistance and secure your victories!
              </div>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="border-t pt-4" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--theme-accent)' }}>
              <span>Made with ❤️ for the CTF community</span>
            </div>
            <Button 
              onClick={onClose} 
              className="font-bold font-mono"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'var(--theme-bg)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-accent)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-primary)'}
            >
              {t('closeButton')}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
