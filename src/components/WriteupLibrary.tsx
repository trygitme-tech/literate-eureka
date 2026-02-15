"use client";

import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, BookOpen, Calendar, Tag, ExternalLink, Copy, X } from 'lucide-react';
import { useScopedI18n, useI18n } from '@/locales/client';
import { useWriteUp } from '@/hooks/useWriteUp';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import ReactMarkdown from 'react-markdown';
import { createDefaultPortfolio } from '@/lib/constants';

interface WriteupEntry {
  id: string;
  title: string;
  platform: string;
  difficulty: string;
  tags: string[];
  thumbnail: string;
  created: string;
  theme: string;
  writeup: string;
}

interface WriteupIndex {
  writeups: WriteupEntry[];
}

export function WriteupLibrary({ onClose }: { onClose: () => void }) {
  const t = useScopedI18n('library');
  const tToast = useScopedI18n('toasts');
  const { dispatch } = useWriteUp();
  const { toast } = useToast();
  
  const [writeups, setWriteups] = useState<WriteupEntry[]>([]);
  const [filteredWriteups, setFilteredWriteups] = useState<WriteupEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [selectedWriteup, setSelectedWriteup] = useState<WriteupEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWriteups() {
      try {
        const response = await fetch('/writeups/index.json');
        const data: WriteupIndex = await response.json();
        setWriteups(data.writeups);
        setFilteredWriteups(data.writeups);
      } catch (error) {
        console.error('Error loading writeups:', error);
      } finally {
        setLoading(false);
      }
    }
    loadWriteups();
  }, []);

  useEffect(() => {
    let result = writeups;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(w => 
        w.title.toLowerCase().includes(query) ||
        w.tags.some(tag => tag.toLowerCase().includes(query)) ||
        w.platform.toLowerCase().includes(query)
      );
    }
    
    if (filterPlatform !== 'all') {
      result = result.filter(w => w.platform === filterPlatform);
    }
    
    if (filterDifficulty !== 'all') {
      result = result.filter(w => w.difficulty === filterDifficulty);
    }
    
    setFilteredWriteups(result);
  }, [searchQuery, filterPlatform, filterDifficulty, writeups]);

  const platforms = [...new Set(writeups.map(w => w.platform))];
  const difficulties = [...new Set(writeups.map(w => w.difficulty))];

  const handleUseAsTemplate = (writeup: WriteupEntry) => {
    // Parse the writeup markdown into sections
    const lines = writeup.writeup.split('\n');
    const sections: any[] = [];
    let currentSection: any = null;
    
    for (const line of lines) {
      if (line.startsWith('## ')) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          id: uuidv4(),
          type: 'paso',
          title: line.substring(3).trim(),
          content: '',
          screenshots: [],
          isTemplate: false,
        };
      } else if (currentSection) {
        currentSection.content += line + '\n';
      }
    }
    
    if (currentSection) {
      sections.push(currentSection);
    }

    // Map difficulty to type
    const difficultyMap: Record<string, 'Fácil' | 'Medio' | 'Difícil' | 'Insano' | 'Personalizado'> = {
      'Easy': 'Fácil',
      'Medium': 'Medio',
      'Hard': 'Difícil',
      'Insane': 'Insano',
    };
    
    // Create writeup object
    const newWriteup = {
      id: uuidv4(),
      title: writeup.title,
      author: '',
      date: new Date().toISOString().split('T')[0],
      difficulty: difficultyMap[writeup.difficulty] || 'Medio' as const,
      os: (writeup.tags.includes('Windows') ? 'Windows' : writeup.tags.includes('Linux') ? 'Linux' : 'Otro') as 'Linux' | 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Otro',
      tags: writeup.tags,
      machineImage: undefined,
      portfolio: createDefaultPortfolio(),
      sections: sections,
    };

    dispatch({ type: 'LOAD_WRITEUP', payload: newWriteup });
    toast({ 
      title: tToast('success'), 
      description: `Writeup "${writeup.title}" als Vorlage geladen.`
    });
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-hidden flex flex-col" style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl" style={{ color: 'var(--theme-primary)' }}>
            <BookOpen className="h-6 w-6" />
            {t('title')}
          </DialogTitle>
          <DialogDescription style={{ color: 'var(--theme-text)' }}>
            Durchsuche und verwende gespeicherte Writeups als Vorlage
          </DialogDescription>
        </DialogHeader>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 py-3 border-b" style={{ borderColor: 'var(--theme-border)' }}>
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: 'var(--theme-primary)' }} />
              <Input
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                style={{ borderColor: 'var(--theme-border)', backgroundColor: 'rgba(0,0,0,0.3)' }}
              />
            </div>
          </div>
          
          <Select value={filterPlatform} onValueChange={setFilterPlatform}>
            <SelectTrigger className="w-[150px]" style={{ borderColor: 'var(--theme-border)' }}>
              <SelectValue placeholder={t('filterPlatform')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('all')}</SelectItem>
              {platforms.map(p => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
            <SelectTrigger className="w-[150px]" style={{ borderColor: 'var(--theme-border)' }}>
              <SelectValue placeholder={t('filterDifficulty')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('all')}</SelectItem>
              {difficulties.map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Writeups Grid */}
        <ScrollArea className="flex-1 pr-4">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-pulse" style={{ color: 'var(--theme-primary)' }}>Loading...</div>
            </div>
          ) : filteredWriteups.length === 0 ? (
            <div className="flex items-center justify-center h-40 text-muted-foreground">
              {t('noResults')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              {filteredWriteups.map((writeup) => (
                <Card 
                  key={writeup.id} 
                  className="cursor-pointer transition-all hover:scale-[1.02] hover:shadow-lg"
                  style={{ 
                    borderColor: 'var(--theme-border)',
                    backgroundColor: 'rgba(0,0,0,0.3)',
                  }}
                  onClick={() => setSelectedWriteup(writeup)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="text-4xl">{writeup.thumbnail}</div>
                      <Badge 
                        variant="outline"
                        style={{
                          backgroundColor: 'rgba(var(--theme-primary-rgb), 0.2)',
                          color: 'var(--theme-accent)',
                          borderColor: 'var(--theme-border)'
                        }}
                      >
                        {writeup.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mt-2" style={{ color: 'var(--theme-primary)' }}>
                      {writeup.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <span style={{ color: 'var(--theme-accent)' }}>{writeup.platform}</span>
                      <span>•</span>
                      <Calendar className="h-3 w-3" />
                      <span>{writeup.created}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="flex flex-wrap gap-1">
                      {writeup.tags.slice(0, 4).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {writeup.tags.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{writeup.tags.length - 4}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-2">
                    <Button 
                      size="sm" 
                      className="w-full"
                      style={{ 
                        backgroundColor: 'var(--theme-primary)',
                        color: 'var(--theme-bg)'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUseAsTemplate(writeup);
                      }}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      {t('useAsTemplate')}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Detail Dialog */}
        {selectedWriteup && (
          <Dialog open={true} onOpenChange={() => setSelectedWriteup(null)}>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col" style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3" style={{ color: 'var(--theme-primary)' }}>
                  <span className="text-3xl">{selectedWriteup.thumbnail}</span>
                  {selectedWriteup.title}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-3">
                  <Badge>{selectedWriteup.platform}</Badge>
                  <Badge 
                    style={{
                      backgroundColor: 'rgba(var(--theme-primary-rgb), 0.2)',
                      color: 'var(--theme-accent)',
                      borderColor: 'var(--theme-border)'
                    }}
                  >
                    {selectedWriteup.difficulty}
                  </Badge>
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="flex-1">
                <div className="prose prose-invert max-w-none p-4" style={{ color: 'var(--theme-text)' }}>
                  <ReactMarkdown>{selectedWriteup.writeup}</ReactMarkdown>
                </div>
              </ScrollArea>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedWriteup(null)}>
                  Schließen
                </Button>
                <Button 
                  onClick={() => {
                    handleUseAsTemplate(selectedWriteup);
                    setSelectedWriteup(null);
                  }}
                  style={{ backgroundColor: 'var(--theme-primary)', color: 'var(--theme-bg)' }}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {t('useAsTemplate')}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  );
}
