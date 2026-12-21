import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export type Notice = { id: number; text: string; type: "success" | "error" | "info" };
const styles = { success: [CheckCircle2, "text-mint"], error: [AlertCircle, "text-danger"], info: [Info, "text-iris"] } as const;

export default function Toast({ notice }: { notice: Notice | null }) {
  const [Icon, color] = styles[notice?.type ?? "info"];
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-[calc(0.75rem+env(safe-area-inset-top))] z-20 flex justify-center px-4">
      {notice && <div key={notice.id} className="toast card flex w-full max-w-sm items-center gap-3 py-3! shadow-xl"><Icon className={`shrink-0 ${color}`} />{notice.text}</div>}
    </div>
  );
}
