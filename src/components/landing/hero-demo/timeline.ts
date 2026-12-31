export type DemoSceneId =
  | "home"
  | "dashboard"
  | "learn"
  | "notes"
  | "mindmap"
  | "quiz"
  | "flashcard";

export type DemoCameraPreset =
  | "wide"
  | "homeFocus"
  | "notesFocus"
  | "quizFocus";

export type DemoStepId =
  | "home-idle"
  | "home-hover-upload"
  | "home-click-upload"
  | "home-dropzone"
  | "home-drag-files"
  | "home-files-listed"
  | "home-click-send"
  | "dash-view"
  | "dash-click-start"
  | "learn-step1"
  | "learn-step1-click"
  | "learn-step2"
  | "learn-step2-select"
  | "learn-step2-click"
  | "learn-step2-correct"
  | "learn-step2-next"
  | "learn-close"
  | "notes-view"
  | "notes-pullback"
  | "notes-click-mindmap"
  | "mindmap-view"
  | "mindmap-click-node"
  | "mindmap-expanded"
  | "mindmap-goto-quiz"
  | "mindmap-click-quiz"
  | "quiz-intro"
  | "quiz-view"
  | "quiz-select"
  | "quiz-checked"
  | "quiz-goto-flashcard"
  | "quiz-click-flashcard"
  | "flashcard-intro"
  | "flashcard-front"
  | "flashcard-back"
  | "flashcard-click-rate";

export interface DemoCamera {
  scale: number;
  x: number;
  y: number;
}

export const CAMERA_PRESETS: Record<DemoCameraPreset, DemoCamera> = {
  wide: { scale: 1, x: 0, y: 0 },
  homeFocus: { scale: 1.36, x: -18, y: -15.5 },
  notesFocus: { scale: 1.15, x: -12.6, y: -12.2 },
  quizFocus: { scale: 1.32, x: -21.5, y: -20.5 },
};

export interface DemoStep {
  id: DemoStepId;
  scene: DemoSceneId;
  duration: number;
  target?: string;
  camera: DemoCameraPreset;
  fallback: { x: number; y: number };
  cursor: {
    visible: boolean;
    click?: boolean;
    pointer?: boolean;
    draggingFiles?: boolean;
  };
}

export const DEMO_STEPS: DemoStep[] = [
  {
    id: "home-idle",
    scene: "home",
    duration: 750,
    camera: "wide",
    fallback: { x: 46, y: 40 },
    cursor: { visible: true },
  },
  {
    id: "home-hover-upload",
    scene: "home",
    duration: 550,
    target: "btn-unggah",
    camera: "homeFocus",
    fallback: { x: 42, y: 60 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "home-click-upload",
    scene: "home",
    duration: 260,
    target: "btn-unggah",
    camera: "homeFocus",
    fallback: { x: 42, y: 60 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "home-dropzone",
    scene: "home",
    duration: 600,
    camera: "homeFocus",
    fallback: { x: 64, y: 58 },
    cursor: { visible: true, draggingFiles: true },
  },
  {
    id: "home-drag-files",
    scene: "home",
    duration: 650,
    target: "dropzone-center",
    camera: "homeFocus",
    fallback: { x: 50, y: 46 },
    cursor: { visible: true, draggingFiles: true },
  },
  {
    id: "home-files-listed",
    scene: "home",
    duration: 700,
    target: "btn-send",
    camera: "homeFocus",
    fallback: { x: 74, y: 78 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "home-click-send",
    scene: "home",
    duration: 300,
    target: "btn-send",
    camera: "homeFocus",
    fallback: { x: 74, y: 78 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "dash-view",
    scene: "dashboard",
    duration: 780,
    target: "btn-mulai",
    camera: "wide",
    fallback: { x: 35, y: 37 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "dash-click-start",
    scene: "dashboard",
    duration: 300,
    target: "btn-mulai",
    camera: "wide",
    fallback: { x: 35, y: 37 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "learn-step1",
    scene: "learn",
    duration: 680,
    target: "btn-lanjut-1",
    camera: "wide",
    fallback: { x: 70, y: 60 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "learn-step1-click",
    scene: "learn",
    duration: 240,
    target: "btn-lanjut-1",
    camera: "wide",
    fallback: { x: 70, y: 60 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "learn-step2",
    scene: "learn",
    duration: 560,
    target: "opt-kloroplas",
    camera: "wide",
    fallback: { x: 42, y: 47 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "learn-step2-select",
    scene: "learn",
    duration: 520,
    target: "btn-periksa",
    camera: "wide",
    fallback: { x: 69, y: 75 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "learn-step2-click",
    scene: "learn",
    duration: 240,
    target: "btn-periksa",
    camera: "wide",
    fallback: { x: 69, y: 75 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "learn-step2-correct",
    scene: "learn",
    duration: 1150,
    target: "btn-lanjut-2",
    camera: "wide",
    fallback: { x: 92, y: 92 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "learn-step2-next",
    scene: "learn",
    duration: 240,
    target: "btn-lanjut-2",
    camera: "wide",
    fallback: { x: 92, y: 92 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "learn-close",
    scene: "learn",
    duration: 300,
    target: "btn-close-learn",
    camera: "wide",
    fallback: { x: 3, y: 4 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "notes-view",
    scene: "notes",
    duration: 1000,
    camera: "notesFocus",
    fallback: { x: 42, y: 48 },
    cursor: { visible: true },
  },
  {
    id: "notes-pullback",
    scene: "notes",
    duration: 500,
    target: "nav-mindmap",
    camera: "wide",
    fallback: { x: 4, y: 31 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "notes-click-mindmap",
    scene: "notes",
    duration: 280,
    target: "nav-mindmap",
    camera: "wide",
    fallback: { x: 4, y: 31 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "mindmap-view",
    scene: "mindmap",
    duration: 560,
    target: "node-kloroplas",
    camera: "wide",
    fallback: { x: 52, y: 35 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "mindmap-click-node",
    scene: "mindmap",
    duration: 280,
    target: "node-kloroplas",
    camera: "wide",
    fallback: { x: 52, y: 35 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "mindmap-expanded",
    scene: "mindmap",
    duration: 950,
    target: "node-kloroplas",
    camera: "wide",
    fallback: { x: 52, y: 35 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "mindmap-goto-quiz",
    scene: "mindmap",
    duration: 480,
    target: "nav-quiz",
    camera: "wide",
    fallback: { x: 4, y: 38 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "mindmap-click-quiz",
    scene: "mindmap",
    duration: 280,
    target: "nav-quiz",
    camera: "wide",
    fallback: { x: 4, y: 38 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "quiz-intro",
    scene: "quiz",
    duration: 200,
    target: "quiz-opt-b",
    camera: "wide",
    fallback: { x: 45, y: 48 },
    cursor: { visible: true },
  },
  {
    id: "quiz-view",
    scene: "quiz",
    duration: 620,
    target: "quiz-opt-b",
    camera: "quizFocus",
    fallback: { x: 45, y: 48 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "quiz-select",
    scene: "quiz",
    duration: 540,
    target: "quiz-check",
    camera: "quizFocus",
    fallback: { x: 68, y: 78 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "quiz-checked",
    scene: "quiz",
    duration: 740,
    target: "quiz-check",
    camera: "quizFocus",
    fallback: { x: 68, y: 78 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "quiz-goto-flashcard",
    scene: "quiz",
    duration: 480,
    target: "nav-flashcard",
    camera: "wide",
    fallback: { x: 4, y: 46 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "quiz-click-flashcard",
    scene: "quiz",
    duration: 280,
    target: "nav-flashcard",
    camera: "wide",
    fallback: { x: 4, y: 46 },
    cursor: { visible: true, pointer: true, click: true },
  },
  {
    id: "flashcard-intro",
    scene: "flashcard",
    duration: 200,
    target: "flashcard-card",
    camera: "wide",
    fallback: { x: 52, y: 49 },
    cursor: { visible: true },
  },
  {
    id: "flashcard-front",
    scene: "flashcard",
    duration: 1000,
    target: "flashcard-card",
    camera: "quizFocus",
    fallback: { x: 52, y: 49 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "flashcard-back",
    scene: "flashcard",
    duration: 1120,
    target: "flashcard-mudah",
    camera: "quizFocus",
    fallback: { x: 68, y: 78 },
    cursor: { visible: true, pointer: true },
  },
  {
    id: "flashcard-click-rate",
    scene: "flashcard",
    duration: 360,
    target: "flashcard-mudah",
    camera: "quizFocus",
    fallback: { x: 68, y: 78 },
    cursor: { visible: true, pointer: true, click: true },
  },
];

export const UPLOAD_FILES = [
  { name: "Fotosintesis - Bab 2.pdf", size: "4.2 MB", color: "#EF4444" },
  { name: "Slide Biologi Sel.pptx", size: "8.1 MB", color: "#F97316" },
  { name: "Rekaman kuliah.m4a", size: "18.5 MB", color: "#0EA5E9" },
  { name: "Video praktikum.mp4", size: "64.2 MB", color: "#6366F1" },
  { name: "Papan tulis.jpg", size: "1.8 MB", color: "#10B981" },
];
