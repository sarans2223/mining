import React from 'react';
import { NOTIFICATIONS } from '@/app/lib/mock-data';
import { Terminal } from 'lucide-react';

export const NotificationLog = () => {
  return (
    <div className="h-40 hud-panel border-t border-white/5 overflow-hidden flex flex-col">
      <div className="px-4 py-2 border-b border-white/5 bg-black/20 flex items-center gap-2">
        <Terminal className="w-3 h-3 text-secondary" />
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-secondary">System Command Log</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4 font-mono space-y-2">
        {NOTIFICATIONS.map(notif => (
          <div key={notif.id} className="flex gap-4 text-[10px]">
            <span className="text-muted-foreground">[{notif.time}]</span>
            <span className={`${
              notif.type === 'warning' ? 'text-primary' : 
              notif.type === 'success' ? 'text-green-400' : 
              'text-secondary'
            }`}>
              {notif.text}
            </span>
          </div>
        ))}
        {/* Cursor animation */}
        <div className="flex gap-4 text-[10px]">
          <span className="text-muted-foreground">[14:23:45]</span>
          <span className="text-secondary opacity-80 flex items-center">
            Monitoring active vertices...
            <span className="ml-1 w-2 h-3 bg-secondary animate-pulse"></span>
          </span>
        </div>
      </div>
    </div>
  );
};
