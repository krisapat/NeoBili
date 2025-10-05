"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type Disease = "D" | "M";

type SymptomCheckProps = {
  /** ถ้า AI ทำนายเป็น D/M ให้ส่งเข้ามาเพื่อเปิดชุดนั้นก่อน */
  initialDisease?: Disease;
  /** แจ้ง parent เมื่อผู้ใช้เช็คอาการจน “ควร” override (>=2 ข้อ) */
  onSuggest?: (suggest: Disease | null) => void;
};

const symptoms: Record<Disease, string[]> = {
  D: [
    "ตามัว เห็นจุดดำลอยหรือเงาดำบังบางส่วนของภาพ",
    "มองเห็นแสงวาบในตา",
    "เห็นภาพเบลอหรือบิดเบี้ยวโดยเฉพาะตอนกลางคืน",
    "เป็นเบาหวานและไม่เคยตรวจจอตาในช่วง 6 เดือนที่ผ่านมา",
  ],
  M: [
    "มองเห็นภาพบิดเบี้ยวหรือเส้นตรงดูคดงอ",
    "เห็นจุดดำหรือจุดบอดตรงกลางภาพ",
    "สายตาสั้นมากกว่า -6.00 D",
    "มีประวัติคนในครอบครัวเป็นโรคจอประสาทตาบางหรือหลุดลอก",
  ],
};

export default function SymptomCheck({ initialDisease, onSuggest }: SymptomCheckProps) {
  const [disease, setDisease] = useState<Disease>(initialDisease ?? "D");
  const [checked, setChecked] = useState<string[]>([]);

  // เปลี่ยนชุดอาการตามโรค
  const data = useMemo(() => symptoms[disease], [disease]);

  // ถ้า parent เปลี่ยน initialDisease (เช่น ทำนายใหม่) ให้ sync
  useEffect(() => {
    if (initialDisease && initialDisease !== disease) {
      setDisease(initialDisease);
      setChecked([]); // รีเซ็ต checkbox เมื่อเปลี่ยนชุด
    }
  }, [initialDisease]);

  // แจ้ง parent เมื่อควรแนะนำ override (>=2 ข้อ)
  useEffect(() => {
    if (!onSuggest) return;
    if (checked.length >= 2) onSuggest(disease);
    else onSuggest(null);
  }, [checked, disease]);

  const toggleCheck = (symptom: string) => {
    setChecked((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-5 p-5 bg-white border border-gray-200 rounded-2xl shadow-sm"
    >
      {/* สลับชุดคำถาม D / M */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setDisease("D"); setChecked([]); }}
          className={`px-3 py-1 rounded-lg border ${
            disease === "D" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-300"
          }`}
        >
          โรคเบาหวานขึ้นตา (D)
        </button>
        <button
          onClick={() => { setDisease("M"); setChecked([]); }}
          className={`px-3 py-1 rounded-lg border ${
            disease === "M" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-300"
          }`}
        >
          สายตาสั้นทางพยาธิวิทยา (M)
        </button>
      </div>

      <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <CheckCircle2 className="text-green-500" />
        เช็คอาการเบื้องต้นของ{" "}
        {disease === "D" ? "โรคเบาหวานขึ้นตา" : "สายตาสั้นทางพยาธิวิทยา"}
      </h4>

      <ul className="space-y-2">
        {data.map((symptom, i) => (
          <li key={i} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={checked.includes(symptom)}
              onChange={() => toggleCheck(symptom)}
              className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-400"
            />
            <span className="text-gray-700 text-sm leading-relaxed">
              {symptom}
            </span>
          </li>
        ))}
      </ul>

      {checked.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700"
        >
          {checked.length >= 2
            ? "⚠️ คุณมีอาการเข้าข่ายหลายข้อ ควรพบจักษุแพทย์เพื่อตรวจอย่างละเอียด"
            : "ℹ️ คุณมีอาการบางข้อ ควรสังเกตอาการและตรวจสุขภาพตาเป็นประจำ"}
        </motion.div>
      )}
    </motion.div>
  );
}
