import React, { useState } from 'react';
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

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const t = useScopedI18n('help');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  
  // Manually construct the faq array from flattened keys
  const faq: { q: string; a: string; category?: string }[] = [];
  let i = 0;
  while (true) {
    try {
      const qKey = `faq.${i}.q` as any;
      const aKey = `faq.${i}.a` as any;
      const question = t(qKey);
      const answer = t(aKey);
      if (question && answer && question !== qKey && answer !== aKey) {
        // Categorize questions based on content
        let category = 'general';
        if (question.toLowerCase().includes('api') || question.toLowerCase().includes('ia')) {
          category = 'ai';
        } else if (question.toLowerCase().includes('export') || question.toLowerCase().includes('pdf')) {
          category = 'export';
        } else if (question.toLowerCase().includes('privad') || question.toLowerCase().includes('datos')) {
          category = 'privacy';
        } else if (question.toLowerCase().includes('bug') || question.toLowerCase().includes('error')) {
          category = 'support';
        }
        
        faq.push({ q: question, a: answer, category });
        i++;
      } else {
        break;
      }
    } catch {
      break;
    }
  }

  const categories = [
    { id: 'all', label: t('categories.all'), icon: '📋' },
    { id: 'ai', label: t('categories.ai'), icon: '🤖' },
    { id: 'export', label: t('categories.export'), icon: '📄' },
    { id: 'privacy', label: t('categories.privacy'), icon: '🔒' },
    { id: 'support', label: t('categories.support'), icon: '🛠️' }
  ];

  const filteredFAQ = activeCategory === 'all' 
    ? faq 
    : faq.filter(item => item.category === activeCategory);

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedItems(newExpanded);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ai': return '🤖';
      case 'export': return '📄';
      case 'privacy': return '🔒';
      case 'support': return '🛠️';
      default: return '❓';
    }
  };
  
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
        aria-describedby="help-modal-desc"
      >
        <div id="help-modal-desc" className="sr-only">{t('intro')}</div>
        <DialogHeader 
          className="border-b pb-4"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 flex items-center justify-center font-bold rounded"
              style={{
                backgroundColor: 'var(--theme-primary)',
                color: 'var(--theme-bg)'
              }}
            >
              ❓
            </div>
            <DialogTitle 
              className="text-2xl font-bold tracking-wider"
              style={{ color: 'var(--theme-primary)' }}
            >
              {t('title')}
            </DialogTitle>
          </div>
          <div 
            className="mt-2 flex items-center gap-2 text-sm"
            style={{ color: 'var(--theme-accent)' }}
          >
            <span>●</span>
            <span>Knowledge Base</span>
            <span>●</span>
            <span>{faq.length} FAQ Items</span>
            <span>●</span>
            <span>Community Driven</span>
          </div>
        </DialogHeader>
        
        <div className="flex flex-col lg:flex-row gap-4 h-[55vh]">
          {/* Category Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="sticky top-0">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📂</span>
                <h3 
                  className="text-lg font-bold"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {t('categories.label')}
                </h3>
              </div>
              <div className="space-y-2">
                {categories.map((category) => {
                  const count = category.id === 'all' 
                    ? faq.length 
                    : faq.filter(item => item.category === category.id).length;
                  
                  if (count === 0 && category.id !== 'all') return null;
                  
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className="w-full flex items-center justify-between p-3 rounded border transition-colors"
                      style={{
                        backgroundColor: activeCategory === category.id 
                          ? 'rgba(var(--theme-primary-rgb), 0.2)' 
                          : 'rgba(var(--theme-primary-rgb), 0.05)',
                        borderColor: activeCategory === category.id
                          ? 'var(--theme-accent)'
                          : 'rgba(var(--theme-border-rgb), 0.3)',
                        color: 'var(--theme-text)'
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span>{category.icon}</span>
                        <span className="text-sm font-medium">{category.label}</span>
                      </div>
                      <span 
                        className="text-xs px-2 py-1 rounded"
                        style={{
                          backgroundColor: 'rgba(var(--theme-primary-rgb), 0.2)'
                        }}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div 
                className="mt-6 p-3 rounded border"
                style={{
                  backgroundColor: 'rgba(var(--theme-primary-rgb), 0.1)',
                  borderColor: 'rgba(var(--theme-border-rgb), 0.3)'
                }}
              >
                <div 
                  className="text-sm font-bold mb-2"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {t('quickActions.label')}
                </div>
                <div className="space-y-2 text-xs">
                  <button 
                    onClick={() => window.open('https://github.com/ilanami/ctf_writeup_builder/issues', '_blank')}
                    className="w-full text-left transition-opacity hover:opacity-80"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    → {t('quickActions.reportBug')}
                  </button>
                  <button 
                    onClick={() => window.open('mailto:writeup_builder@proton.me', '_blank')}
                    className="w-full text-left transition-opacity hover:opacity-80"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    → {t('quickActions.contact')}
                  </button>
                  <button 
                    onClick={() => window.open('https://github.com/ilanami/ctf_writeup_builder/wiki', '_blank')}
                    className="w-full text-left transition-opacity hover:opacity-80"
                    style={{ color: 'var(--theme-text)' }}
                  >
                    → {t('quickActions.docs')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="flex-1">
            <ScrollArea className="h-full pr-4">
              <div className="space-y-2">
                {/* Intro */}
                <div className="mb-6 p-4 rounded" style={{ backgroundColor: 'rgba(var(--theme-primary-rgb), 0.1)', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.3)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">💡</span>
                    <span className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>{t('infoTitle')}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{t('intro')}</p>
                </div>

                {/* FAQ Items */}
                {filteredFAQ.length === 0 ? (
                  <div className="text-center py-8" style={{ color: 'var(--theme-accent)' }}>
                    <div className="text-2xl mb-2">🔍</div>
                    <div>{t('noQuestions')}</div>
                  </div>
                ) : (
                  filteredFAQ.map((item, i) => (
                    <div 
                      key={i} 
                      className="rounded-lg overflow-hidden transition-colors"
                      style={{ 
                        borderWidth: 1, 
                        borderStyle: 'solid', 
                        borderColor: 'rgba(var(--theme-border-rgb), 0.3)',
                        backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(var(--theme-primary-rgb), 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(var(--theme-primary-rgb), 0.05)'}
                    >
                      <button
                        onClick={() => toggleExpanded(i)}
                        className="w-full p-4 text-left flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          <div className="flex-shrink-0 mt-1">
                            <span className="text-sm">{getCategoryIcon(item.category || 'general')}</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-bold mb-1" style={{ color: 'var(--theme-text)' }}>
                              Q: {item.q}
                            </div>
                            {expandedItems.has(i) && (
                              <div className="text-sm leading-relaxed mt-2 pl-4" style={{ color: 'var(--theme-text)', borderLeftWidth: 2, borderLeftStyle: 'solid', borderLeftColor: 'rgba(var(--theme-border-rgb), 0.3)' }}>
                                <strong style={{ color: 'var(--theme-accent)' }}>A:</strong> {item.a}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0 mt-1">
                          <span className={`transition-transform ${expandedItems.has(i) ? 'rotate-180' : ''}`} style={{ color: 'var(--theme-accent)' }}>
                            ▼
                          </span>
                        </div>
                      </button>
                    </div>
                  ))
                )}

                {/* Contact Section */}
                <div className="mt-6 p-4 rounded-lg text-center" style={{ background: 'linear-gradient(to right, rgba(var(--theme-primary-rgb), 0.2), rgba(var(--theme-primary-rgb), 0.1))', borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(var(--theme-border-rgb), 0.4)' }}>
                  <div className="text-lg font-bold mb-2" style={{ color: 'var(--theme-accent)' }}>{t('contactTitle')}</div>
                  <div className="text-sm mb-3" style={{ color: 'var(--theme-text)' }}>
                    {t('contactDesc')}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 justify-center">
                    <Button
                      onClick={() => window.open('mailto:writeup_builder@proton.me', '_blank')}
                      variant="outline"
                      className="font-mono text-xs"
                      style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(var(--theme-primary-rgb), 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                    >
                      📧 Email Support
                    </Button>
                    <Button
                      onClick={() => window.open('https://github.com/ilanami/ctf_writeup_builder/issues', '_blank')}
                      variant="outline"
                      className="font-mono text-xs"
                      style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(var(--theme-primary-rgb), 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                    >
                      🐛 Report Issue
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
        
        <DialogFooter className="border-t pt-4" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--theme-accent)' }}>
              <span>💚 {t('communityHelp')}</span>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setExpandedItems(new Set(filteredFAQ.map((_, i) => i)))}
                variant="outline"
                className="font-mono text-xs"
                style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(var(--theme-primary-rgb), 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
              >
                📖 {t('expandAll')}
              </Button>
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
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 