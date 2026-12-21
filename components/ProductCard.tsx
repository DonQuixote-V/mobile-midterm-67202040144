import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { quantityError } from "@/lib/order";

type Props = { name: string; price: number; image: string; value: string; onChange: (v: string) => void };

export default function ProductCard({ name, price, image, value, onChange }: Props) {
  const error = quantityError(value);
  const step = (d: number) => onChange(String(Math.min(999, Math.floor(Number(value) || 0) + d)));
  const button = "grid size-11 place-items-center rounded-xl bg-fg/10 transition active:scale-90";
  return (
    <div className={`card flex gap-4 transition ${Number(value) > 0 ? "border-iris! shadow-lg shadow-iris/20" : ""}`}>
      <Image src={image} alt={name} width={104} height={100} className="size-24 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-bold">{name}</h3>
        <p className="text-sm text-iris">ราคา {price} บาท</p>
        <div className="mt-2 flex justify-end gap-2">
          <button type="button" className={button} onClick={() => step(-1)} aria-label={`ลด${name}`}><Minus size={18} /></button>
          <input type="number" inputMode="numeric" className="field w-16 px-1! py-1! text-center" value={value}
            aria-label={`จำนวน${name}`} aria-invalid={!!error} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value)} />
          <button type="button" className={button} onClick={() => step(1)} aria-label={`เพิ่ม${name}`}><Plus size={18} /></button>
        </div>
        {error && <p role="alert" className="mt-1 text-right text-sm text-danger">{error}</p>}
      </div>
    </div>
  );
}
