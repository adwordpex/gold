# วิธีการ Deploy เว็บไซต์ Gold Investment Explorer (ออนไลน์)

เว็บไซต์นี้เป็น **Static Website** (HTML/CSS/JS) ซึ่งสามารถนำขึ้นออนไลน์ได้ฟรีและง่ายมากผ่านบริการต่างๆ ดังนี้ครับ

## ทางเลือกที่ 1: Vercel (แนะนำ - ง่ายและเร็วที่สุด) ⚡
เหมาะสำหรับผู้เริ่มต้น ไม่ต้องใช้ Command Line

1.  ไปที่ [vercel.com](https://vercel.com/signup) และสมัครสมาชิก (แนะนำ Login with GitHub ถ้ามี)
2.  ติดตั้ง **Vercel CLI** (หรือใช้วิธี Drag & Drop บนหน้าเว็บ)
    -   *วิธี Drag & Drop (ง่ายสุด):* ในหน้า Dashboard ของ Vercel ให้กด **"Add New..."** -> **"Project"** แล้วลากโฟลเดอร์ `gold-investment-explorer` ทั้งก้อนลงไปวางได้เลย
3.  กด **Deploy**
4.  รอสักครู่ ท่านจะได้ URL (เช่น `gold-investment-explorer.vercel.app`) เพื่อส่งให้คนอื่นดูได้ทันที

## ทางเลือกที่ 2: Netlify (สำรอง) 🌐
คล้าย Vercel ใช้วิธีลากวางได้เช่นกัน

1.  ไปที่ [netlify.com](https://www.netlify.com/) และสมัครสมาชิก
2.  Log in เข้าไปที่หน้าแรก (Team Overview)
3.  หาพื่นที่ที่เขียนว่า **"Drag and drop your site output folder here"**
4.  ลากโฟลเดอร์ `gold-investment-explorer` ลงไปวาง
5.  เว็บจะออนไลน์ทันที และจะได้ URL แบบสุ่ม (สามารถเปลี่ยนชื่อได้ใน Site Settings)

## ทางเลือกที่ 3: GitHub Pages (สำหรับนักพัฒนา) 🐱
หากท่านเก็บโค้ดไว้บน GitHub อยู่แล้ว

1.  Push โค้ดขึ้น GitHub Repository
2.  ไปที่ **Settings** ของ Repository นั้น
3.  เลือกเมนู **Pages** (ด้านซ้าย)
4.  ตรง **Source** เลือกเป็น `Deploy from a branch`
5.  เลือก Branch เป็น `main` (หรือ `master`) และโฟลเดอร์ `/ (root)`
6.  กด **Save** รอสักครู่จะได้ URL (เช่น `username.github.io/repo-name`)

---
**ไฟล์ในโปรเจ็ค:**
- `index.html`: หน้าหลัก
- `styles.css`: ไฟล์ตกแต่ง
- `script.js`: ไฟล์สคริปต์คำนวณและกราฟ

*หากต้องการแก้ไขข้อมูลในอนาคต เพียงแค่แก้ไฟล์ในเครื่องแล้วทำขั้นตอน Deploy ซ้ำ (หรือถ้าใช้ GitHub/Vercel แบบเชื่อมต่อกัน มันจะอัปเดตให้อัตโนมัติตอน Push โค้ด)*
