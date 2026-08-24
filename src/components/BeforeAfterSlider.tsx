import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Columns2, SlidersHorizontal, ZoomIn, Sparkles, CheckCircle2 } from 'lucide-react';
import { BeforeAfterItem } from '../types';

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
  onZoom?: (imgUrl: string, title: string) => void;
  defaultMode?: 'slider' | 'sideBySide';
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  item,
  onZoom,
  defaultMode = 'slider',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<'slider' | 'sideBySide'>(defaultMode);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div 
      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
      id={`before-after-card-${item.id}`}
    >
      {/* Card Header & Controls */}
      <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/50">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-100 text-pink-700 border border-pink-200/60">
              {item.categoryLabel}
            </span>
            <span className="text-xs font-semibold text-sky-700 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              Verified Transformation
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 leading-snug font-heading">
            {item.title}
          </h3>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              viewMode === 'slider'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Interactive Split Slider"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('sideBySide')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              viewMode === 'sideBySide'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Side by Side Comparison"
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Side-by-Side</span>
          </button>
        </div>
      </div>

      {/* Visual Comparison Area */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        {viewMode === 'slider' ? (
          <div
            ref={containerRef}
            className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden select-none cursor-ew-resize bg-slate-900 shadow-inner group"
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              handleMove(e.touches[0].clientX);
            }}
          >
            {/* After Image (Full background) */}
            <img
              src={item.afterImg}
              alt={`${item.title} - After`}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={item.beforeImg}
                alt={`${item.title} - Before`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  height: '100%'
                }}
              />
            </div>

            {/* Splitter Line and Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              style={{ left: `calc(${sliderPosition}% - 2px)` }}
            >
              {/* Central Drag Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-pink-600 shadow-xl flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
                <div className="flex items-center gap-1 text-pink-600 font-bold text-xs">
                  <span>‹</span>
                  <span>›</span>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="absolute top-3 left-3 z-30 pointer-events-none">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-red-600/90 text-white shadow-md backdrop-blur-sm">
                Before
              </span>
            </div>
            <div className="absolute top-3 right-3 z-30 pointer-events-none">
              <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-600/90 text-white shadow-md backdrop-blur-sm">
                After
              </span>
            </div>

            {/* Quick Zoom Trigger */}
            {onZoom && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(item.afterImg, item.title);
                }}
                className="absolute bottom-3 right-3 z-30 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold backdrop-blur-sm shadow-md flex items-center gap-1.5 transition-all opacity-90 hover:opacity-100"
                title="Zoom into finished result"
              >
                <ZoomIn className="w-4 h-4" />
                <span className="hidden sm:inline">Zoom Result</span>
              </button>
            )}

            {/* Floating helper hint on hover */}
            <div className="absolute bottom-3 left-3 z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/70 text-slate-200 text-[11px] px-2.5 py-1 rounded-md backdrop-blur-sm">
              Drag slider left or right
            </div>
          </div>
        ) : (
          /* Side by Side Mode */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
              <img
                src={item.beforeImg}
                alt={`${item.title} - Before`}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-red-600/90 text-white shadow-md">
                Before
              </span>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 group">
              <img
                src={item.afterImg}
                alt={`${item.title} - After`}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-emerald-600/90 text-white shadow-md">
                After
              </span>
              {onZoom && (
                <button
                  type="button"
                  onClick={() => onZoom(item.afterImg, item.title)}
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-semibold shadow-md flex items-center gap-1.5 transition-all"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Narrative & Highlights */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-sm text-slate-600 leading-relaxed">
            {item.description}
          </p>

          {item.highlights && item.highlights.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-1.5">
              {item.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-pink-600 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
