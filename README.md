# ts-merge-arrays

รวม array จำนวนเต็ม 3 ชุดให้เป็น array เดียวที่เรียงจากน้อยไปมาก — **โดยไม่ใช้ฟังก์ชัน sort ใดๆ**

## โจทย์

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

> หมายเหตุ: TypeScript ไม่มี type `int[]` โดยตรง จึงใช้ `number[]` เพื่อแทน array ของตัวเลขจำนวนเต็มตามโจทย์

| Parameter      | ลักษณะข้อมูล                              |
| -------------- | ----------------------------------------- |
| `collection_1` | เรียงจากน้อยไปมาก (min `0` → max)        |
| `collection_2` | **เรียงจากมากไปน้อย** (max → min `0`)    |
| `collection_3` | เรียงจากน้อยไปมาก (min `0` → max)        |

ผลลัพธ์คือ array เดียวที่รวมทุกตัวแล้วเรียงจากน้อยไปมาก

## อัลกอริทึม

1. **กลับ** `collection_2` จากมากไปน้อย → น้อยไปมาก (O(n) — ไม่ใช่ sort)
2. **Two-Pointer Merge** รวม array ทีละคู่: `collection_1` + `collection_2` ที่กลับแล้ว จากนั้นรวมกับ `collection_3`

Time Complexity รวม: **O(n)** (n = จำนวนสมาชิกทั้งหมด)

## วิธีติดตั้งและใช้งาน

### ความต้องการ

- [Node.js](https://nodejs.org/) (แนะนำ v18 ขึ้นไป)
- npm (ติดมากับ Node.js)

### Clone Repository

```bash
git clone https://github.com/copyyu/ts-merge-arrays.git
cd ts-merge-arrays
```

### ติดตั้ง Dependencies

```bash
npm install
```

### รัน Unit Test

```bash
npm test
```

### รัน Unit Test แบบดูรายละเอียด

```bash
npx jest --verbose
```

### รัน Unit Test พร้อมดู Coverage

```bash
npm run test:coverage
```

### Build TypeScript → JavaScript

```bash
npm run build
```

## โครงสร้างโปรเจกต์

```
ts-merge-arrays/
├── src/
│   ├── merge.ts          # ฟังก์ชันหลัก merge
│   └── merge.test.ts     # Unit Test (14 เคส)
├── jest.config.js        # ตั้งค่า Jest
├── tsconfig.json         # ตั้งค่า TypeScript
├── package.json          # Dependencies และ scripts
└── README.md
```

## Dependencies

| Package       | เวอร์ชัน  | ใช้ทำอะไร                                        |
| ------------- | --------- | ------------------------------------------------- |
| `typescript`  | ^5.4.0    | TypeScript compiler                               |
| `jest`        | ^29.7.0   | Test runner                                       |
| `ts-jest`     | ^29.1.0   | ให้ Jest รัน TypeScript ได้โดยไม่ต้อง build ก่อน  |
| `@types/jest` | ^29.5.0   | Type definitions สำหรับ Jest                      |

---

*MIT License*
