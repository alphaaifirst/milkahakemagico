'use client';

import { motion } from 'framer-motion';
import { QuickActionsData } from '@/src/types/chat.types';
import { Sparkles } from 'lucide-react';

interface QuickActionsProps {
  data: QuickActionsData;
  onActionClick: (intent: string) => void;
}

export default function QuickActions({ data, onActionClick }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {data.actions.map((action, index) => (
        <motion.button
          key={action.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, duration: 0.2 }}
          onClick={() => onActionClick(action.intent)}
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 hover:border-magic-yellow/50"
        >
          <Sparkles size={12} className="text-magic-yellow" />
          {action.label}
        </motion.button>
      ))}
    </div>
  );
}
