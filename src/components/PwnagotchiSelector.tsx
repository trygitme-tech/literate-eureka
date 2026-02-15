"use client";

import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface PwnagotchiFace {
  id: string;
  face: string;
  label: string;
}

export const pwnagotchiFaces: PwnagotchiFace[] = [
  { id: 'look_r', face: '(⚆_⚆)', label: 'look_r' },
  { id: 'look_l', face: '(☉_⚆)', label: 'look_l' },
  { id: 'look_r_happy', face: '(◕‿◕)', label: 'look_r_happy' },
  { id: 'look_l_happy', face: '(◕‿◕)', label: 'look_l_happy' },
  { id: 'sleep', face: '(⇀‿‿↼)', label: 'sleep' },
  { id: 'awake', face: '(◕‿‿◕)', label: 'awake' },
  { id: 'happy', face: '(•‿‿•)', label: 'happy' },
  { id: 'excited', face: '(ᵔ◡◡ᵔ)', label: 'excited' },
  { id: 'grateful', face: '(^▿▿^)', label: 'grateful' },
  { id: 'motivated', face: '(☼▿▿☼)', label: 'motivated' },
  { id: 'demotivated', face: '(≖__≖)', label: 'demotivated' },
  { id: 'lonely', face: '(ب__ب)', label: 'lonely' },
  { id: 'sad', face: '(╥☁╥)', label: 'sad' },
  { id: 'angry', face: "(-_-')", label: 'angry' },
  { id: 'friend', face: '(♥▿▿♥)', label: 'friend' },
  { id: 'broken', face: '(☓▿▿☓)', label: 'broken' },
  { id: 'debug', face: '(#__#)', label: 'debug' },
  { id: 'cool', face: '(⌐■_■)', label: 'cool' },
  { id: 'angry_eyes', face: '(ಠ_ಠ)', label: 'angry_eyes' },
  { id: 'smart', face: '(✜‿‿✜)', label: 'smart' },
  { id: 'bored', face: '(¬_¬)', label: 'bored' },
  { id: 'intense', face: '(▀̿Ĺ̯▀̿ ̿)', label: 'intense' },
  { id: 'hacker1', face: '(⌐■_■)', label: 'hacker1' },
  { id: 'hacker2', face: '( ิ▿ ิ)', label: 'hacker2' },
  { id: 'hacker3', face: '(⚆͜ʖ⚆)', label: 'hacker3' },
  { id: 'hacker4', face: '(҂◡_◡)', label: 'hacker4' },
  { id: 'middle_l', face: '( ͡° ͜つ ͡°)╭∩╮', label: 'middle_l' },
  { id: 'middle_r', face: '╭∩╮( ͡° ͜ʖ ͡°)', label: 'middle_r' },
  { id: 'middle_both', face: '凸(•̀ ͜ʖ •́)凸', label: 'middle_both' },
  { id: 'angry1', face: '(◣_◢)', label: 'angry1' },
  { id: 'angry2', face: "(ง'̀-'́)ง", label: 'angry2' },
  { id: 'angry3', face: '(•ˋ _ ˊ•)', label: 'angry3' },
  { id: 'angry4', face: '凸(｀⌒´メ)凸', label: 'angry4' },
  { id: 'angry5', face: '(╬ಠ益ಠ)', label: 'angry5' },
];

export const PwnagotchiSelector: React.FC = () => {
  const [selectedFace, setSelectedFace] = useState<string>('awake');

  const currentFace = pwnagotchiFaces.find(f => f.id === selectedFace)?.face || '(◕‿‿◕)';

  return (
    <div className="flex items-center gap-2 ml-4">
      <Select value={selectedFace} onValueChange={setSelectedFace}>
        <SelectTrigger 
          className="w-[200px] h-7 text-sm font-mono border-2"
          style={{
            borderColor: 'var(--theme-border)',
            color: 'var(--theme-primary)',
            backgroundColor: 'var(--theme-bg)',
            boxShadow: 'var(--theme-glow)',
          }}
        >
          <SelectValue>
            <span className="text-lg font-bold" style={{ color: 'var(--theme-primary)' }}>
              {currentFace}
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent 
          className="max-h-[300px] font-mono"
          style={{
            borderColor: 'var(--theme-border)',
            backgroundColor: 'var(--theme-bg)',
            borderWidth: '2px',
          }}
        >
          {pwnagotchiFaces.map((face) => (
            <SelectItem 
              key={face.id} 
              value={face.id}
              className="cursor-pointer font-mono"
              style={{
                color: 'var(--theme-text)',
              }}
            >
              <span className="flex items-center gap-2">
                <span className="text-lg font-bold" style={{ color: 'var(--theme-primary)' }}>
                  {face.face}
                </span>
                <span className="text-xs opacity-70">– {face.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
