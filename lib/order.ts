export const PRODUCTS = [
  { id: "cake", name: "เค้กเนยสด", price: 350, image: "/images/cake.jpg" },
  { id: "cookie", name: "คุกกี้เนย", price: 120, image: "/images/cookie.jpg" },
];
// แก้เงื่อนไขร้านได้ที่นี่
export const DISCOUNT_MIN_BOXES = 5;
export const DISCOUNT_RATE = 0.1;
export const DELIVERY_FEE = 40;
export const DEPOSIT_RATE = 0.3;
export const PAYMENT_INFO = {
  bank: "ธนาคาร / เลขบัญชี / ชื่อบัญชีของร้าน (แก้ใน lib/order.ts)",
  promptpay: "หมายเลขพร้อมเพย์ของร้าน (แก้ใน lib/order.ts)",
};

export type Quantities = Record<string, string>;
export const EMPTY: Quantities = { cake: "0", cookie: "0" };

export function quantityError(v: string) {
  const n = Number(v);
  if (v === "") return "กรุณากรอกจำนวน";
  if (n < 0) return "จำนวนต้องไม่ติดลบ";
  if (!Number.isInteger(n)) return "จำนวนต้องเป็นจำนวนเต็ม";
  if (n > 999) return "สั่งได้ไม่เกิน 999 กล่องต่อรายการ";
  return "";
}

export function calculate(q: Quantities, delivery: boolean) {
  const items = PRODUCTS.map((p) => {
    const qty = quantityError(q[p.id]) ? 0 : Number(q[p.id]);
    return { ...p, qty, total: qty * p.price };
  });
  const boxes = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const discount = boxes >= DISCOUNT_MIN_BOXES ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const shipping = delivery && boxes > 0 ? DELIVERY_FEE : 0;
  const net = subtotal - discount + shipping;
  const deposit = Math.ceil(net * DEPOSIT_RATE);
  return { items, boxes, subtotal, discount, shipping, net, deposit, balance: net - deposit };
}
export const baht = (n: number) => `${n.toLocaleString("th-TH")} บาท`;
