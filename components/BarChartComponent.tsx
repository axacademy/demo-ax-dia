import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import type { Score } from '../types';
import { getScoreColorClasses } from '../utils/colors';

interface BarChartComponentProps {
  data: Score[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 p-3 border border-slate-700 rounded-lg shadow-lg">
          <p className="font-bold text-slate-200">{label}</p>
          <p className="text-blue-400">{`점수 : ${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
  
    return null;
  };

const BarChartComponent: React.FC<BarChartComponentProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 450 }} className="text-slate-300">
      <ResponsiveContainer>
        <BarChart
          layout="vertical"
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis type="number" domain={[0, 5]} tick={{ fontSize: 12, fill: '#e2e8f0' }} />
          <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12, fill: '#e2e8f0' }} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.2)' }}/>
          <Legend wrapperStyle={{ paddingTop: '20px' }}/>
          <Bar dataKey="score" name="세부 역량 점수">
            {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getScoreColorClasses(entry.score).fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;