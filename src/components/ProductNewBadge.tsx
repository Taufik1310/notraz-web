"use client";

import { useSyncExternalStore } from "react";

let currentTime = 0;
let timer: ReturnType<typeof setInterval> | undefined;

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);

  if (listeners.size === 1) {
    currentTime = Date.now();

    timer = setInterval(() => {
      currentTime = Date.now();
      listeners.forEach((listener) => listener());
    }, 60_000);
  }

  return () => {
    listeners.delete(callback);

    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function getSnapshot() {
  return currentTime;
}

function getServerSnapshot() {
  return 0;
}

export default function ProductNewBadge({
  createdAt,
}: {
  createdAt: string;
}) {
  const now = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const createdTime = new Date(createdAt).getTime();
  const age = now - createdTime;
  const fourteenDays = 14 * 86_400_000;

  const isNew =
    now > 0 &&
    Number.isFinite(createdTime) &&
    age >= 0 &&
    age < fourteenDays;

  if (!isNew) return null;

  return (
    <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-paper text-ink">
      New
    </span>
  );
}