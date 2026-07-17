// FPSLab — Advanced Results Calculator with High Precision Algorithms

import { gpus, cpus, resolutions } from './hardware.js';

export function generateResults(config) {
  const game = config.game;
  const gpu = gpus.find(g => g.id === config.gpu);
  const cpu = cpus.find(c => c.id === config.cpu);
  const resolution = resolutions.find(r => r.id === config.resolution) || resolutions[0];
  
  if (!game || !gpu || !cpu) return null;
  
  // 1. Get raw hardware scores
  const gpuScore = gpu.score || (gpu.tier * 8);
  const cpuScore = cpu.score || (cpu.tier * 8 + 10);
  const ramGB = parseInt(config.ram) || 16;
  
  // 2. Base Game Performance characteristics
  const gameBaseFps = game.baseFps || 60;
  const gameWeight = game.weight || 1.0;
  
  // 3. Resolution scaling factor (pixel-count based)
  let resolutionFactor = 1.0;
  if (resolution.id === '1440p') resolutionFactor = 0.68;
  else if (resolution.id === '4k') resolutionFactor = 0.40;
  else if (resolution.id === 'uwqhd') resolutionFactor = 0.55;
  else resolutionFactor = 1.0; // 1080p
  
  // 4. RAM capacity penalty
  let ramPenalty = 1.0;
  if (ramGB < 12) {
    ramPenalty = 0.80; // 20% performance drop for 8GB RAM in modern games
  } else if (ramGB >= 32) {
    ramPenalty = 1.05; // slight improvement for dual channel / high capacity
  }
  
  // 5. VRAM capacity bottleneck
  // Modern games at higher resolutions hit VRAM limits.
  let vramPenalty = 1.0;
  const requiredVram = gameWeight * (resolution.id === '4k' ? 12 : resolution.id === '1440p' ? 8 : 6);
  if (gpu.vram < requiredVram) {
    const deficit = requiredVram - gpu.vram;
    vramPenalty = 1.0 - (deficit * 0.10); // 10% drop per missing GB of VRAM
    vramPenalty = Math.max(vramPenalty, 0.50); // Max 50% penalty
  }
  
  // 6. Calculate base performance index (using accurate GPU scores)
  // Shifted curve to account for baseline optimization
  let normalizedPower = (gpuScore / 40.0) + 0.30;
  normalizedPower *= ramPenalty;
  
  // Compute basic engine scaling
  let engineFps = gameBaseFps * normalizedPower * resolutionFactor * vramPenalty;
  
  // 7. CPU Bottleneck & Limits
  // CPU absolute limit: a very slow CPU cannot push high FPS regardless of GPU
  const maxCpuFps = cpuScore * 3.5; 
  if (engineFps > maxCpuFps) {
    engineFps = maxCpuFps; // Hard limit by CPU
  }
  
  // Soft bottleneck if CPU is weak relative to GPU (balance ratio)
  const balanceRatio = cpuScore / (gpuScore + 1);
  if (balanceRatio < 0.7) {
     engineFps *= (0.75 + (balanceRatio * 0.35)); // smooth curve down
  }
  
  // 8. Preset-specific scaling factors
  // Ultra settings
  let ultraFps = engineFps * 0.80;
  // If game has ray tracing and GPU score is low (< 30, roughly tier 5/6), penalize heavily
  if (game.rt) {
    if (gpuScore < 30) {
      ultraFps *= 0.45; // slide-show with RT on budget GPUs
    } else if (gpuScore < 55) {
      ultraFps *= 0.65; // heavy penalty
    } else {
      ultraFps *= 0.80; // moderate RT penalty on high-end
    }
  }
  
  // High settings (standard baseline)
  const highFps = engineFps * 1.0;
  
  // Medium settings
  const mediumFps = engineFps * 1.25;
  
  // Low settings
  const lowFps = engineFps * 1.55;
  
  // 9. Presets optimization calculation (incorporating upscaling technologies)
  // --- Quality Preset ---
  // Aims for high details, maybe DLSS Quality (+30% FPS) if supported, or native
  let qualityPresetFps = highFps;
  if (game.dlss && gpu.brand === 'NVIDIA' && gpuScore >= 20) {
    qualityPresetFps *= 1.30; // DLSS Quality boost
  } else if (game.fsr && gpuScore >= 12) {
    qualityPresetFps *= 1.22; // FSR Quality boost
  }
  
  // --- Balanced Preset ---
  // Aims for solid 60+ FPS, Medium-High details + DLSS/FSR Balanced
  let balancedPresetFps = mediumFps;
  if (game.dlss && gpu.brand === 'NVIDIA' && gpuScore >= 20) {
    balancedPresetFps *= 1.45; // DLSS Balanced boost
  } else if (game.fsr && gpuScore >= 12) {
    balancedPresetFps *= 1.35; // FSR Balanced boost
  }
  // Add Frame Generation if supported (RTX 40-series or FSR3 FG)
  if (game.fg) {
    if (gpu.brand === 'NVIDIA' && gpu.name.includes('40')) {
      balancedPresetFps *= 1.50; // Frame Gen boost (+50%)
    } else if (gpuScore >= 25) {
      balancedPresetFps *= 1.35; // FSR3 Frame Gen boost (+35%)
    }
  }
  
  // --- Performance Preset ---
  // Aims for maximum frames, Medium-Low details + DLSS Performance
  let performancePresetFps = lowFps;
  if (game.dlss && gpu.brand === 'NVIDIA' && gpuScore >= 20) {
    performancePresetFps *= 1.65; // DLSS Performance boost (+65%)
  } else if (game.fsr && gpuScore >= 12) {
    performancePresetFps *= 1.55; // FSR Performance boost (+55%)
  }
  if (game.fg) {
    if (gpu.brand === 'NVIDIA' && gpu.name.includes('40')) {
      performancePresetFps *= 1.55;
    } else if (gpuScore >= 25) {
      performancePresetFps *= 1.38;
    }
  }
  
  // 10. Hardware utilization percentage calculation
  const gpuUtil = Math.min(96 + Math.random() * 3, 99); // GPUs are usually fully utilized
  let cpuUtil = (gpuScore / (cpuScore + 1)) * 60 + Math.random() * 10;
  if (balanceRatio < 0.7) {
    cpuUtil = 90 + Math.random() * 8; // high CPU utilization under bottleneck
  }
  cpuUtil = Math.min(cpuUtil, 99);
  
  const ramUsed = Math.min(6.5 + (gameWeight * 3.5) + (resolution.id === '4k' ? 2 : 0), ramGB * 0.90);
  const vramUsed = Math.min(requiredVram * 0.90 + Math.random() * 0.5, gpu.vram * 0.98);
  
  return {
    game: game,
    config: config,
    fps: {
      ultra: Math.max(Math.round(ultraFps), 12),
      high: Math.max(Math.round(highFps), 22),
      medium: Math.max(Math.round(mediumFps), 32),
      low: Math.max(Math.round(lowFps), 45),
    },
    presetFps: {
      performance: Math.max(Math.round(performancePresetFps), 35),
      balanced: Math.max(Math.round(balancedPresetFps), 25),
      quality: Math.max(Math.round(qualityPresetFps), 15),
    },
    hardware: {
      gpuUtil: Math.round(gpuUtil),
      cpuUtil: Math.round(cpuUtil),
      ramUsed: parseFloat(ramUsed.toFixed(1)),
      ramTotal: ramGB,
      vramUsed: parseFloat(vramUsed.toFixed(1)),
      vramTotal: gpu.vram,
    },
    gpuName: gpu.name,
    cpuName: cpu.name,
    resolution: resolution.name,
  };
}

export function getFpsRating(fps) {
  if (fps >= 144) return { label: 'Киберспорт', class: 'excellent' };
  if (fps >= 80) return { label: 'Отлично', class: 'excellent' };
  if (fps >= 60) return { label: 'Комфортно', class: 'playable' };
  if (fps >= 40) return { label: 'Играбельно', class: 'good' };
  if (fps >= 30) return { label: 'Минимум', class: 'good' };
  return { label: 'Низкий FPS', class: 'heavy' };
}
