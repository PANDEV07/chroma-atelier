"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Database, Loader2, Sparkles, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PipelineStep {
  id: string;
  label: string;
  detail: string;
  status: "pending" | "running" | "done";
  durationMs?: number;
}

interface AgentReasoningStackProps {
  steps: PipelineStep[];
  isRunning: boolean;
  title?: string;
}

/**
 * UI Stacks (uistacks.dev) inspired AI Agent Reasoning & Execution Trace block.
 * Visualizes live computer-vision colorimetry & SQLite query steps.
 */
export function AgentReasoningStack({
  steps,
  isRunning,
  title = "Chroma Vision & SQLite Engine",
}: AgentReasoningStackProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-[#E7DFD5] bg-white shadow-[0_8px_30px_rgba(23,20,18,0.05)]"
    >
      <div className="flex items-center justify-between border-b border-[#EFE9E1] bg-[#FCFBF9] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-lg",
              isRunning
                ? "bg-[#171412] text-white"
                : "bg-[#EFE7DD] text-[#171412]"
            )}
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
          </div>
          <div>
            <p className="text-xs font-semibold tracking-tight text-[#171412]">
              {title}
            </p>
            <p className="text-[11px] text-[#7A7067]">
              {isRunning
                ? "Memproses ekstraksi CIELAB & mencocokkan katalog SQLite..."
                : "Pipeline analisis selesai dengan akurasi tinggi"}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E7DFD5] bg-white px-2.5 py-1 font-mono text-[10px] text-[#5E554D]">
          <Cpu className="h-3 w-3" />
          UI Stacks Trace
        </span>
      </div>

      <div className="divide-y divide-[#F4EFE9] px-4 py-2">
        <AnimatePresence initial={false}>
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="flex items-start justify-between gap-3 py-2.5"
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5">
                  {step.status === "done" ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600/12 text-emerald-700">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                  ) : step.status === "running" ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#171412] text-white">
                      <Loader2 className="h-3 w-3 animate-spin" />
                    </span>
                  ) : (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#DFD7CD] bg-[#FAF8F5] text-[10px] font-mono text-[#968C82]">
                      {idx + 1}
                    </span>
                  )}
                </div>
                <div>
                  <p
                    className={cn(
                      "text-xs font-medium",
                      step.status === "pending"
                        ? "text-[#9A9086]"
                        : "text-[#171412]"
                    )}
                  >
                    {step.label}
                  </p>
                  <p className="text-[11px] text-[#7A7067]">{step.detail}</p>
                </div>
              </div>

              {step.durationMs !== undefined ? (
                <span className="shrink-0 rounded-md bg-[#F5F1EB] px-1.5 py-0.5 font-mono text-[10px] text-[#6B625A]">
                  {step.durationMs}ms
                </span>
              ) : step.id === "sqlite" && step.status === "done" ? (
                <Database className="h-3.5 w-3.5 text-[#7A7067]" />
              ) : null}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
