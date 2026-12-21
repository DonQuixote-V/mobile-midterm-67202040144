import Image from "next/image";
import { Coins, Tag, Truck } from "lucide-react";
import { baht, calculate, DISCOUNT_MIN_BOXES, DISCOUNT_RATE } from "@/lib/order";

const Row = ({ label, value, color = "" }: { label: React.ReactNode; value: string; color?: string }) => (
  <div className="flex justify-between gap-3 py-1"><span className="flex items-center gap-2">{label}</span><b className={`shrink-0 ${color}`}>{value}</b></div>
);

export default function OrderSummary({ order }: { order: ReturnType<typeof calculate> }) {
  return (
    <div className="space-y-3">
      <div className="card">
        {order.items.filter((i) => i.qty > 0).map((i) => (
          <div key={i.id} className="mb-2 flex items-center gap-3">
            <Image src={i.image} alt="" width={56} height={54} className="size-14 rounded-lg object-cover" />
            <span className="flex-1 text-sm">{i.name} ({i.qty} กล่อง)</span><b>{baht(i.total)}</b>
          </div>
        ))}
        <div className="border-t border-white/15 pt-2 text-sm">
          <Row label="ยอดรวมสินค้า" value={baht(order.subtotal)} />
          <Row label={<><Tag size={16} />ส่วนลด (ครบ {DISCOUNT_MIN_BOXES} กล่อง ลด {DISCOUNT_RATE * 100}%)</>} value={`-${baht(order.discount)}`} color="text-mint" />
          <Row label={<><Truck size={16} />ค่าจัดส่ง</>} value={baht(order.shipping)} />
        </div>
        <div className="mt-2 flex items-center justify-between rounded-xl bg-[#302d6b] p-4 text-xl font-bold">
          <span>ยอดสุทธิ</span><span className="text-2xl">{baht(order.net)}</span>
        </div>
      </div>
      <div className="card flex items-center gap-4">
        <Coins className="shrink-0 text-gold" size={36} />
        <div className="flex-1"><Row label="มัดจำ 30%" value={baht(order.deposit)} color="text-iris" /><Row label="ยอดคงเหลือ" value={baht(order.balance)} color="text-gold" /></div>
      </div>
    </div>
  );
}
