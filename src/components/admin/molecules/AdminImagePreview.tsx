
import Image from "next/image";

type AdminImagePreviewProps = {
  src?: string | null;
  alt?: string;
  aspect?: "square" | "video" | "banner";
};

const aspectClasses = {
  square: "aspect-square max-w-[220px]",
  video: "aspect-video",
  banner: "aspect-[3/1]",
};

export default function AdminImagePreview({
  src,
  alt = "Image preview",
  aspect = "video",
}: AdminImagePreviewProps) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-black/10 bg-[#F7F7F5] ${aspectClasses[aspect]}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={
            aspect === "square"
              ? "(max-width: 640px) 100vw, 220px"
              : "(max-width: 768px) 100vw, 800px"
          }
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/30">
            No Image Preview
          </span>
        </div>
      )}
    </div>
  );
}
