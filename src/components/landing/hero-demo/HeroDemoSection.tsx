"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DemoSidebar, DemoTopBar } from "./DemoAppShell";
import { DemoCursor } from "./DemoCursor";
import { getRelativeBox } from "./domMath";
import { SceneDashboard } from "./SceneDashboard";
import { SceneHome } from "./SceneHome";
import { SceneLearn } from "./SceneLearn";
import { SceneMindmap } from "./SceneMindmap";
import { SceneNotes } from "./SceneNotes";
import { SceneFlashcard, SceneQuiz } from "./SceneQuizFlashcard";
import { CAMERA_PRESETS, DEMO_STEPS } from "./timeline";

export function HeroDemoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({
    x: 420,
    y: 220,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    const initialTimer = window.setTimeout(syncMotion, 0);
    mq.addEventListener("change", syncMotion);
    return () => {
      window.clearTimeout(initialTimer);
      mq.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isRunning = inView && tabVisible && !reducedMotion;

  useEffect(() => {
    if (!isRunning) return;
    const current = DEMO_STEPS[stepIndex];
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % DEMO_STEPS.length);
    }, current.duration);
    return () => window.clearTimeout(timer);
  }, [isRunning, stepIndex]);

  const step = DEMO_STEPS[stepIndex];
  const cam = isRunning ? CAMERA_PRESETS[step.camera] : CAMERA_PRESETS.wide;

  const measureCursor = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const width = stage.offsetWidth;
    const height = stage.offsetHeight;
    if (width === 0 || height === 0) return;

    if (step.target) {
      const targetEl = stage.querySelector<HTMLElement>(
        `[data-demo-target="${step.target}"]`
      );
      if (targetEl) {
        const box = getRelativeBox(targetEl, stage);
        setCursorPos({
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
        });
        return;
      }
    }

    setCursorPos({
      x: (step.fallback.x / 100) * width,
      y: (step.fallback.y / 100) * height,
    });
  }, [step]);

  useEffect(() => {
    const timer = window.setTimeout(measureCursor, 24);
    const stage = stageRef.current;
    const observer = stage ? new ResizeObserver(measureCursor) : null;
    if (stage && observer) observer.observe(stage);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [measureCursor]);

  const scene = step.scene;
  const showTopBar = scene !== "learn";
  const showSidebar =
    scene === "dashboard" ||
    scene === "notes" ||
    scene === "mindmap" ||
    scene === "quiz" ||
    scene === "flashcard";
  const pressedTarget = step.cursor.click ? step.target : undefined;

  return (
    <section
      ref={sectionRef}
      aria-label="Pratinjau interaktif ruang belajar Pelajarin AI"
      className="relative px-3 pb-16 sm:px-6 sm:pb-24 lg:px-5"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div
          aria-hidden="true"
          className="pointer-events-none relative h-135 w-full overflow-hidden rounded-2xl border border-brand-border bg-white shadow-[0_24px_60px_-24px_rgba(26,26,46,0.18)] select-none contain-[layout_paint_style] sm:h-145 sm:rounded-3xl lg:h-150"
        >
          <div
            ref={stageRef}
            className="relative flex h-full w-full origin-top-left flex-col will-change-transform transition-transform duration-600 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none max-sm:transform-none!"
            style={{
              transform: `translate3d(${cam.x}%, ${cam.y}%, 0) scale(${cam.scale})`,
            }}
          >
            {showTopBar && <DemoTopBar scene={scene} />}

            <div className="relative flex min-h-0 flex-1 overflow-hidden">
              {showSidebar && (
                <DemoSidebar activeScene={scene} pressedTarget={pressedTarget} />
              )}

              <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                {scene === "home" && (
                  <SceneHome stepId={step.id} mascotActive={isRunning} />
                )}
                {scene === "dashboard" && (
                  <SceneDashboard stepId={step.id} mascotActive={isRunning} />
                )}
                {scene === "learn" && (
                  <SceneLearn stepId={step.id} mascotActive={isRunning} />
                )}
                {scene === "notes" && <SceneNotes mascotActive={isRunning} />}
                {scene === "mindmap" && <SceneMindmap stepId={step.id} />}
                {scene === "quiz" && <SceneQuiz stepId={step.id} />}
                {scene === "flashcard" && <SceneFlashcard stepId={step.id} />}
              </div>
            </div>

            <DemoCursor
              x={cursorPos.x}
              y={cursorPos.y}
              visible={step.cursor.visible && isRunning}
              click={step.cursor.click}
              pointer={step.cursor.pointer}
              clickKey={step.id}
              draggingFiles={step.cursor.draggingFiles}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
