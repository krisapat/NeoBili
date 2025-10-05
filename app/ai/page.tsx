"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { predictImage } from "@/actions/actions";
import { Eye, Activity, AlertTriangle, Droplets, Stethoscope, ScanFace } from "lucide-react"; // ไอคอนจาก lucide-react

// 🔹 Type ของผลลัพธ์
type Prediction = {
  class: string;
  confidence: number;
};

// 🔹 แผนที่ชื่อโรค + ไอคอน + สี
const classInfo: Record<
  string,
  { label: string; icon: React.ReactElement; color: string }
> = {
  N: { label: "ปกติ (Normal)", icon: <Eye className="text-blue-500" />, color: "bg-blue-500" },
  G: { label: "ต้อหิน (Glaucoma)", icon: <Activity className="text-green-500" />, color: "bg-green-500" },
  C: { label: "ต้อกระจก (Cataract)", icon: <AlertTriangle className="text-yellow-500" />, color: "bg-yellow-500" },
  M: { label: "จุดภาพเสื่อม (Macular Degeneration)", icon: <Droplets className="text-purple-500" />, color: "bg-purple-500" },
  D: { label: "เบาหวานขึ้นตา (Diabetic Retinopathy)", icon: <Stethoscope className="text-red-500" />, color: "bg-red-500" },
  person: { label: "กุคนมึงเอ๋อปะเนี่ย", icon: <ScanFace className="text-red-500" />, color: "bg-red-500" },
};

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
      alert("กรุณาเลือกรูปภาพก่อน");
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
      } else if (data?.class) {
        setPredictions([{ class: data.class, confidence: data.confidence ?? 0 }]);
      } else {
        alert("ไม่พบผลการทำนายจาก API");
        console.warn("Raw data:", data);
      }

    } catch (err) {
      alert("เกิดข้อผิดพลาดระหว่างประมวลผล");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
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
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
