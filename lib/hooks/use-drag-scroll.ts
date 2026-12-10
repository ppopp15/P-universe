import {
  useCallback,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { capturePointer, releasePointer } from "@/lib/touch";

/** Pixels the pointer must move before a press becomes a drag. */
const DRAG_THRESHOLD = 5;

/**
 * Pointer-drag scrolling for a scroll container (mouse only).
 *
 * Touch keeps its native swipe scrolling. A press that does not move past
 * the threshold is still a click, and the click that follows a drag is
 * swallowed so a drag never accidentally sorts, selects or opens anything.
 * Column resize/reorder handles stop propagation on pointerdown, so they
 * never reach this handler.
 */
export function useDragScroll<T extends HTMLElement = HTMLDivElement>() {
  const stateRef = useRef<{
    startX: number;
    startY: number;
    startLeft: number;
    startTop: number;
    tracking: boolean;
    dragging: boolean;
    pointerId: number | null;
  }>({
    startX: 0,
    startY: 0,
    startLeft: 0,
    startTop: 0,
    tracking: false,
    dragging: false,
    pointerId: null,
  });

  const onPointerDown = useCallback((e: ReactPointerEvent<T>) => {
    // Mouse only: touch scrolls natively.
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    // Text fields keep their own gestures (caret, selection).
    const target = e.target as HTMLElement | null;
    if (
      target &&
      typeof target.closest === "function" &&
      target.closest("input, textarea, select, [contenteditable='true']")
    ) {
      return;
    }
    const el = e.currentTarget;
    stateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startLeft: el.scrollLeft,
      startTop: el.scrollTop,
      tracking: true,
      dragging: false,
      pointerId: e.pointerId,
    };
  }, []);

  const onPointerMove = useCallback((e: ReactPointerEvent<T>) => {
    const s = stateRef.current;
    if (!s.tracking || e.pointerId !== s.pointerId) return;
    const el = e.currentTarget;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (!s.dragging) {
      if (Math.abs(dx) <= DRAG_THRESHOLD && Math.abs(dy) <= DRAG_THRESHOLD)
        return;
      s.dragging = true;
      capturePointer(el, e.pointerId);
      el.style.setProperty("user-select", "none");
      el.style.setProperty("cursor", "grabbing");
    }
    el.scrollLeft = s.startLeft - dx;
    el.scrollTop = s.startTop - dy;
  }, []);

  const end = useCallback((e: ReactPointerEvent<T>) => {
    const s = stateRef.current;
    if (!s.tracking) return;
    const wasDragging = s.dragging;
    s.tracking = false;
    s.dragging = false;
    s.pointerId = null;
    const el = e.currentTarget;
    el.style.removeProperty("user-select");
    el.style.removeProperty("cursor");
    releasePointer(el, e.pointerId);
    if (wasDragging) {
      // Swallow the click that follows a drag, so a drag never sorts,
      // selects or opens anything underneath the release point.
      const suppress = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", suppress, { capture: true, once: true });
      window.setTimeout(
        () => el.removeEventListener("click", suppress, { capture: true }),
        150,
      );
    }
  }, []);

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: end,
    onPointerCancel: end,
  };
}
