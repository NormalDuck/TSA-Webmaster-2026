import { LIPSUM } from "@/lib/lipsum";

export default function References() {
  return (
    <div className="p-10">
      <div className="grid grid-cols-2 gap-5">
        <div className="p-4 bg-white/10 rounded-lg border border-white/20">
          Code Stack: <br />
          this website uses <code>pnpm</code> to manage external packages. The entire project is
          composed using immer, lucide-icons {LIPSUM}
        </div>
      </div>
    </div>
  );
}
