"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { predictImage } from "@/actions/actions";
import { HeartPulse } from "lucide-react";
import { toast } from "sonner";
import { classInfo, diseaseDetails } from "@/utils/data";
import WarningInfo from "@/components/้home/WarningInfo";

type Prediction = {
  class: "N" | "D" | "M";
  confidence: number;
};

export default function AiPage() {
  const [form, setForm] = useState({ gender: "", age: "" });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [finalResult, setFinalResult] = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ อาการของแต่ละโรค
  const symptoms = {
    D: [
      "ตามัว เห็นจุดดำลอยหรือเงาดำบังบางส่วนของภาพ",
      "มองเห็นแสงวาบในตา",
      "เห็นภาพเบลอหรือบิดเบี้ยว",
      "เป็นเบาหวานและไม่เคยตรวจจอตาใน 6 เดือนที่ผ่านมา",
    ],
    M: [
      "มองเห็นภาพบิดเบี้ยวหรือเส้นตรงดูคดงอ",
      "เห็นจุดดำหรือจุดบอดตรงกลางภาพ",
      "สายตาสั้นมากกว่า -6.00 D",
      "คนในครอบครัวเคยมีจอประสาทตาหลุดลอก",
    ],
  };

  const [checked, setChecked] = useState<{ D: string[]; M: string[] }>({
    D: [],
    M: [],
  });

  // ✅ เมื่อคลิก checkbox
  const toggleCheck = (disease: "D" | "M", symptom: string) => {
    setChecked((prev) => {
      const exists = prev[disease].includes(symptom);
      return {
        ...prev,
        [disease]: exists
          ? prev[disease].filter((s) => s !== symptom)
          : [...prev[disease], symptom],
      };
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setFinalResult(null);
  };

  const validateForm = () => {
    if (!form.gender || !form.age) {
      toast.warning("กรุณากรอกเพศและอายุให้ครบ");
      return false;
    }
    if (!selectedFile) {
      toast.warning("กรุณาอัปโหลดรูปภาพก่อน");
      return false;
    }
    return true;
  };

    const handlePredict = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const data = await predictImage(selectedFile!);
      const preds: Prediction[] = data?.allPredictions || [];

      if (!preds.length) {
        toast.error("ไม่พบผลจาก AI");
        return;
      }

      const score: Record<"N" | "D" | "M", number> = { N: 0, D: 0, M: 0 };
      preds.forEach((p) => (score[p.class] = p.confidence));

      const age = parseInt(form.age);
      const gender = form.gender;

      // ✅ เพิ่มเกณฑ์คะแนนจากเพศ/อายุ
      if (age > 40) score.D += 0.15;
      if (age < 25) score.N += 0.1;
      if (gender === "male") score.M += 0.05;
      if (gender === "female") score.D += 0.05;

      // ✅ เพิ่มเกณฑ์จากอาการ
      if (checked.D.length >= 2) score.D += 0.2;
      else if (checked.D.length === 1) score.D += 0.1;

      if (checked.M.length >= 2) score.M += 0.2;
      else if (checked.M.length === 1) score.M += 0.1;

      // ✅ เพิ่มเกณฑ์สำหรับ “ปกติ (N)”
      const totalSymptoms = checked.D.length + checked.M.length;
      if (totalSymptoms === 0) score.N += 0.25;  // ไม่มีอาการเลย → เสริมคะแนน N
      else if (totalSymptoms === 1) score.N += 0.1; // มีนิดเดียว
      if (score.N > 0.6 && score.N > score.D && score.N > score.M) {
        score.N += 0.1; // ถ้า AI เองมั่นใจว่า N อยู่แล้ว เสริมอีกนิด
      }

      // จำกัดไม่ให้เกิน 1.0
      (Object.keys(score) as (keyof typeof score)[]).forEach(
        (k) => (score[k] = Math.min(score[k], 1))
      );

      const finalClass = (Object.keys(score) as ("N" | "D" | "M")[]).reduce((a, b) =>
        score[a] > score[b] ? a : b
      );

      setFinalResult({ class: finalClass, confidence: score[finalClass] });
      toast.success("ประมวลผลสำเร็จ 🎉");
    } catch (err) {
      console.error("Predict error:", err);
      toast.error("เกิดข้อผิดพลาดระหว่างประมวลผล");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <Card className="w-full max-w-3xl shadow-xl border border-blue-100 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-blue-700">
            👁️ Eye Disease AI Classification
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          {/* ฟอร์มเพศ/อายุ */}
          <div className="p-4 rounded-xl border border-blue-100">
            <h3 className="font-semibold text-blue-700 mb-3">ข้อมูลผู้ใช้</h3>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">เพศ</label>
                <Select
                  value={form.gender}
                  onValueChange={(v) => setForm({ ...form, gender: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="เลือกเพศ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">ชาย</SelectItem>
                    <SelectItem value="female">หญิง</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">อายุ</label>
                <Input
                  type="number"
                  placeholder="กรอกอายุ"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* 🔹 เช็คอาการ */}
          <div className="p-4 rounded-xl border border-gray-200">
            <h3 className="font-semibold text-blue-700 mb-2">
              เช็คอาการเบื้องต้น
            </h3>

            {/* โรคเบาหวานขึ้นตา */}
            <div className="mb-4">
              <p className="font-semibold text-gray-800 mb-2">
                🔹 โรคเบาหวานขึ้นตา (D)
              </p>
              <ul className="space-y-2">
                {symptoms.D.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={checked.D.includes(s)}
                      onChange={() => toggleCheck("D", s)}
                      className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-400"
                    />
                    <span className="text-sm text-gray-700 leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* โรคสายตาสั้นทางพยาธิวิทยา */}
            <div>
              <p className="font-semibold text-gray-800 mb-2">
                🔹 โรคสายตาสั้นทางพยาธิวิทยา (M)
              </p>
              <ul className="space-y-2">
                {symptoms.M.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={checked.M.includes(s)}
                      onChange={() => toggleCheck("M", s)}
                      className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-400"
                    />
                    <span className="text-sm text-gray-700 leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* อัปโหลดรูป */}
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="cursor-pointer border-2 border-blue-200 rounded-lg"
          />

          {/* ปุ่ม Predict */}
          <Button
            onClick={handlePredict}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg py-2 rounded-lg"
            disabled={loading}
          >
            {loading ? "กำลังประมวลผล..." : "Predict"}
          </Button>

          {/* Preview */}
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-4 max-w-xs border-4 border-blue-100 rounded-xl shadow-md self-center"
            />
          )}

          {/* 🔹 ผลลัพธ์สุดท้าย */}
          {finalResult && (
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5 shadow-inner">
              <h4 className="text-xl font-bold text-blue-700 mb-3 flex items-center gap-2">
                <HeartPulse className="text-blue-600" /> ผลวิเคราะห์สุดท้าย
              </h4>
              <p className="text-lg font-semibold text-gray-800 mb-2">
                🔹 {classInfo[finalResult.class]?.label || finalResult.class}
              </p>
              <p className="text-sm text-gray-500 mb-3">
                ความมั่นใจรวม: {(finalResult.confidence * 100).toFixed(2)}%
              </p>
              {diseaseDetails[finalResult.class] && (
                <div className="space-y-3">
                  {diseaseDetails[finalResult.class].sections.map((s, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-gray-700">{s.heading}</p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {s.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <WarningInfo />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
