import React from 'react';
import { WavyDivider } from '../assets/textures/DividersAndTape';
import { useMomentum } from '../context/MomentumContext';
import { ActiveGoalsSnapshot } from '../components/dashboard/ActiveGoalsSnapshot';
import { FocusStack } from '../components/dashboard/FocusStack';
import { HabitPunchStrip } from '../components/dashboard/HabitPunchStrip';
import { HeroHeader } from '../components/dashboard/HeroHeader';
import { MomentumScoreCard } from '../components/dashboard/MomentumScoreCard';

export const DashboardPage: React.FC = () => {
  const { loading } = useMomentum();

  if (loading) {
    return (
      <div className="sticker-card p-8 text-center font-display text-lg font-bold">
        Loading your notebook...
      </div>
    );
  }

  return (
    <div className="space-y-9">
      <HeroHeader />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <FocusStack />
        </div>
        <div className="lg:col-span-4">
          <MomentumScoreCard />
        </div>
      </div>

      <HabitPunchStrip />

      <WavyDivider />

      <ActiveGoalsSnapshot />
    </div>
  );
};
