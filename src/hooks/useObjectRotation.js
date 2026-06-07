import { useState } from 'react';

/**
 * Sergi odasındaki 3D objelerin fare ile döndürülmesi.
 * Sürükleme mesafesi küçükse (tık) objeyi kapatır.
 */
export function useObjectRotation(onClickClose) {
  const [objRotation, setObjRotation] = useState({ x: 0, y: 0 });
  const [isRotatingObj, setIsRotatingObj] = useState(false);
  const [rotateStart, setRotateStart] = useState({ x: 0, y: 0 });
  const [objDragDistance, setObjDragDistance] = useState(0);

  const startRotateObj = (e) => {
    setIsRotatingObj(true);
    setRotateStart({ x: e.clientX, y: e.clientY });
    setObjDragDistance(0);
  };

  const doRotateObj = (e) => {
    if (!isRotatingObj) return;
    const deltaX = e.clientX - rotateStart.x;
    const deltaY = e.clientY - rotateStart.y;
    setObjRotation((prev) => ({
      x: prev.x - deltaY * 0.5,
      y: prev.y + deltaX * 0.5,
    }));
    setObjDragDistance((prev) => prev + Math.abs(deltaX) + Math.abs(deltaY));
    setRotateStart({ x: e.clientX, y: e.clientY });
  };

  const endRotateObj = () => {
    setIsRotatingObj(false);
    if (objDragDistance < 6) {
      onClickClose?.();
    }
  };

  return { objRotation, setObjRotation, isRotatingObj, startRotateObj, doRotateObj, endRotateObj };
}
