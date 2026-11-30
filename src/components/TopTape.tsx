
import TextLoop from "@/components/bits/TextLoop";

// The bar is 36px tall. Its 2400px width means 1 viewBox unit = 2px.
// Pixel size = prop value × 2 (ribbonWidth 18 = 36px, fontSize 8.5 = 17px).
export default function TopTape() {
  return (
    <div
      className="relative h-9 overflow-hidden bg-white"
      role="region"
      aria-label="Notraz Announcement"
    >
      <div className="absolute left-1/2 top-1/2 w-[2400px] -translate-x-1/2 -translate-y-1/2">
        <TextLoop
          text="NOTRAZ WORLD 351"
          separator="✦"
          shape="line"
          speed={60}
          draggable
          pauseOnHover
          ribbon
          ribbonColor="#0a0a0a"
          ribbonWidth={18}
          color="#ffffff"
          fontSize={8.5}
          fontWeight={800}
          letterSpacing={0.6}
        />
      </div>
    </div>
  );
}
