import React from 'react';
import { ArrowRight, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategorySticker } from '../../assets/illustrations/CategoryIllustrations';
import { CompletedStamp, PaperclipSticker } from '../../assets/stickers/StickerPack';
import { useMomentum } from '../../context/MomentumContext';
import { BatteryBar } from '../ui/BatteryBar';
import { StickerCard } from '../ui/StickerCard';
import { TagBadge } from '../ui/TagBadge';
import { WashiTape } from '../ui/WashiTape';

export const ActiveGoalsSnapshot: React.FC = () => {
  const { monthlyGoals, yearlyGoals } = useMomentum();

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          <h3 className="font-display text-xl font-bold">Active Goals Snapshot</h3>
        </div>
        <Link
          to="/goals"
          className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4"
        >
          Open Roadmap <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Pinned Monthly & Yearly Sticky-Note Cards */}
      <div className="grid gap-x-5 gap-y-10 pt-2 md:grid-cols-2 lg:grid-cols-3">
        {monthlyGoals.slice(0, 2).map((mg, idx) => {
          const parentYearly = yearlyGoals.find((yg) => yg.id === mg.yearlyGoalId);
          return (
            <div key={mg.id} className="relative">
              <WashiTape label="MONTHLY" accent={mg.accent} position="top-center" />
              <PaperclipSticker className="pointer-events-none absolute -top-3.5 right-6 z-20 h-7 w-7 rotate-12" />
              {mg.progressPct === 100 && (
                <CompletedStamp className="absolute -top-2.5 right-14 z-20" />
              )}
              <StickerCard tilt={idx % 2 === 0 ? 'left' : 'right'} className="h-full pt-6">
                <div className="mb-3 flex items-start gap-3">
                  <CategorySticker category={parentYearly?.category ?? 'Career'} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
                      <TagBadge
                        label={mg.status.replace('_', ' ')}
                        accent={mg.status === 'at_risk' ? 'coral' : mg.accent}
                      />
                    </div>
                    <h4 className="font-display text-base font-bold leading-snug">{mg.title}</h4>
                  </div>
                </div>
                <BatteryBar value={mg.progressPct} accent={mg.accent} size="sm" />
              </StickerCard>
            </div>
          );
        })}

        {yearlyGoals.slice(0, 1).map((yg) => (
          <div key={yg.id} className="relative md:col-span-2 lg:col-span-1">
            <WashiTape label="2026 NORTH STAR" accent={yg.accent} position="top-center" />
            <PaperclipSticker className="pointer-events-none absolute -top-3.5 right-6 z-20 h-7 w-7 rotate-12" />
            {yg.progressPct === 100 && (
              <CompletedStamp className="absolute -top-2.5 right-14 z-20" />
            )}
            <StickerCard tilt="left" className="h-full pt-6">
              <div className="mb-3 flex items-start gap-3">
                <CategorySticker category={yg.category} />
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
                    <TagBadge label={yg.category} accent={yg.accent} />
                  </div>
                  <h4 className="font-display text-base font-bold leading-snug">{yg.title}</h4>
                </div>
              </div>
              <BatteryBar value={yg.progressPct} accent={yg.accent} size="sm" />
            </StickerCard>
          </div>
        ))}
      </div>
    </section>
  );
};
