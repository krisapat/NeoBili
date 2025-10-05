"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { predictImage } from "@/actions/actions";
import { Eye, HeartPulse } from "lucide-react";
import { toast } from "sonner";
import { classInfo, diseaseDetails } from "@/utils/data";
import WarningInfo from "@/components/้home/WarningInfo";
import { Prediction } from "@/utils/type";
import SymptomCheck from "@/components/ai/SymptomCheck";

export default function AiPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setPredictions([]);
  };

  const handlePredict = async () => {
    if (!selectedFile) {
      toast.warning("กรุณาเลือกรูปภาพก่อน");
      return;
    }
    setLoading(true);
    try {
      const data = await predictImage(selectedFile);

      if (data?.allPredictions?.length) {
        const sorted = data.allPredictions.sort(
          (a: Prediction, b: Prediction) => b.confidence - a.confidence
        );
        setPredictions(sorted);
        toast.success("ประมวลผลสำเร็จ 🎉");
      } else if (data?.class) {
        setPredictions([{ class: data.class, confidence: data.confidence ?? 0 }]);
        toast.success("ประมวลผลสำเร็จ 🎉");
      } else {
        toast.error("ไม่พบผลการทำนายจาก API");
        console.warn("Raw data:", data);
      }
    } catch (err) {
      toast.error("เกิดข้อผิดพลาดระหว่างประมวลผล");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const diseaseCandidate = predictions?.find(
    p => p.class === "D" || p.class === "M"
  )?.class as "D" | "M" | undefined;

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-blue-50 to-white py-10 px-4">
      <Card className="w-full max-w-4xl shadow-xl border border-blue-100 rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-blue-700">
            👁️ Eye Disease AI Classification
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-6">
          {/* Input Upload */}
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="cursor-pointer border-2 border-blue-200 rounded-lg"
          />

          {/* Button */}
          <Button
            onClick={handlePredict}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg py-2 rounded-lg transition"
            disabled={loading}
          >
            {loading ? "กำลังประมวลผล..." : "Predict"}
          </Button>

          {/* Preview Image */}
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-4 max-w-xs border-4 border-blue-100 rounded-xl shadow-md"
            />
          )}

          {/* Predictions */}
          {predictions.length > 0 && (
            <div className="w-full mt-6">
              <h3 className="text-lg font-semibold text-center text-gray-700 mb-4">
                ผลการจำแนกโรคดวงตา
              </h3>

              {predictions.map((p, i) => {
                const info = classInfo[p.class] || {
                  label: p.class,
                  icon: <Eye />,
                  color: "bg-gray-400",
                };
                return (
                  <div
                    key={p.class}
                    className="mb-4 bg-white border border-gray-100 rounded-xl shadow-sm p-3"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        {info.icon}
                        <span>{info.label}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-600">
                        {(p.confidence * 100).toFixed(2)}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.confidence * 100}%` }}
                        transition={{
                          duration: 0.8,
                          ease: "easeOut",
                          delay: i * 0.1,
                        }}
                        className={`${info.color} h-3 rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}

              {/* 🔹 ข้อมูลเพิ่มเติมตามโรค */}
              {diseaseDetails[predictions[0].class] && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-5 shadow-inner"
                >
                  <h4 className="text-xl font-bold text-blue-700 mb-3 flex items-center gap-2">
                    <HeartPulse className="text-blue-600" />{" "}
                    {diseaseDetails[predictions[0].class].title}
                  </h4>
                  <div className="space-y-3">
                    {diseaseDetails[predictions[0].class].sections.map((s, idx) => (
                      <div key={idx}>
                        <p className="font-semibold text-gray-700">{s.heading}</p>
                        <p className="text-sm text-gray-600 leading-relaxed">{s.content}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* 🔹 เช็คอาการเบื้องต้น */}
              <SymptomCheck
                initialDisease={diseaseCandidate}                  // ถ้า AI เดาเป็น D/M จะเปิดชุดนั้นให้ก่อน
                onSuggest={(suggest) => {
                  // ถ้าผู้ใช้เช็คอาการ >= 2 ข้อ เรา “แนะให้ override” ผลลัพธ์ได้
                  // ตัวอย่าง: setFinalLabel(suggest ?? predictions?.[0]?.class ?? "N");
                  console.log("User symptom suggests:", suggest);
                }}
              />

              {/* 🔹 คำเตือน */}
              <WarningInfo />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
