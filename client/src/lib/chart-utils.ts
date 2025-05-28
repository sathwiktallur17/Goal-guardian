export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
    tension?: number;
    fill?: boolean;
  }[];
}

export function createLineChart(
  canvas: HTMLCanvasElement,
  data: ChartData,
  options: {
    showLegend?: boolean;
    gridColor?: string;
    maxValue?: number;
  } = {}
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { showLegend = false, gridColor = 'rgba(0,0,0,0.1)', maxValue } = options;
  const width = canvas.width;
  const height = canvas.height;
  const padding = 40;

  ctx.clearRect(0, 0, width, height);

  if (data.datasets.length === 0 || data.labels.length === 0) return;

  const dataset = data.datasets[0];
  const maxVal = maxValue || Math.max(...dataset.data);
  const minVal = 0;

  // Draw grid lines
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (height - 2 * padding) * i / 4;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Draw line
  if (dataset.borderColor) {
    ctx.strokeStyle = dataset.borderColor;
    ctx.lineWidth = 3;
    ctx.beginPath();

    dataset.data.forEach((value, index) => {
      const x = padding + (width - 2 * padding) * index / (dataset.data.length - 1);
      const y = height - padding - (height - 2 * padding) * (value - minVal) / (maxVal - minVal);

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = dataset.borderColor;
    dataset.data.forEach((value, index) => {
      const x = padding + (width - 2 * padding) * index / (dataset.data.length - 1);
      const y = height - padding - (height - 2 * padding) * (value - minVal) / (maxVal - minVal);

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Draw labels
  ctx.fillStyle = '#374151';
  ctx.font = '12px Inter';
  ctx.textAlign = 'center';
  
  data.labels.forEach((label, index) => {
    const x = padding + (width - 2 * padding) * index / (data.labels.length - 1);
    ctx.fillText(label, x, height - 10);
  });
}

export function createBarChart(
  canvas: HTMLCanvasElement,
  data: ChartData,
  options: {
    colors?: string[];
    showLabels?: boolean;
  } = {}
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { colors = ['#6366F1', '#EC4899', '#10B981', '#F59E0B'], showLabels = true } = options;
  const width = canvas.width;
  const height = canvas.height;
  const padding = 40;

  ctx.clearRect(0, 0, width, height);

  if (data.datasets.length === 0 || data.labels.length === 0) return;

  const dataset = data.datasets[0];
  const maxValue = Math.max(...dataset.data);
  const barWidth = (width - 2 * padding) / data.labels.length - 20;

  // Draw bars
  dataset.data.forEach((value, index) => {
    const x = padding + index * (barWidth + 20);
    const barHeight = (height - 2 * padding) * value / maxValue;
    const y = height - padding - barHeight;

    ctx.fillStyle = colors[index % colors.length];
    ctx.fillRect(x, y, barWidth, barHeight);

    if (showLabels) {
      // Draw value labels
      ctx.fillStyle = '#374151';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(value.toString(), x + barWidth / 2, y - 5);

      // Draw category labels
      ctx.fillText(data.labels[index], x + barWidth / 2, height - 10);
    }
  });
}
