import { useState } from 'react';

/**
 * Hafıza haritası için pan (sürükleme) ve zoom (tekerlek + butonlar) kontrolü.
 */
export function useMapControls() {
  const [mapScale, setMapScale] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const startDrag = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
  };

  const doDrag = (e) => {
    if (!isDragging) return;
    setMapPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const endDrag = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const zoomFactor = 0.1;
    if (e.deltaY < 0) {
      setMapScale((prev) => Math.min(prev + zoomFactor, 3));
    } else {
      setMapScale((prev) => Math.max(prev - zoomFactor, 0.5));
    }
  };

  const zoomIn = () => setMapScale((prev) => Math.min(prev + 0.2, 3));
  const zoomOut = () => setMapScale((prev) => Math.max(prev - 0.2, 0.5));
  const resetMap = () => {
    setMapScale(1);
    setMapPan({ x: 0, y: 0 });
  };

  return {
    mapScale,
    mapPan,
    isDragging,
    startDrag,
    doDrag,
    endDrag,
    handleWheel,
    zoomIn,
    zoomOut,
    resetMap,
  };
}
