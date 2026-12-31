"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { getRelativeBox } from "./domMath";
import type { DemoStepId } from "./timeline";

const BRANCHES = [
  "1. Gambaran umum",
  "2. Tempat terjadinya: kloroplas",
  "3. Reaksi terang",
  "4. Siklus Calvin",
  "5. Faktor yang memengaruhi",
  "Istilah penting",
];

const SUB_BRANCHES = ["Struktur kloroplas", "Klorofil dan pigmen lain"];

interface CurvePath {
  d: string;
  highlighted?: boolean;
}

export function SceneMindmap({ stepId }: { stepId: DemoStepId }) {
  const clickNode = stepId === "mindmap-click-node";
  const expanded =
    stepId === "mindmap-expanded" ||
    stepId === "mindmap-goto-quiz" ||
    stepId === "mindmap-click-quiz";

  const canvasRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const branchRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [mainPaths, setMainPaths] = useState<CurvePath[]>([]);
  const [subPaths, setSubPaths] = useState<CurvePath[]>([]);

  useEffect(() => {
    const computePaths = () => {
      const canvas = canvasRef.current;
      const root = rootRef.current;
      if (!canvas || !root) return;

      const rBox = getRelativeBox(root, canvas);
      const rx = rBox.right;
      const ry = rBox.top + rBox.height / 2;

      const nextMain: CurvePath[] = [];
      BRANCHES.forEach((_, idx) => {
        const node = branchRefs.current[idx];
        if (!node) return;
        const nBox = getRelativeBox(node, canvas);
        const nx = nBox.left;
        const ny = nBox.top + nBox.height / 2;
        const midX = rx + (nx - rx) * 0.5;
        nextMain.push({
          d: `M ${rx} ${ry} C ${midX} ${ry}, ${midX} ${ny}, ${nx} ${ny}`,
          highlighted: idx === 1 && (clickNode || expanded),
        });
      });
      setMainPaths(nextMain);

      if (expanded) {
        const targetNode = branchRefs.current[1];
        if (targetNode) {
          const tBox = getRelativeBox(targetNode, canvas);
          const tx = tBox.right;
          const ty = tBox.top + tBox.height / 2;
          const nextSub: CurvePath[] = [];
          SUB_BRANCHES.forEach((_, idx) => {
            const sub = subRefs.current[idx];
            if (!sub) return;
            const sBox = getRelativeBox(sub, canvas);
            const sx = sBox.left;
            const sy = sBox.top + sBox.height / 2;
            const midX = tx + (sx - tx) * 0.5;
            nextSub.push({
              d: `M ${tx} ${ty} C ${midX} ${ty}, ${midX} ${sy}, ${sx} ${sy}`,
            });
          });
          setSubPaths(nextSub);
        }
      } else {
        setSubPaths([]);
      }
    };

    const timer = window.setTimeout(computePaths, 16);
    const canvas = canvasRef.current;
    const observer = canvas ? new ResizeObserver(computePaths) : null;
    if (canvas && observer) observer.observe(canvas);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [clickNode, expanded]);

  return (
    <div className="demo-scene-in font-ui relative flex h-full flex-1 items-center overflow-hidden bg-[#FAFBFD] px-3 py-5 sm:px-6">
      <div className="absolute top-4 left-3 z-10 flex flex-col gap-1 rounded-xl border border-[#E5E7EB] bg-white p-1 shadow-xs sm:left-4">
        <span className="inline-flex size-6 items-center justify-center rounded-lg text-[#4B5563]">
          <Plus className="size-3.5" />
        </span>
        <span className="h-px w-full bg-[#EEF0F4]" />
        <span className="inline-flex size-6 items-center justify-center rounded-lg text-[#4B5563]">
          <Minus className="size-3.5" />
        </span>
      </div>

      <div
        ref={canvasRef}
        className="relative mx-auto grid w-full max-w-3xl grid-cols-[auto_auto] items-center gap-x-8 px-2 py-4 sm:grid-cols-[auto_auto_auto] sm:gap-x-10 lg:gap-x-14"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {mainPaths.map((curve, idx) => (
            <path
              key={idx}
              d={curve.d}
              stroke={curve.highlighted ? "#F76703" : "#CBD5E1"}
              strokeWidth={curve.highlighted ? "2.2" : "1.6"}
              strokeLinecap="round"
            />
          ))}
          {subPaths.map((curve, idx) => (
            <path
              key={`sub-${idx}`}
              d={curve.d}
              stroke="#FDBA74"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div
          ref={rootRef}
          className="relative z-10 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12px] font-bold whitespace-nowrap text-brand-ink shadow-xs sm:px-4.5 sm:py-2.5 sm:text-[13px]"
        >
          Fotosintesis
        </div>

        <div className="relative z-10 flex flex-col items-start gap-3.5 sm:gap-4">
          {BRANCHES.map((label, idx) => {
            const isTarget = idx === 1;
            const isActive = isTarget && expanded;
            return (
              <div
                key={label}
                ref={(el) => {
                  branchRefs.current[idx] = el;
                }}
                data-demo-target={isTarget ? "node-kloroplas" : undefined}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap transition-[scale,background-color,color,border-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-3.5 sm:py-1.5 sm:text-[11px] ${
                  isActive
                    ? "border-brand-orange bg-brand-orange text-white shadow-xs"
                    : isTarget && clickNode
                      ? "scale-95 border-brand-orange bg-[#FFF1E6] text-brand-orange"
                      : "border-[#E2E8F0] bg-white text-brand-ink"
                }`}
              >
                {label}
              </div>
            );
          })}
        </div>

        <div className="relative z-10 hidden flex-col items-start gap-6 self-start pt-4 sm:flex">
          {expanded &&
            SUB_BRANCHES.map((label, idx) => (
              <div
                key={label}
                ref={(el) => {
                  subRefs.current[idx] = el;
                }}
                className="rounded-full border border-[#FDBA74]/85 bg-[#FFF7ED] px-3 py-1.5 text-[10.5px] font-semibold whitespace-nowrap text-[#C2410C] transition-opacity duration-250"
              >
                {label}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
