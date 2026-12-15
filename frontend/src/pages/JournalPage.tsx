import React from 'react';
import { AICoachDrawer } from '../components/journal/AICoachDrawer';
import { ReflectionSheet } from '../components/journal/ReflectionSheet';

export const JournalPage: React.FC = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ReflectionSheet />
      </div>
      <div className="lg:col-span-5">
        <AICoachDrawer />
      </div>
    </div>
  );
};
