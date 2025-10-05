"use server";

export async function predictImage(file: File): Promise<any> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const response = await fetch(
      "https://serverless.roboflow.com/infer/workflows/eyeai-q6il8/detect-and-classify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: "xUkgQFJg6pTxvW2hijaV",
          use_cache: true,
          inputs: {
            image: { type: "base64", value: base64 },
          },
        }),
      }
    );

    const result = await response.json();
    const output = result?.outputs?.[0];

    // ✅ ดึง detection ผลลัพธ์
    const detections = output?.detection_predictions?.predictions || [];

    // ✅ กรณีตรวจจับ "person" หรือไม่ใช่ดวงตา
    const hasPerson = detections.some((d: any) => d.class === "person");
    if (hasPerson) {
      return {
        class: "person",
        confidence: detections[0].confidence ?? 0,
        allPredictions: [{ class: "person", confidence: detections[0].confidence ?? 0 }],
      };
    }

    // ✅ ถ้ามีผลการจำแนก (กรณีเป็นดวงตา)
    const clsPreds = output?.classification_predictions?.[0]?.predictions?.predictions || [];
    if (clsPreds.length > 0) {
      const best = clsPreds.reduce((a: any, b: any) =>
        (a.confidence || 0) > (b.confidence || 0) ? a : b
      );
      return {
        class: best.class,
        confidence: best.confidence,
        allPredictions: clsPreds,
      };
    }

    // ❌ ไม่เจออะไรเลย
    return { error: "No eye detected or classification failed", raw: result };
  } catch (err) {
    console.error("❌ Error in predictImage:", err);
    return { error: String(err) };
  }
}
