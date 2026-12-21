# STVC New Year Treats (Next.js App Router + Tailwind CSS)

## รันในเครื่อง (Node.js 20.9 ขึ้นไป)
    npm install
    npm run dev      # เปิด http://localhost:3000

## อัปขึ้น Vercel
วิธี A: แตก zip > อัปโฟลเดอร์ขึ้น GitHub > vercel.com > Add New > Project > Import > Deploy
วิธี B: ในโฟลเดอร์โปรเจกต์ รัน `npx vercel --prod` แล้วทำตามขั้นตอน

## แก้ไข
- ราคา ส่วนลด ค่าส่ง เลขบัญชี: lib/order.ts
- รูปสินค้า: public/images/cake.jpg, cookie.jpg

หมายเหตุ: ยังไม่มีฐานข้อมูล คำสั่งซื้อจะไม่ถูกส่งถึงร้านหรือบันทึกไว้
