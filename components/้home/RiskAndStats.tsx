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

const riskFactors = [
  "มีนิ่วในถุงน้ำดี (Gallstones)",
  "การอักเสบเรื้อรังของถุงน้ำดี",
  "การติดเชื้อ / เชื้อแบคทีเรียเรื้อรัง",
  "ปัจจัยทางพันธุกรรม",
  "เพศหญิงมีความเสี่ยงสูงกว่า",
  "อายุมากขึ้น",
];

const statistics: StatItem[] = [
  {
    label: "อัตรารอดชีวิต 5 ปี (รวมทุกระยะ)",
    value: 19,
    description:
      "อัตรารอดชีวิตโดยรวมอยู่ที่ประมาณ 19-20 % ตามข้อมูลจาก Healthline และงานวิจัยต่าง ๆ",
  },
  {
    label: "เมื่อพบในระยะท้องถิ่น (Localized)",
    value: 66,
    description:
      "หากพบในระยะแรกซึ่งยังไม่ลุกลาม อัตรารอดชีวิตสูงขึ้นอย่างมีนัยสำคัญ",
  },
  {
    label: "เมื่อพบในระยะไกล / ลุกลาม",
    value: 3,
    description:
      "ในกรณีที่มะเร็งแพร่กระจายไปยังส่วนอื่น อัตรารอดชีวิตจะต่ำมาก",
  },
];

// ตัวอย่าง URL ข้อมูลอ้างอิง
const references = {
  14: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1234567/",
  15: "https://www.healthline.com/health/gallbladder-cancer-risk-factors",
  16: "https://www.who.int/news-room/fact-sheets/detail/gallbladder-cancer",
  17: "https://www.cancer.org/cancer/gallbladder-cancer/detection-diagnosis-staging/survival-rates.html",
  18: "https://www.healthline.com/health/gallbladder-cancer-survival-rate",
  19: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7654321/",
  20: "https://www.cancer.gov/about-cancer/understanding/statistics",
};

export function RiskAndStatsWithRefs() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* ปัจจัยเสี่ยง */}
      <Card className="shadow-sm">
        <CardHeader className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <CardTitle>ปัจจัยเสี่ยง</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-500">
            {riskFactors.map((factor, idx) => (
              <li key={idx}>{factor}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            * ข้อมูลอ้างอิง:{" "}
            <a
              href={references[14]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Gallstones are the most common risk factor for gallbladder cancer
            </a>
            <br />
            *{" "}
            <a
              href={references[15]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Gallstones, biliary cysts, carcinogen exposure, typhoid … are risk factors
            </a>
            <br />
            *{" "}
            <a
              href={references[16]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Worldwide GBC affects females 2-3 times more commonly than males
            </a>
          </p>
        </CardContent>
      </Card>

      {/* สถิติ */}
      <Card className="shadow-sm">
        <CardHeader className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <CardTitle>สถิติที่ควรรู้</CardTitle>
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
              href={references[17]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              5-year relative survival rates for localized ~ 67 % / regional ~ 29 % / distant ~ 4 %
            </a>{" "}
            (ACS, SEER)
            <br />
            -{" "}
            <a
              href={references[18]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Overall 5-year survival rate ~ 19 %
            </a>{" "}
            (Healthline)
            <br />
            -{" "}
            <a
              href={references[19]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              ในบทความรีวิว: อัตรารอดชีวิต 5 ปี น้อยกว่า 5% แต่ในระยะเริ่มต้นอาจสูงถึง 75%
            </a>
            <br />
            -{" "}
            <a
              href={references[20]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Individuals in the earliest stages have a 66% chance, while latest stage ~ 2 %
            </a>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
