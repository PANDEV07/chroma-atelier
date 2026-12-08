"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  badge?: string | number;
  icon?: ReactNode;
}

interface SegmentedTabsStackProps<T extends string> {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  className?: string;
  compact?: boolean;
}

/**
 * UI Stacks (uistacks.dev) inspired animated segmented control
 * with tactile Framer Motion spring pill indicator.
 */
export function SegmentedTabsStack<T extends string>({
  items,
  value,
  onChange,
  layoutId,
  className,
  compact = false,
}: SegmentedTabsStackProps<T>) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#E7DFD5] bg-[#F4EFE9]/90 p-1.5 backdrop-blur-sm",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const isActive = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-xl font-medium transition-colors cursor-pointer select-none",
              compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
              isActive
                ? "text-[#171412]"
                : "text-[#6D645B] hover:text-[#171412]"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_10px_rgba(23,20,18,0.08)] ring-1 ring-[#E9E2D9]"
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined ? (
                <span
                  className={cn(
                    "ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none",
                    isActive
                      ? "bg-[#171412] text-[#FAF8F5]"
                      : "bg-[#E7DFD5] text-[#5D544B]"
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
