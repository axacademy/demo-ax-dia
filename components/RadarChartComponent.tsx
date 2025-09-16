import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { Score } from '../types';

interface RadarChartComponentProps {
  data: Score[];
}

const RadarChartComponent: React.FC<RadarChartComponentProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 350 }} className="text-slate-300">
      <ResponsiveContainer>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#475569" />
          <PolarAngleAxis dataKey="name" tick={{ fontSize: 13, fill: '#cbd5e1' }} />
          <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fill: '#94a3b8' }} />
          <Radar name="역량 점수" dataKey="score" stroke="#3b82f6" fill="#60a5fa" fillOpacity={0.5} />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#e2e8f0' }} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChartComponent;