import { FileText } from "lucide-react";

export function DemoCursor({
  x,
  y,
  visible,
  click,
  pointer,
  clickKey,
  draggingFiles,
}: {
  x: number;
  y: number;
  visible: boolean;
  click?: boolean;
  pointer?: boolean;
  clickKey: string;
  draggingFiles?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 hidden overflow-hidden sm:block"
    >
      <div
        className="absolute top-0 left-0 will-change-transform transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          transform: `translate3d(${x}px, ${y}px, 0)`,
          opacity: visible ? 1 : 0,
        }}
      >
        {click && (
          <span
            key={clickKey}
            className="demo-click-ring pointer-events-none absolute top-0 left-0 size-8 rounded-full border-2 border-brand-orange/75 bg-brand-orange/15"
          />
        )}

        {draggingFiles && (
          <div className="pointer-events-none absolute top-2 left-3 flex items-center">
            <div className="relative h-11 w-10">
              <div className="absolute inset-0 -rotate-12 rounded-md border border-[#CBD5E1] bg-white shadow-sm" />
              <div className="absolute inset-0 rotate-6 rounded-md border border-[#CBD5E1] bg-white shadow-sm" />
              <div className="absolute inset-0 flex items-center justify-center rounded-md border border-[#E2E8F0] bg-white shadow-md">
                <FileText
                  className="size-4.5 text-brand-orange"
                  strokeWidth={1.8}
                />
              </div>
              <span className="absolute -top-2 -right-2 inline-flex size-5 items-center justify-center rounded-full bg-[#EF4444] text-[10px] font-bold text-white shadow-sm">
                5
              </span>
            </div>
          </div>
        )}

        {pointer && !draggingFiles ? (
          <svg
            viewBox="0 0 24 24"
            className={`-mt-1 -ml-2.5 size-5.5 drop-shadow-[0_2px_4px_rgba(15,23,42,0.32)] transition-[scale] duration-150 ${
              click ? "scale-90" : "scale-100"
            }`}
            fill="none"
          >
            <path
              d="M9 11V4.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V10m0-.7a1.5 1.5 0 0 1 3 0V11m0-.2a1.5 1.5 0 0 1 3 0v3.7a6 6 0 0 1-6 6h-2.4a5.5 5.5 0 0 1-4.1-1.8L4.2 14a1.5 1.5 0 0 1 2.2-2L9 14.3V11Z"
              fill="#FFFFFF"
              stroke="#1A1A2E"
              strokeWidth="1.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className={`-mt-0.5 -ml-0.5 size-5 drop-shadow-[0_2px_4px_rgba(15,23,42,0.32)] transition-[scale] duration-150 ${
              click ? "scale-90" : "scale-100"
            }`}
            fill="none"
          >
            <path
              d="M4.5 3.5L19 12.2l-6.3 1.4L9.2 19.8 4.5 3.5Z"
              fill="#FFFFFF"
              stroke="#1A1A2E"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
