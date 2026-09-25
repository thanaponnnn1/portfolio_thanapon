import { LineButton } from "./LineButton";

/** Bottom-right on every sales page (spec §7). Clears the iOS home indicator. */
export function FloatingLine() {
  return (
    <div className="fixed right-4 z-30 bottom-[max(1rem,env(safe-area-inset-bottom))]">
      <LineButton location="float" className="shadow-lg">
        ทัก LINE
      </LineButton>
    </div>
  );
}
