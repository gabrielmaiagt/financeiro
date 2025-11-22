'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import { Meta } from './GoalsBoard';

interface AchievementCardProps {
  achievement: Meta;
}

const formatValue = (value: number, unit?: string) => {
    if (unit === 'R$') {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    }
    return `${value.toLocaleString('pt-BR')} ${unit || ''}`.trim();
  };

const AchievementCard = ({ achievement }: AchievementCardProps) => {
  return (
    <Card className="border-yellow-500/50 bg-gradient-to-br from-yellow-500/10 via-neutral-900 to-neutral-900 transition-transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/10">
      <CardHeader className="flex-row items-center gap-4 space-y-0">
        <Trophy className="w-8 h-8 text-yellow-400" />
        <CardTitle className="text-lg text-yellow-300">{achievement.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-400">
          Meta alcançada: {formatValue(achievement.targetValue, achievement.unit)}
        </p>
      </CardContent>
    </Card>
  );
};

export default AchievementCard;

    