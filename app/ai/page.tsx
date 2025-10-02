"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { predictImage } from "@/actions/actions";

export default function AiPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string>("");

  const [selectedFileJaundice, setSelectedFileJaundice] = useState<File | null>(null);
  const [previewJaundice, setPreviewJaundice] = useState<string | null>(null);
  const [resultJaundice, setResultJaundice] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "gallbladder" | "jaundice") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === "gallbladder") {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setSelectedFileJaundice(file);
      setPreviewJaundice(URL.createObjectURL(file));
    }
  };

  const handlePredict = async (type: "gallbladder" | "jaundice") => {
    const file = type === "gallbladder" ? selectedFile : selectedFileJaundice;
    if (!file) {
      alert("Please select an image first.");
      return;
    }

    try {
      const data = await predictImage(file, type);

      if (data.class !== undefined) {
        const confidence = data.confidence ?? 0;
        const msg = `Prediction: ${data.class} (confidence: ${(confidence * 100).toFixed(2)}%)`;

        if (type === "gallbladder") setResult(msg);
        else setResultJaundice(msg);
      } else {
        if (type === "gallbladder") setResult("Error: " + JSON.stringify(data));
        else setResultJaundice("Error: " + JSON.stringify(data));
      }
    } catch(err) {
      if (type === "gallbladder") setResult("Request failed!");
       else setResultJaundice("Request failed: " + String(err));
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 p-8">
      {/* Gallbladder */}
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Gallbladder Cancer Prediction</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "gallbladder")} />
          <Button onClick={() => handlePredict("gallbladder")} className="w-full">
            Predict
          </Button>
          {preview && <img src={preview} alt="preview" className="mt-4 max-w-xs border rounded-md shadow" />}
          {result && <div className="mt-4 text-center text-lg font-semibold">{result}</div>}
        </CardContent>
      </Card>

      {/* Jaundice */}
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Jaundice (ตาเหลือง) Prediction</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "jaundice")} />
          <Button onClick={() => handlePredict("jaundice")} className="w-full">
            Predict
          </Button>
          {previewJaundice && <img src={previewJaundice} alt="preview-jaundice" className="mt-4 max-w-xs border rounded-md shadow" />}
          {resultJaundice && <div className="mt-4 text-center text-lg font-semibold">{resultJaundice}</div>}
        </CardContent>
      </Card>
    </div>
  );
}
