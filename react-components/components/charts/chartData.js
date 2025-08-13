// Chart data replicated from original js/components.js
export const chartData = {
  month: {
    barChart: [
      { label: 'Jan', value: 12.5, height: '60%' },
      { label: 'Feb', value: 16.8, height: '80%' },
      { label: 'Mar', value: 9.2, height: '45%' },
      { label: 'Apr', value: 22.1, height: '95%' },
      { label: 'May', value: 14.3, height: '70%' },
      { label: 'Jun', value: 18.7, height: '85%' }
    ],
    lineChart: {
      path: "M 20 150 Q 60 120 100 100 Q 140 80 180 60 Q 220 40 260 30",
      areaPath: "M 20 150 Q 60 120 100 100 Q 140 80 180 60 Q 220 40 260 30 L 260 150 L 20 150 Z",
      points: [
        { x: 20, y: 150 }, { x: 60, y: 120 }, { x: 100, y: 100 },
        { x: 140, y: 80 }, { x: 180, y: 60 }, { x: 220, y: 40 }, { x: 260, y: 30 }
      ]
    }
  },
  quarter: {
    barChart: [
      { label: 'Q1', value: 38.5, height: '65%' },
      { label: 'Q2', value: 55.1, height: '88%' },
      { label: 'Q3', value: 42.8, height: '72%' },
      { label: 'Q4', value: 61.2, height: '98%' }
    ],
    lineChart: {
      path: "M 40 140 Q 100 110 160 85 Q 220 55 260 25",
      areaPath: "M 40 140 Q 100 110 160 85 Q 220 55 260 25 L 260 150 L 40 150 Z",
      points: [
        { x: 40, y: 140 }, { x: 100, y: 110 }, { x: 160, y: 85 }, { x: 260, y: 25 }
      ]
    }
  },
  year: {
    barChart: [
      { label: '2021', value: 145.2, height: '58%' },
      { label: '2022', value: 198.6, height: '79%' },
      { label: '2023', value: 267.3, height: '92%' },
      { label: '2024', value: 324.7, height: '100%' }
    ],
    lineChart: {
      path: "M 50 130 Q 110 105 170 75 Q 230 40 270 20",
      areaPath: "M 50 130 Q 110 105 170 75 Q 230 40 270 20 L 270 150 L 50 150 Z",
      points: [
        { x: 50, y: 130 }, { x: 110, y: 105 }, { x: 170, y: 75 }, { x: 270, y: 20 }
      ]
    }
  }
};
