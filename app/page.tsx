"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, CakeSlice, CheckCircle2, ChevronRight, Clock, Home, Info, Menu, Package, RotateCcw, ShoppingCart, User, Wallet } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import OrderSummary from "@/components/OrderSummary";
import { baht, calculate, EMPTY, PAYMENT_INFO, PRODUCTS, quantityError, DELIVERY_FEE } from "@/lib/order";

export default function Page() {
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState(EMPTY);
  const [delivery, setDelivery] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [pay, setPay] = useState<keyof typeof PAYMENT_INFO>("bank");
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [menu, setMenu] = useState(false);
  const order = calculate(qty, delivery);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const reset = () => { setStep(1); setQty(EMPTY); setDelivery(false); setName(""); setAddress(""); setPay("bank"); setAccept(false); setError(""); setMenu(false); };
  const review = () => {
    const bad = PRODUCTS.some((p) => quantityError(qty[p.id]));
    const message = bad ? "กรุณาแก้ไขจำนวนสินค้าให้ถูกต้อง" : order.boxes === 0 ? "จำนวนเป็น 0 กรุณาเลือกสินค้าอย่างน้อย 1 กล่อง"
      : !name.trim() ? "กรุณากรอกชื่อ-นามสกุล" : delivery && !address.trim() ? "กรุณากรอกที่อยู่จัดส่ง" : "";
    setError(message);
    if (!message) setStep(2);
  };
  const confirm = () => {
    if (!accept) return setError("กรุณายอมรับเงื่อนไขก่อนยืนยันคำสั่งซื้อ");
    setError(""); setCode(`NYT${Date.now().toString().slice(-9)}`); setStep(3);
  };
  const alert = error && <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm text-red-200">{error}</p>;
  const radio = "flex min-h-11 items-center gap-3 accent-iris";

  return (
    <main className="mx-auto min-h-dvh w-full max-w-md bg-night pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <header className="relative flex items-center gap-3 px-4 py-4">
        <CakeSlice size={40} strokeWidth={1.5} />
        <div className="flex-1"><h1 className="font-bold">STVC New Year Treats</h1><p className="text-sm text-white/70">สั่งจองเบเกอรี่เทศกาลปีใหม่</p></div>
        <button className="grid size-11 place-items-center" onClick={() => setMenu(!menu)} aria-label="เมนู" aria-expanded={menu}><Menu /></button>
        {menu && <nav className="card absolute right-4 top-16 z-10 w-48"><button className="btn" onClick={reset}><RotateCcw size={18} />เริ่มสั่งซื้อใหม่</button></nav>}
      </header>

      <div className="space-y-4 px-4">
        {step === 1 && <>
          <div className="flex items-center gap-3 rounded-2xl bg-linear-to-br from-[#383285] to-[#1c2450] p-4">
            <div className="flex-1"><p className="text-xl font-bold">ขนมอร่อย ต้อนรับปีใหม่</p><p className="mt-1 text-sm text-gold">ซื้อครบ 5 กล่อง ลด 10%</p></div>
            <Image src="/images/cake.jpg" alt="เค้กเนยสด" width={112} height={108} priority className="size-28 rounded-2xl object-cover" />
          </div>
          <h2 className="title"><ShoppingCart />เลือกสินค้าและจำนวน</h2>
          {PRODUCTS.map((p) => <ProductCard key={p.id} {...p} value={qty[p.id]} onChange={(v) => { setQty({ ...qty, [p.id]: v }); setError(""); }} />)}
          <p className="flex justify-between text-lg" aria-live="polite"><span>ยอดรวม {order.boxes} กล่อง</span><b>{baht(order.subtotal)}</b></p>
          {order.boxes === 0 && <p className="text-sm text-gold">ยังไม่ได้เลือกสินค้า (จำนวนเป็น 0)</p>}
          {order.discount > 0 && <p className="text-sm text-mint">ได้รับส่วนลด {baht(order.discount)}</p>}
          <fieldset className="card">
            <legend className="sr-only">วิธีรับสินค้า</legend>
            <p className="title"><Package />วิธีรับสินค้า</p>
            <label className={radio}><input type="radio" className="size-5" checked={!delivery} onChange={() => setDelivery(false)} />รับที่จุดจำหน่าย</label>
            <label className={radio}><input type="radio" className="size-5" checked={delivery} onChange={() => setDelivery(true)} />จัดส่ง (ค่าจัดส่ง {DELIVERY_FEE} บาท)</label>
            {delivery && <textarea className="field mt-2" rows={3} placeholder="ที่อยู่จัดส่งและเบอร์โทร" aria-label="ที่อยู่จัดส่ง" value={address} onChange={(e) => setAddress(e.target.value)} />}
          </fieldset>
          <label className="block"><span className="title"><User />ชื่อผู้สั่งซื้อ</span><input className="field" autoComplete="name" placeholder="กรอกชื่อ-นามสกุล" value={name} onChange={(e) => setName(e.target.value)} /></label>
          {alert}
          <button className="btn primary" onClick={review}>ดูสรุปยอด<ChevronRight /></button>
        </>}

        {step === 2 && <>
          <h2 className="title">สรุปยอดคำสั่งซื้อ</h2>
          <OrderSummary order={order} />
          <fieldset className="card">
            <legend className="sr-only">วิธีการชำระเงิน</legend>
            <p className="title"><Wallet />วิธีการชำระเงิน</p>
            <label className={radio}><input type="radio" className="size-5" checked={pay === "bank"} onChange={() => setPay("bank")} />โอนเงินผ่านบัญชีธนาคาร</label>
            <label className={radio}><input type="radio" className="size-5" checked={pay === "promptpay"} onChange={() => setPay("promptpay")} />พร้อมเพย์</label>
            <p className="mt-2 break-words text-sm text-white/70">{PAYMENT_INFO[pay]}</p>
          </fieldset>
          <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" className="size-5 accent-iris" checked={accept} onChange={(e) => { setAccept(e.target.checked); setError(""); }} />ยอมรับเงื่อนไขและข้อตกลงในการสั่งซื้อ</label>
          {alert}
          <button className="btn primary" onClick={confirm}>ยืนยันคำสั่งซื้อ<ChevronRight /></button>
          <button className="btn ghost" onClick={() => { setError(""); setStep(1); }}><ArrowLeft />ย้อนกลับ</button>
        </>}

        {step === 3 && <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto mt-4 text-iris" size={104} strokeWidth={1.5} />
          <h2 className="text-3xl font-bold">สั่งซื้อสำเร็จ!</h2><p>ขอบคุณที่สั่งจองกับเรา</p>
          <div className="card space-y-2">
            <p>รหัสคำสั่งซื้อ</p><p className="text-3xl font-bold text-iris">{code}</p>
            <p className="border-t border-white/15 pt-3">สถานะเบื้องต้น</p>
            <p className="inline-flex items-center gap-2 rounded-full bg-mint/10 px-4 py-2 text-sm text-mint"><Clock size={18} />รอตรวจสอบการชำระมัดจำ</p>
          </div>
          <p>ยอดมัดจำที่ต้องชำระ<b className="block text-3xl text-iris">{baht(order.deposit)}</b></p>
          <p className="card flex gap-3 text-left text-sm"><Info className="shrink-0" />กรุณาชำระมัดจำภายใน 3 วัน เพื่อยืนยันคำสั่งซื้อ</p>
          <p className="break-words text-sm text-white/70">{PAYMENT_INFO[pay]}</p>
          <button className="btn primary" onClick={reset}><Home />กลับหน้าหลัก</button>
          <button className="btn ghost" onClick={reset}><RotateCcw />สั่งซื้อใหม่</button>
          <div className="flex justify-center gap-3">{PRODUCTS.map((p) => <Image key={p.id} src={p.image} alt={p.name} width={104} height={100} className="rounded-2xl" />)}</div>
        </div>}
      </div>
    </main>
  );
}
