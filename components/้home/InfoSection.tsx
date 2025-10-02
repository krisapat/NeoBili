"use client";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { AlertTriangle, BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import AnimatedText from "../animation/AnimatedText";
import { RiskAndStatsWithRefs } from "./RiskAndStats";

// ------------------ ข้อมูล ------------------ //
const symptoms = [
  {
    title: "ปวดท้องด้านขวาบน",
    desc: "อาการปวดหรือกดเจ็บบริเวณชายโครงขวา อาจเกิดจากการอักเสบหรือก้อนเนื้องอกในถุงน้ำดี",
  },
  {
    title: "ตัวเหลือง ตาเหลือง",
    desc: "เกิดจากท่อน้ำดีถูกอุดกั้น ทำให้สารบิลิรูบินคั่ง ต้องรีบตรวจโดยแพทย์",
  },
  {
    title: "เบื่ออาหาร น้ำหนักลด",
    desc: "การสูญเสียน้ำหนักโดยไม่ทราบสาเหตุ มักเป็นสัญญาณสำคัญของโรคมะเร็ง",
  },
  {
    title: "ท้องอืด คลื่นไส้ อาเจียน",
    desc: "เกิดจากการทำงานผิดปกติของระบบย่อยอาหาร อาจสัมพันธ์กับการอุดตันของท่อน้ำดี",
  },
  {
    title: "อ่อนเพลียเรื้อรัง",
    desc: "ร่างกายอ่อนแรง เหนื่อยง่าย แม้พักผ่อนเพียงพอ",
  },
];

const riskFactors = [
  "พบมากในผู้หญิงและผู้สูงอายุ",
  "มีนิ่วในถุงน้ำดี (Gallstones)",
  "การอักเสบเรื้อรังของถุงน้ำดี",
  "โรคทางพันธุกรรมบางชนิด",
];

const survivalData = [
  { stage: "ระยะแรก", survival: 60 },
  { stage: "ระยะลุกลาม", survival: 10 },
];

// ------------------ Component ------------------ //
export default function InfoSection() {
  return (
    <>
      {/* หัวข้อ */}
      <div className="space-y-2">
        <AnimatedText
          text="เกี่ยวกับมะเร็งถุงน้ำดี"
          className="text-4xl md:text-6xl text-center text-primary font-bold"
        />
        <AnimatedText
          text="มะเร็งถุงน้ำดีเป็นมะเร็งที่พบได้น้อย แต่เป็นอันตรายสูง หากตรวจพบในระยะแรก โอกาสรักษาจะสูงขึ้นมาก"
          className="text-xl md:text-2xl text-center text-muted-foreground font-medium"
        />
      </div>

      {/* อาการ */}
      <div className="space-y-4">
        <AnimatedText
          text="อาการที่ควรระวัง"
          className="text-2xl text-center font-bold"
        />

        <div className="grid md:grid-cols-3 gap-4">
          {symptoms.map((item, i) => (
            <Card
              key={i}
              className="hover:shadow-md transition-all border hover:border-primary/40"
            >
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <AnimatedText
          text="ข้อมูลเพิ่มเติม"
          className="text-2xl text-center font-bold"
        />
        {/* ปัจจัยเสี่ยง + สถิติ */}
        <RiskAndStatsWithRefs />
      </div>

    </>
  );
}
