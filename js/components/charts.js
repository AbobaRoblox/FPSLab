// FPSLab — Charts (Canvas API)

export function drawDonutChart(canvas, percentage, color = '#3DF4A4', size = 100) {
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);
  
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 8;
  const lineWidth = 6;
  
  // Background arc
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
  
  // Animated fill arc
  const endAngle = (percentage / 100) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, -Math.PI / 2, endAngle);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function animateDonut(canvas, targetPercentage, color, size = 100) {
  let current = 0;
  const step = targetPercentage / 40; // ~40 frames
  
  function draw() {
    current = Math.min(current + step, targetPercentage);
    drawDonutChart(canvas, current, color, size);
    if (current < targetPercentage) {
      requestAnimationFrame(draw);
    }
  }
  
  requestAnimationFrame(draw);
}

export function getUtilColor(percentage) {
  if (percentage >= 90) return '#EF4444'; // danger
  if (percentage >= 70) return '#F59E0B'; // warning
  return '#3DF4A4'; // accent
}
