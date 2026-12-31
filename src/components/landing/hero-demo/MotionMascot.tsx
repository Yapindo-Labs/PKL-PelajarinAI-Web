import Image from "next/image";

export type MascotName = "idle" | "nap" | "read" | "thumbsup";

const MASCOT_SRC: Record<MascotName, string> = {
  idle: "/assets/mascot/kiko-books.png",
  nap: "/assets/mascot/kiko-confused.png",
  read: "/assets/mascot/kiko-reading.png",
  thumbsup: "/assets/mascot/kiko-thumbsup.png",
};

export function MotionMascot({
  name,
  size = 96,
  className = "",
}: {
  name: MascotName;
  active: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={MASCOT_SRC[name]}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`object-contain select-none ${className}`}
    />
  );
}
