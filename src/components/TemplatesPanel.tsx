"use client";

import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Globe, Terminal, Lock, Search, Server, Eye, FileCode } from 'lucide-react';
import { useScopedI18n } from '@/locales/client';
import { useWriteUp } from '@/hooks/useWriteUp';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import { createDefaultPortfolio } from '@/lib/constants';

interface TemplateCategory {
  id: string;
  icon: React.ReactNode;
  color: string;
  sections: { title: string; content: string }[];
}

const templateCategories: Record<string, TemplateCategory> = {
  web: {
    id: 'web',
    icon: <Globe className="h-8 w-8" />,
    color: 'var(--theme-primary)',
    sections: [
      { title: 'Reconnaissance', content: '# Reconnaissance\n\n## Web Technologies\n```bash\nwhatweb http://TARGET\nwappalyzer\n```\n\n## Directory Enumeration\n```bash\ngobuster dir -u http://TARGET -w /usr/share/wordlists/dirb/common.txt\nferoxbuster -u http://TARGET\n```' },
      { title: 'Vulnerability Analysis', content: '# Vulnerability Analysis\n\n## Common Vulnerabilities\n- [ ] SQL Injection\n- [ ] XSS (Reflected/Stored)\n- [ ] CSRF\n- [ ] File Upload\n- [ ] LFI/RFI\n- [ ] SSRF\n- [ ] XXE\n\n## Testing\n```bash\nsqlmap -u "http://TARGET/page?id=1" --dbs\n```' },
      { title: 'Exploitation', content: '# Exploitation\n\n## Attack Vector\n[Describe the vulnerability exploited]\n\n## Payload\n```\n[Insert payload here]\n```\n\n## Result\n[Describe the result]' },
      { title: 'Post-Exploitation', content: '# Post-Exploitation\n\n## Access Obtained\n- User: [username]\n- Shell Type: [reverse shell/webshell]\n\n## Persistence\n[If applicable]' },
    ]
  },
  pwn: {
    id: 'pwn',
    icon: <Terminal className="h-8 w-8" />,
    color: '#ff0000',
    sections: [
      { title: 'Binary Analysis', content: '# Binary Analysis\n\n## File Info\n```bash\nfile binary\nchecksec binary\n```\n\n## Protections\n- NX: [Enabled/Disabled]\n- ASLR: [Enabled/Disabled]\n- Canary: [Enabled/Disabled]\n- PIE: [Enabled/Disabled]' },
      { title: 'Reverse Engineering', content: '# Reverse Engineering\n\n## Disassembly\n```bash\nobjdump -d binary\nghidra\n```\n\n## Interesting Functions\n- main()\n- vulnerable_function()' },
      { title: 'Exploit Development', content: '# Exploit Development\n\n## Vulnerability Type\n[Buffer Overflow / Format String / Use-After-Free / etc.]\n\n## Exploit Script\n```python\nfrom pwn import *\n\np = process("./binary")\n# or p = remote("target", port)\n\npayload = b"A" * offset\npayload += p64(ret_address)\n\np.sendline(payload)\np.interactive()\n```' },
      { title: 'Flag', content: '# Flag\n\n## Obtained Flag\n`FLAG{...}`' },
    ]
  },
  crypto: {
    id: 'crypto',
    icon: <Lock className="h-8 w-8" />,
    color: '#ffff00',
    sections: [
      { title: 'Challenge Analysis', content: '# Challenge Analysis\n\n## Cipher/Algorithm\n[RSA/AES/XOR/Custom/etc.]\n\n## Given Data\n- Ciphertext: `...`\n- Key (if partial): `...`\n- Parameters: `...`' },
      { title: 'Attack Strategy', content: '# Attack Strategy\n\n## Weakness Identified\n[Small exponent / Weak key / Known plaintext / etc.]\n\n## Tools Used\n- RsaCtfTool\n- CyberChef\n- Custom script' },
      { title: 'Solution', content: '# Solution\n\n## Decryption Script\n```python\nfrom Crypto.Util.number import *\n\n# Your solution code here\n```\n\n## Decrypted Text\n```\n[Plaintext]\n```' },
      { title: 'Flag', content: '# Flag\n\n`FLAG{...}`' },
    ]
  },
  forensics: {
    id: 'forensics',
    icon: <Search className="h-8 w-8" />,
    color: '#00ffff',
    sections: [
      { title: 'File Analysis', content: '# File Analysis\n\n## File Type\n```bash\nfile evidence.file\nexiftool evidence.file\nbinwalk evidence.file\n```\n\n## Hashes\n```bash\nmd5sum evidence.file\nsha256sum evidence.file\n```' },
      { title: 'Data Extraction', content: '# Data Extraction\n\n## Hidden Data\n```bash\nstrings evidence.file\nforemost evidence.file\nbinwalk -e evidence.file\n```\n\n## Steganography\n```bash\nsteghide extract -sf image.jpg\nzsteg image.png\n```' },
      { title: 'Memory Analysis', content: '# Memory Analysis\n\n## Volatility\n```bash\nvol.py -f memory.dmp imageinfo\nvol.py -f memory.dmp --profile=Win7SP1x64 pslist\nvol.py -f memory.dmp --profile=Win7SP1x64 filescan\n```' },
      { title: 'Flag', content: '# Flag\n\n`FLAG{...}`' },
    ]
  },
  ad: {
    id: 'ad',
    icon: <Server className="h-8 w-8" />,
    color: '#ff00ff',
    sections: [
      { title: 'Enumeration', content: '# Enumeration\n\n## Domain Info\n```bash\nenum4linux -a DC_IP\nldapsearch -x -H ldap://DC_IP -b "dc=domain,dc=local"\n```\n\n## Users & Groups\n```bash\ncrackmapexec smb DC_IP -u user -p pass --users\nbloodhound-python -d domain.local -u user -p pass -ns DC_IP\n```' },
      { title: 'Attack Vectors', content: '# Attack Vectors\n\n## Kerberoasting\n```bash\nGetUserSPNs.py domain/user:pass -dc-ip DC_IP -request\n```\n\n## AS-REP Roasting\n```bash\nGetNPUsers.py domain/ -usersfile users.txt -dc-ip DC_IP\n```\n\n## Pass-the-Hash\n```bash\ncrackmapexec smb targets.txt -u admin -H HASH\n```' },
      { title: 'Privilege Escalation', content: '# Privilege Escalation\n\n## Domain Admin Path\n1. [Initial foothold]\n2. [Lateral movement]\n3. [Privilege escalation]\n\n## DCSync\n```bash\nsecretsdump.py domain/admin@DC_IP\n```' },
      { title: 'Flags', content: '# Flags\n\n## User Flag\n`user.txt`: `FLAG{...}`\n\n## Root Flag\n`root.txt`: `FLAG{...}`' },
    ]
  },
  osint: {
    id: 'osint',
    icon: <Eye className="h-8 w-8" />,
    color: '#ff9900',
    sections: [
      { title: 'Target Information', content: '# Target Information\n\n## Given Data\n- Username/Email/Domain: `...`\n- Context: [Challenge description]' },
      { title: 'Research', content: '# Research\n\n## Social Media\n- Twitter: `...`\n- LinkedIn: `...`\n- GitHub: `...`\n\n## Tools Used\n- Sherlock\n- TheHarvester\n- Maltego\n- Google Dorks' },
      { title: 'Findings', content: '# Findings\n\n## Key Information\n1. [Finding 1]\n2. [Finding 2]\n3. [Finding 3]\n\n## Evidence\n[Screenshots or links]' },
      { title: 'Flag', content: '# Flag\n\n`FLAG{...}`' },
    ]
  },
};

export function TemplatesPanel({ onClose }: { onClose: () => void }) {
  const t = useScopedI18n('templates');
  const tToast = useScopedI18n('toasts');
  const { dispatch } = useWriteUp();
  const { toast } = useToast();

  const handleUseTemplate = (templateKey: string) => {
    const template = templateCategories[templateKey];
    if (!template) return;

    const sections = template.sections.map(sec => ({
      id: uuidv4(),
      type: 'paso' as const,
      title: sec.title,
      content: sec.content,
      screenshots: [],
      isTemplate: false,
    }));

    const categoryNames: Record<string, string> = {
      web: 'Web Security',
      pwn: 'Binary Exploitation',
      crypto: 'Cryptography',
      forensics: 'Forensics',
      ad: 'Active Directory',
      osint: 'OSINT',
    };

    const newWriteup = {
      id: uuidv4(),
      title: `${categoryNames[templateKey]} Writeup`,
      author: '',
      date: new Date().toISOString().split('T')[0],
      difficulty: 'Medio' as const,
      os: (templateKey === 'ad' ? 'Windows' : 'Linux') as 'Linux' | 'Windows',
      tags: [categoryNames[templateKey]],
      machineImage: undefined,
      portfolio: createDefaultPortfolio(),
      sections: sections,
    };

    dispatch({ type: 'LOAD_WRITEUP', payload: newWriteup });
    toast({ 
      title: tToast('success'), 
      description: `${categoryNames[templateKey]} Template geladen.`
    });
    onClose();
  };

  const templates = [
    { key: 'web', label: t('web'), desc: 'SQLi, XSS, CSRF, LFI, RFI, SSRF' },
    { key: 'pwn', label: t('pwn'), desc: 'Buffer Overflow, ROP, Format String' },
    { key: 'crypto', label: t('crypto'), desc: 'RSA, AES, XOR, Custom Ciphers' },
    { key: 'forensics', label: t('forensics'), desc: 'File Analysis, Memory, Steganography' },
    { key: 'ad', label: t('ad'), desc: 'Kerberoasting, Pass-the-Hash, DCSync' },
    { key: 'osint', label: t('osint'), desc: 'Social Media, Dorks, Reconnaissance' },
  ];

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden flex flex-col" style={{ backgroundColor: 'var(--theme-bg)', borderColor: 'var(--theme-border)' }}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl" style={{ color: 'var(--theme-primary)' }}>
            <FileCode className="h-6 w-6" />
            {t('title')}
          </DialogTitle>
          <DialogDescription style={{ color: 'var(--theme-text)' }}>
            Wähle ein vorgefertigtes Template für deinen CTF-Typ
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            {templates.map(({ key, label, desc }) => {
              const template = templateCategories[key];
              return (
                <Card 
                  key={key}
                  className="cursor-pointer transition-all hover:scale-[1.02] group"
                  style={{ 
                    borderColor: template.color,
                    backgroundColor: 'rgba(0,0,0,0.3)',
                    boxShadow: `0 0 10px ${template.color}20`
                  }}
                  onClick={() => handleUseTemplate(key)}
                >
                  <CardHeader className="pb-2">
                    <div 
                      className="w-16 h-16 rounded-lg flex items-center justify-center mb-2 transition-transform group-hover:scale-110"
                      style={{ 
                        backgroundColor: `${template.color}20`,
                        color: template.color,
                        boxShadow: `0 0 20px ${template.color}40`
                      }}
                    >
                      {template.icon}
                    </div>
                    <CardTitle style={{ color: template.color }}>
                      {label}
                    </CardTitle>
                    <CardDescription className="text-sm" style={{ color: 'var(--theme-text)' }}>
                      {desc}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="text-xs" style={{ color: 'var(--theme-text)' }}>
                      <span className="font-semibold">{template.sections.length} Sektionen:</span>
                      <ul className="mt-1 space-y-0.5 opacity-70">
                        {template.sections.map(sec => (
                          <li key={sec.title}>• {sec.title}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-2">
                    <Button 
                      size="sm" 
                      className="w-full transition-all"
                      style={{ 
                        backgroundColor: template.color,
                        color: '#000'
                      }}
                    >
                      {t('useTemplate')}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
