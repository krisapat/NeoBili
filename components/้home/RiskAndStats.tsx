"use client";

import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, BarChart3 } from "lucide-react";

interface StatItem {
  label: string;
  value: number; // เปอร์เซ็นต์
  description?: string;
}

// ==== อาการที่ควรระวัง ====
const warningSymptoms = [
  "การมองเห็นแคบลง เหมือนมองผ่านท่อ (ลักษณะต้อหิน)",
  "เห็นจุดดำหรือแสงวาบผิดปกติ (เสี่ยงจอประสาทตาหลุดลอก/เบาหวานขึ้นตา)",
  "มองเห็นตรงกลางภาพบิดเบี้ยว (AMD)",
  "ตามัวลงเรื่อย ๆ แม้ใส่แว่น (ต้อกระจก)",
  "เจ็บตาเฉียบพลัน ตาแดง ตาพร่ามัว (ต้อหินมุมปิดฉุกเฉิน)",
  "การมองเห็นลดลงอย่างรวดเร็วในไม่กี่วัน",
];

// ==== ข้อมูลสถิติ (ตัวอย่าง: ต้อหิน / AMD) ====
const statistics: StatItem[] = [
  {
    label: "จำนวนผู้ป่วยต้อหินทั่วโลก",
    value: 76,
    description:
      "องค์การอนามัยโลก (WHO) ระบุว่ามีผู้ป่วยต้อหินมากกว่า 76 ล้านคนทั่วโลก (ปี 2020)",
  },
  {
    label: "AMD พบในผู้สูงอายุ > 60 ปี",
    value: 25,
    description:
      "ประมาณ 1 ใน 4 ของผู้ที่อายุมากกว่า 60 ปี มีภาวะจอประสาทตาเสื่อมตามวัย",
  },
  {
    label: "ต้อกระจกเป็นสาเหตุหลักของการตาบอด",
    value: 51,
    description:
      "ต้อกระจกเป็นสาเหตุของการตาบอดราว 51% ของผู้ป่วยตาบอดทั่วโลก (WHO)",
  },
];

const references = {
  1: "https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment",
  2: "https://www.aao.org/eye-health/diseases/glaucoma",
  3: "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/age-related-macular-degeneration",
  4: "https://www.aao.org/eye-health/diseases/cataracts",
};

export function EyeRiskAndStatsWithRefs() {
  return (
    <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
      {/* อาการที่ควรระวัง */}
      <Card className="shadow-md transition-all hover:shadow-lg border-2 hover:border-primary">
        <CardHeader className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <CardTitle>อาการที่ควรระวัง</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
            {warningSymptoms.map((symptom, idx) => (
              <li key={idx}>{symptom}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            * หากพบอาการเหล่านี้ ควรรีบพบจักษุแพทย์ทันที
          </p>
        </CardContent>
      </Card>

      {/* สถิติ */}
      <Card className="shadow-md transition-all hover:shadow-lg border-2 hover:border-primary">
        <CardHeader className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          <CardTitle>ข้อมูลสถิติที่ควรรู้</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {statistics.map((stat, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1 text-sm font-medium">
                <span>{stat.label}</span>
                <span className="font-bold">{stat.value}%</span>
              </div>
              <Progress value={stat.value} className="h-2" />
              {stat.description && (
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              )}
            </div>
          ))}

          <CardDescription className="text-sm pt-3 border-t text-gray-500">
            * ข้อมูลอ้างอิง: <br />
            -{" "}
            <a
              href={references[1]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              WHO – Blindness and visual impairment statistics
            </a>
            <br />
            -{" "}
            <a
              href={references[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              American Academy of Ophthalmology – Glaucoma
            </a>
            <br />
            -{" "}
            <a
              href={references[3]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              National Eye Institute – Age-related Macular Degeneration (AMD)
            </a>
            <br />
            -{" "}
            <a
              href={references[4]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              American Academy of Ophthalmology – Cataracts
            </a>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
