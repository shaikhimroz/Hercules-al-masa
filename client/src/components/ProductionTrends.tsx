import { Card } from "@/components/ui/card";
import { useEffect, useRef } from "react";

export function ProductionTrends() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;

    // Sample data for 24-hour production trend
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const production = [
      20.5, 19.8, 18.2, 17.9, 18.5, 19.2, 21.0, 23.5, 
      25.2, 26.8, 24.9, 25.5, 26.2, 25.8, 24.3, 23.9,
      22.1, 21.8, 22.5, 23.2, 22.8, 21.9, 21.2, 20.8
    ];

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;

    // Vertical grid lines
    for (let i = 0; i <= 6; i++) {
      const x = (i / 6) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = (i / 4) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw production line
    const maxProduction = Math.max(...production);
    const minProduction = Math.min(...production);
    const range = maxProduction - minProduction;

    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 2;
    ctx.beginPath();

    production.forEach((value, index) => {
      const x = (index / (production.length - 1)) * width;
      const normalizedValue = (value - minProduction) / range;
      const y = height - (normalizedValue * height * 0.8) - (height * 0.1);

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Add glow effect
    ctx.shadowColor = '#00ff88';
    ctx.shadowBlur = 4;
    ctx.stroke();

    // Draw data points
    ctx.fillStyle = '#00ff88';
    ctx.shadowBlur = 0;

    production.forEach((value, index) => {
      const x = (index / (production.length - 1)) * width;
      const normalizedValue = (value - minProduction) / range;
      const y = height - (normalizedValue * height * 0.8) - (height * 0.1);

      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Current time indicator
    const currentHour = new Date().getHours();
    const currentX = (currentHour / 23) * width;
    
    ctx.strokeStyle = '#ffaa00';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(currentX, 0);
    ctx.lineTo(currentX, height);
    ctx.stroke();
    ctx.setLineDash([]);

  }, []);

  return (
    <Card className="p-4 bg-slate-800/50 border-slate-700 h-full">
      <div className="mb-3">
        <h3 className="text-slate-200 font-semibold text-sm">Production Trends</h3>
        <p className="text-slate-400 text-xs">24-Hour Water Output (m³/h)</p>
      </div>
      
      <div className="relative h-32 mb-3">
        <canvas 
          ref={canvasRef}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center">
          <div className="text-slate-400">Peak</div>
          <div className="text-green-400 font-mono">26.8 m³/h</div>
        </div>
        <div className="text-center">
          <div className="text-slate-400">Current</div>
          <div className="text-cyan-400 font-mono">24.3 m³/h</div>
        </div>
        <div className="text-center">
          <div className="text-slate-400">Avg</div>
          <div className="text-slate-300 font-mono">22.1 m³/h</div>
        </div>
      </div>
    </Card>
  );
}