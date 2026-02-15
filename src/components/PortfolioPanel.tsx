"use client";

import React from 'react';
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

export const PortfolioPanel: React.FC = () => {
  const { state, dispatch } = useWriteUp();
  const { writeUp } = state;
  const t = useScopedI18n('portfolio');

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

  return (
    <ScrollArea className="h-full p-1">
      <div className="space-y-6 p-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">{t('title')}</h2>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">{t('profilesTitle')}</h3>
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
            <div key={`${profile.platform}-${index}`} className="rounded-md border border-border p-3 space-y-3">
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

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">{t('certificatesTitle')}</h3>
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
            <div key={`${certificate.title}-${index}`} className="rounded-md border border-border p-3 space-y-3">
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
                  <p className="text-xs text-muted-foreground mt-1">
                    <FileText className="h-3 w-3 inline mr-1" />
                    {certificate.fileName}
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">{t('companiesTitle')}</h3>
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
            <div key={`${company.name}-${index}`} className="rounded-md border border-border p-3 space-y-3">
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
  );
};
