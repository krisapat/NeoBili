interface StatItem {
  label: string;
  value: number; // เปอร์เซ็นต์
  description?: string;
}
export const diseases = [
  {
    key: "D",
    title: "เบาหวานขึ้นตา (Diabetic Retinopathy)",
    description:
      "น้ำตาลสูงต่อเนื่องทำให้หลอดเลือดจอตาเสียหาย อาการ: ตามัว เห็นจุดดำลอย เสี่ยงตาบอดหากปล่อยไว้นาน",
  },
  {
    key: "G",
    title: "ต้อหิน (Glaucoma)",
    description:
      "ความดันลูกตาสูงทำลายเส้นประสาทตา สูญเสียลานสายตาด้านข้างแบบค่อยเป็นค่อยไป มักไม่มีอาการเตือน",
  },
  {
    key: "C",
    title: "ต้อกระจก (Cataract)",
    description:
      "เลนส์ตาขุ่นมัว ทำให้เห็นฟุ้ง มัว สีซีดลง พบมากในผู้สูงอายุ รักษาได้ด้วยผ่าตัด",
  },
  {
    key: "M",
    title: "สายตาสั้นทางพยาธิวิทยา (Pathologic Myopia)",
    description:
      "ลูกตายืดมากผิดปกติ จอตาบางและเสี่ยงหลุดลอก เห็นภาพบิดเบี้ยว/จุดบอด ต้องเฝ้าระวังใกล้ชิด",
  },
];

export const warningSymptoms = [
  "ตามัวลงเรื่อย ๆ แม้ใส่แว่น (ต้อกระจก)",
  "มองเห็นแคบลง เหมือนมองผ่านท่อ หรือสูญเสียการมองเห็นข้าง ๆ (ต้อหิน)",
  "เห็นแสงวาบหรือจุดดำลอย (เสี่ยงเบาหวานขึ้นตาหรือจอประสาทตาบางจากสายตาสั้นทางพยาธิวิทยา)",
  "เจ็บตาเฉียบพลัน ตาแดง ตาพร่ามัว (ต้อหินมุมปิดฉุกเฉิน)",
  "การมองเห็นลดลงอย่างรวดเร็วในไม่กี่วัน (เสี่ยงเบาหวานขึ้นตาหรือจอตาเสื่อม)",
];

// ==== ข้อมูลสถิติ (เฉพาะ 4 โรค) ====
export const statistics: StatItem[] = [
  {
    label: "จำนวนผู้ป่วยต้อหินทั่วโลก",
    value: 76,
    description:
      "องค์การอนามัยโลก (WHO) ระบุว่ามีผู้ป่วยต้อหินมากกว่า 76 ล้านคนทั่วโลก (ปี 2020)",
  },
  {
    label: "ต้อกระจกเป็นสาเหตุหลักของการตาบอด",
    value: 51,
    description:
      "ต้อกระจกเป็นสาเหตุของการตาบอดราว 51% ของผู้ป่วยตาบอดทั่วโลก (WHO)",
  },
  {
    label: "สายตาสั้นทางพยาธิวิทยา พบในคนเอเชียมากที่สุด",
    value: 30,
    description:
      "ประมาณ 30% ของผู้มีสายตาสั้นมาก มีความเสี่ยงเกิดภาวะจอประสาทตาบางหรือหลุดลอก",
  },
  {
    label: "ผู้ป่วยเบาหวานมีโอกาสเกิดเบาหวานขึ้นตา",
    value: 35,
    description:
      "ประมาณ 1 ใน 3 ของผู้ป่วยเบาหวานมีภาวะเบาหวานขึ้นตา หากไม่ได้รับการตรวจเป็นประจำ",
  },
];

export const references = {
  1: "https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment",
  2: "https://www.aao.org/eye-health/diseases/glaucoma",
  3: "https://www.aao.org/eye-health/diseases/cataracts",
  4: "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/diabetic-retinopathy",
  5: "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/pathologic-myopia",
};