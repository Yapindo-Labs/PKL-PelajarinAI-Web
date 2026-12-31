import Image from "next/image";
import {
  BookOpen,
  ClipboardPaste,
  FileText,
  FolderOpen,
  Headphones,
  HelpCircle,
  Layers,
  MessageSquare,
  Network,
} from "lucide-react";
import type { DemoSceneId } from "./timeline";

interface SidebarItem {
  id: string;
  label: string;
  icon: typeof BookOpen;
  badge?: string;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "dashboard", label: "Belajar", icon: BookOpen },
  { id: "notes", label: "Catatan", icon: FileText },
  { id: "mindmap", label: "Mindmap", icon: Network },
  { id: "quiz", label: "Kuis", icon: HelpCircle },
  { id: "flashcard", label: "Flashcard", icon: Layers },
  { id: "source", label: "Sumber", icon: FolderOpen },
  { id: "chat", label: "Tanya AI", icon: MessageSquare },
  { id: "podcast", label: "Podcast", icon: Headphones, badge: "BARU" },
  { id: "paste", label: "Tempel", icon: ClipboardPaste, badge: "BARU" },
];

function getBreadcrumbs(scene: DemoSceneId): string[] {
  if (scene === "home") return ["Beranda"];
  if (scene === "dashboard" || scene === "notes") {
    return ["Beranda", "Fotosintesis"];
  }
  if (scene === "mindmap") return ["Beranda", "Fotosintesis", "Mindmap"];
  if (scene === "quiz") return ["Beranda", "Fotosintesis", "Kuis"];
  if (scene === "flashcard") return ["Beranda", "Fotosintesis", "Flashcard"];
  return ["Beranda"];
}

export function DemoTopBar({ scene }: { scene: DemoSceneId }) {
  const crumbs = getBreadcrumbs(scene);

  return (
    <div className="font-ui flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[#EEF0F4] bg-white px-3 sm:h-13 sm:px-5">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="flex shrink-0 items-center gap-1.5">
          <Image
            src="/assets/brand/logo.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="size-4.5 shrink-0 object-contain"
          />
          <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-brand-ink sm:text-[14px]">
            Pelajarin AI
          </span>
        </div>

        <span className="hidden h-4 w-px bg-[#E5E7EB] sm:block" />

        <div className="hidden min-w-0 items-center gap-1.5 text-[11.5px] sm:flex">
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <span key={crumb} className="flex min-w-0 items-center gap-1.5">
                {index > 0 && <span className="text-[#9CA3AF]">&gt;</span>}
                <span
                  className={`truncate ${
                    isLast
                      ? "font-semibold text-brand-ink"
                      : "text-[#6B7280]"
                  }`}
                >
                  {crumb}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <span className="hidden rounded-full bg-[#FFF0E5] px-2.5 py-1 text-[10.5px] font-semibold text-[#E25800] md:inline-flex">
          Affiliate
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.75 text-[10px] font-semibold text-[#B45309] sm:px-2.5 sm:py-1 sm:text-[10.5px]">
          <span>Streak 12</span>
        </span>
        <span className="hidden rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[10.5px] font-semibold text-[#0284C7] sm:inline-flex">
          Level 5
        </span>
        <span className="inline-flex size-6.5 items-center justify-center rounded-full bg-brand-orange text-[11px] font-bold text-white sm:size-7">
          D
        </span>
      </div>
    </div>
  );
}

export function DemoSidebar({
  activeScene,
  pressedTarget,
}: {
  activeScene: DemoSceneId;
  pressedTarget?: string;
}) {
  return (
    <aside className="font-ui hidden w-22 shrink-0 flex-col items-center gap-1 border-r border-[#EEF0F4] bg-[#FCFCFE] py-3 md:flex lg:w-24">
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === activeScene;
        const targetId =
          item.id === "mindmap"
            ? "nav-mindmap"
            : item.id === "quiz"
              ? "nav-quiz"
              : item.id === "flashcard"
                ? "nav-flashcard"
                : undefined;
        const isPressed = targetId !== undefined && pressedTarget === targetId;

        return (
          <div
            key={item.id}
            data-demo-target={targetId}
            className={`relative flex w-16 flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 transition-[scale,background-color,color] duration-200 ${
              isActive
                ? "bg-[#FFF1E6] text-brand-orange"
                : isPressed
                  ? "scale-95 bg-[#FFF1E6]/80 text-brand-orange"
                  : "text-[#6B7280]"
            }`}
          >
            {item.badge && (
              <span className="absolute -top-0.5 -right-0.5 rounded-full bg-brand-orange px-1 py-px text-[7px] font-bold leading-none text-white">
                {item.badge}
              </span>
            )}
            <Icon className="size-3.5" strokeWidth={isActive ? 2.2 : 1.75} />
            <span className="text-[9.5px] leading-tight font-medium">
              {item.label}
            </span>
          </div>
        );
      })}
    </aside>
  );
}
