import React from 'react';
import Card from './Card';
import { getScoreColorClasses } from '../utils/colors';

interface StatCardProps {
  title: string;
  value: string;
  className?: string;
  style?: React.CSSProperties;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, className, style }) => {
  const score = parseFloat(value);
  const { text: textColor } = getScoreColorClasses(score);

  return (
    <Card className={`text-left p-4 sm:p-5 ${className || ''}`} style={style}>
      <h4 className="font-medium text-sm text-slate-400 truncate">{title}</h4>
      <p className={`text-3xl font-bold mt-1 ${textColor}`}>{value}</p>
    </Card>
  );
};

export default StatCard;