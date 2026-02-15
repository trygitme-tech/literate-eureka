"use client";

import React, { useState } from 'react';
import { useWriteUp } from '@/hooks/useWriteUp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { PlusCircle, Trash2, Upload, FileText, Eye } from 'lucide-react';
import { useScopedI18n } from '@/locales/client';
import type { Portfolio, PortfolioCertificate, PortfolioCompany, PortfolioPlatform, PortfolioProfile } from '@/lib/types';

const PORTFOLIO_PLATFORMS: PortfolioPlatform[] = [
  'TryHackMe',
  'Hack The Box',
  'LinkedIn',
  'Facebook',
  'GitHub',
  'Website',
  'Other',
];

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioModal({ isOpen, onClose }: PortfolioModalProps) {
  const { state, dispatch } = useWriteUp();
  const { writeUp } = state;
  const t = useScopedI18n('portfolio');
  const [profilePicture, setProfilePicture] = useState<string | null>(null);

  const updatePortfolio = (updates: Partial<Portfolio>) => {
    dispatch({
      type: 'UPDATE_GENERAL_INFO',
      payload: {
        portfolio: {
          ...writeUp.portfolio,
          ...updates,
        },
      },
    });
  };

  const updateProfile = (index: number, updates: Partial<PortfolioProfile>) => {
    const profiles = writeUp.portfolio.profiles.map((profile, idx) =>
      idx === index ? { ...profile, ...updates } : profile
    );
    updatePortfolio({ profiles });
  };

  const addProfile = () => {
    updatePortfolio({
      profiles: [
        ...writeUp.portfolio.profiles,
        { platform: 'Other', label: '', url: '' },
      ],
    });
  };

  const removeProfile = (index: number) => {
    updatePortfolio({
      profiles: writeUp.portfolio.profiles.filter((_, idx) => idx !== index),
    });
  };

  const updateCertificate = (index: number, updates: Partial<PortfolioCertificate>) => {
    const certificates = writeUp.portfolio.certificates.map((certificate, idx) =>
      idx === index ? { ...certificate, ...updates } : certificate
    );
    updatePortfolio({ certificates });
  };

  const addCertificate = () => {
    updatePortfolio({
      certificates: [
        ...writeUp.portfolio.certificates,
        { title: '', issuer: '', year: '', url: '' },
      ],
    });
  };

  const removeCertificate = (index: number) => {
    updatePortfolio({
      certificates: writeUp.portfolio.certificates.filter((_, idx) => idx !== index),
    });
  };

  const updateCompany = (index: number, updates: Partial<PortfolioCompany>) => {
    const companies = writeUp.portfolio.companies.map((company, idx) =>
      idx === index ? { ...company, ...updates } : company
    );
    updatePortfolio({ companies });
  };

  const addCompany = () => {
    updatePortfolio({
      companies: [
        ...writeUp.portfolio.companies,
        { name: '', role: '', website: '', description: '' },
      ],
    });
  };

  const removeCompany = (index: number) => {
    updatePortfolio({
      companies: writeUp.portfolio.companies.filter((_, idx) => idx !== index),
    });
  };

  const handleProfilePictureChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCertificateFileUpload = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      // Show toast notification instead of alert
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      updateCertificate(index, {
        fileData: reader.result as string,
        fileName: file.name,
        fileType: file.type,
      });
    };
    reader.readAsDataURL(file);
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
        aria-describedby="portfolio-modal-desc"
      >
        <div id="portfolio-modal-desc" className="sr-only">{t('title')}</div>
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
              💼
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
            <span>Professional Profile</span>
            <span>●</span>
            <span>Showcase Your Skills</span>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[55vh] pr-4">
          <div className="space-y-6 py-2">
            {/* Profile Picture Section */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📸</span>
                <h3 className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>
                  Profile Picture
                </h3>
              </div>
              <div
                className="rounded-lg p-4"
                style={{
                  backgroundColor: 'rgba(var(--theme-primary-rgb), 0.1)',
                  borderWidth: 1,
                  borderStyle: 'solid',
                  borderColor: 'rgba(var(--theme-border-rgb), 0.3)'
                }}
              >
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {profilePicture && (
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2" style={{ borderColor: 'var(--theme-border)' }}>
                      <img src={profilePicture} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>
                      Upload Profile Picture
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureChange}
                        className="text-sm"
                      />
                      <Upload className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
                    </div>
                    <p className="text-xs" style={{ color: 'var(--theme-accent)' }}>
                      Recommended: Square image, at least 200x200px
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Profiles Section */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔗</span>
                  <h3 className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>
                    {t('profilesTitle')}
                  </h3>
                </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addProfile}
              style={{
                borderWidth: 2,
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-primary)',
                backgroundColor: 'var(--theme-bg)',
                boxShadow: 'var(--theme-glow)',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                height: '1.5rem',
                paddingLeft: '0.5rem',
                paddingRight: '0.5rem',
                fontSize: '0.75rem'
              }}
            >
              <PlusCircle className="mr-1 h-3 w-3" />
              {t('addProfile')}
            </Button>
          </div>

          {writeUp.portfolio.profiles.map((profile, index) => (
            <div
              key={`${profile.platform}-${index}`}
              className="rounded-md p-3 space-y-3"
              style={{
                borderWidth: 1,
                borderStyle: 'solid',
                borderColor: 'var(--theme-border)',
                backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)'
              }}
            >
              <div className="flex items-center gap-2">
                <div className="flex-1 space-y-2">
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('platformLabel')}</Label>
                  <Select
                    value={profile.platform}
                    onValueChange={(value: PortfolioPlatform) =>
                      updateProfile(index, { platform: value, label: value === 'Other' ? profile.label : '' })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t('platformPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {PORTFOLIO_PLATFORMS.map((platform) => (
                        <SelectItem key={platform} value={platform}>
                          {platform}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeProfile(index)}
                  className="text-destructive"
                  aria-label={t('removeProfile')}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {profile.platform === 'Other' && (
                <div>
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('profileLabel')}</Label>
                  <Input
                    value={profile.label || ''}
                    onChange={(event) => updateProfile(index, { label: event.target.value })}
                    placeholder={t('profileLabelPlaceholder')}
                  />
                </div>
              )}

              <div>
                <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('profileUrl')}</Label>
                <Input
                  value={profile.url}
                  onChange={(event) => updateProfile(index, { url: event.target.value })}
                  placeholder={t('profileUrlPlaceholder')}
                />
              </div>
            </div>
          ))}
        </section>

        {/* Certificates Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏆</span>
              <h3 className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>
                {t('certificatesTitle')}
              </h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addCertificate}
              style={{
                borderWidth: 2,
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-primary)',
                backgroundColor: 'var(--theme-bg)',
                boxShadow: 'var(--theme-glow)',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                height: '1.5rem',
                paddingLeft: '0.5rem',
                paddingRight: '0.5rem',
                fontSize: '0.75rem'
              }}
            >
              <PlusCircle className="mr-1 h-3 w-3" />
              {t('addCertificate')}
            </Button>
          </div>

          {writeUp.portfolio.certificates.map((certificate, index) => (
            <div
              key={`${certificate.title}-${index}`}
              className="rounded-md p-3 space-y-3"
              style={{
                borderWidth: 1,
                borderStyle: 'solid',
                borderColor: 'var(--theme-border)',
                backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)'
              }}
            >
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('certificateTitle')}</Label>
                  <Input
                    value={certificate.title}
                    onChange={(event) => updateCertificate(index, { title: event.target.value })}
                    placeholder={t('certificateTitlePlaceholder')}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCertificate(index)}
                  className="text-destructive"
                  aria-label={t('removeCertificate')}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('issuer')}</Label>
                  <Input
                    value={certificate.issuer || ''}
                    onChange={(event) => updateCertificate(index, { issuer: event.target.value })}
                    placeholder={t('issuerPlaceholder')}
                  />
                </div>
                <div>
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('year')}</Label>
                  <Input
                    value={certificate.year || ''}
                    onChange={(event) => updateCertificate(index, { year: event.target.value })}
                    placeholder={t('yearPlaceholder')}
                  />
                </div>
              </div>

              <div>
                <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('certificateUrl')}</Label>
                <Input
                  value={certificate.url || ''}
                  onChange={(event) => updateCertificate(index, { url: event.target.value })}
                  placeholder={t('certificateUrlPlaceholder')}
                />
              </div>

              <div>
                <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('uploadCertificate') || 'Zertifikat hochladen (PDF, PNG, JPG)'}</Label>
                <div className="flex gap-2 items-center">
                  <Input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(event) => handleCertificateFileUpload(index, event)}
                    className="text-sm"
                  />
                  {certificate.fileData && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(certificate.fileData, '_blank')}
                      className="whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      {t('viewCertificate') || 'Ansehen'}
                    </Button>
                  )}
                </div>
                {certificate.fileName && (
                  <p className="text-xs" style={{ color: 'var(--theme-accent)' }}>
                    <FileText className="h-3 w-3 inline mr-1" />
                    {certificate.fileName}
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Companies Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏢</span>
              <h3 className="text-sm font-bold" style={{ color: 'var(--theme-accent)' }}>
                {t('companiesTitle')}
              </h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addCompany}
              style={{
                borderWidth: 2,
                borderColor: 'var(--theme-border)',
                color: 'var(--theme-primary)',
                backgroundColor: 'var(--theme-bg)',
                boxShadow: 'var(--theme-glow)',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                height: '1.5rem',
                paddingLeft: '0.5rem',
                paddingRight: '0.5rem',
                fontSize: '0.75rem'
              }}
            >
              <PlusCircle className="mr-1 h-3 w-3" />
              {t('addCompany')}
            </Button>
          </div>

          {writeUp.portfolio.companies.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="rounded-md p-3 space-y-3"
              style={{
                borderWidth: 1,
                borderStyle: 'solid',
                borderColor: 'var(--theme-border)',
                backgroundColor: 'rgba(var(--theme-primary-rgb), 0.05)'
              }}
            >
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('companyName')}</Label>
                  <Input
                    value={company.name}
                    onChange={(event) => updateCompany(index, { name: event.target.value })}
                    placeholder={t('companyNamePlaceholder')}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCompany(index)}
                  className="text-destructive"
                  aria-label={t('removeCompany')}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('role')}</Label>
                  <Input
                    value={company.role || ''}
                    onChange={(event) => updateCompany(index, { role: event.target.value })}
                    placeholder={t('rolePlaceholder')}
                  />
                </div>
                <div>
                  <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('companyUrl')}</Label>
                  <Input
                    value={company.website || ''}
                    onChange={(event) => updateCompany(index, { website: event.target.value })}
                    placeholder={t('companyUrlPlaceholder')}
                  />
                </div>
              </div>

              <div>
                <Label className="font-bold text-[0.9rem]" style={{ color: 'var(--theme-primary)' }}>{t('description')}</Label>
                <Textarea
                  value={company.description || ''}
                  onChange={(event) => updateCompany(index, { description: event.target.value })}
                  placeholder={t('descriptionPlaceholder')}
                  className="min-h-[80px]"
                />
              </div>
            </div>
          ))}
        </section>
          </div>
        </ScrollArea>

        <DialogFooter
          className="border-t pt-4"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--theme-accent)' }}>
              <span>💼 Showcase your professional journey</span>
            </div>
            <Button
              onClick={onClose}
              className="font-bold font-mono"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'var(--theme-bg)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-accent)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--theme-primary)'}
            >
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
