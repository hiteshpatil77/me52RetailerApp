// CircularChart.tsx
import React from 'react';
import { View, Text as RNText } from 'react-native';
import PieChart, { Slice } from 'react-native-pie-chart';

interface Segment {
  value: number;
  color: string;
}

interface CircularChartProps {
  size?: number;
  strokeWidth?: number;
  data: Segment[];
  centerLabel?: string;
}

function getContrastColor(hex: string) {
    const r = parseInt(hex.substr(1, 2), 16);
    const g = parseInt(hex.substr(3, 2), 16);
    const b = parseInt(hex.substr(5, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 150 ? '#000' : '#fff';
  }
  

const CircularChart = ({
  size = 140,
  strokeWidth = 20,
  data,
  centerLabel = '',
}: CircularChartProps) => {
  const radius = (size - strokeWidth) / 2;
  const labelRadius = radius - strokeWidth / 2; // move label inside the stroke
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const total = data.reduce((sum, seg) => sum + seg.value, 0);
  
  const widthAndHeight = 150;
  const series:Slice[] = data.map((d) => {
    return {...d, label: {text: `${Math.floor((d.value/total) * 100)} %`, fill: 'white'}}
  })
//   [{value: 123, color: "#F44336", label: {text: "123%", offsetY: 5, fill: 'white'}}, {value: 321, color: "#2196F3"}, {value: 123, color: "#FFEB3B"}, {value: 789, color: "#4CAF50"}];
  const sliceColor = ['#F44336', '#2196F3', '#FFEB3B', '#4CAF50', '#FF9800'];

  let cumulativePercent = 0;

  const getArcCenter = (percentMid: number) => {
    const angle = (percentMid - 0.25) * 2 * Math.PI;
    const x = center + labelRadius * Math.cos(angle);
    const y = center + labelRadius * Math.sin(angle);
    return { x, y };
  };

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      
      <PieChart
          widthAndHeight={widthAndHeight}
          series={series}
          cover={{radius: 0.65, color: '#FFF'}}
          style={[{borderRadius: 10}]}
        />
      {/* Center label */}
      <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
        <RNText style={{ fontSize: 20, fontWeight: 'bold', color: '#FF830A' }}>
          {centerLabel ? centerLabel : total}
        </RNText>
      </View>
    </View>
  );
};

export default CircularChart;
