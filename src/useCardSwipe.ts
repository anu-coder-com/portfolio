import { useRef, type PointerEvent, type MouseEvent } from "react";

export type Direction = -1 | 1;

// The browser keeps vertical scrolling. Only a deliberate horizontal drag
// should consume the following click (otherwise it opens or flips a card).
export function useCardSwipe(
  enabled: boolean,
  step: (direction: Direction) => void,
) {
  const start = useRef<{
    id: number;
    x: number;
    y: number;
    time: number;
  } | null>(null);
  const dragged = useRef(false);
  function reset(el: HTMLElement) {
    start.current = null;
    el.removeAttribute("data-dragging");
    el.style.removeProperty("--drag");
  }
  return {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      dragged.current = false;
      if (!enabled || !e.isPrimary || e.button !== 0) return;
      const target = (e.target as Element).closest("button") ?? e.currentTarget;
      target.setPointerCapture(e.pointerId);
      start.current = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        time: e.timeStamp,
      };
    },
    onPointerMove(e: PointerEvent<HTMLDivElement>) {
      const from = start.current;
      if (!from || from.id !== e.pointerId) return;
      const dx = e.clientX - from.x,
        dy = e.clientY - from.y;
      if (!dragged.current) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
        if (Math.abs(dx) < Math.abs(dy)) return reset(e.currentTarget);
        dragged.current = true;
      }
      const width = e.currentTarget.clientWidth;
      e.currentTarget.dataset.dragging = "true";
      e.currentTarget.style.setProperty(
        "--drag",
        Math.max(-width, Math.min(dx, width)) + "px",
      );
    },
    onPointerUp(e: PointerEvent<HTMLDivElement>) {
      const from = start.current;
      if (!from || from.id !== e.pointerId) return;
      const dx = e.clientX - from.x;
      reset(e.currentTarget);
      if (!dragged.current) return;
      const threshold = Math.min(70, e.currentTarget.clientWidth * 0.18);
      const flick =
        Math.abs(dx) > 22 && Math.abs(dx) > 0.45 * (e.timeStamp - from.time);
      if (flick || Math.abs(dx) >= threshold) step(dx < 0 ? 1 : -1);
    },
    onPointerCancel(e: PointerEvent<HTMLDivElement>) {
      reset(e.currentTarget);
    },
    onClickCapture(e: MouseEvent<HTMLDivElement>) {
      if (dragged.current && e.detail !== 0) {
        e.preventDefault();
        e.stopPropagation();
      }
      dragged.current = false;
    },
  };
}
