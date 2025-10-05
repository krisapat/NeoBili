"use server";

export const predictImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  // ✅ เปลี่ยน URL ให้ตรงกับ Flask ที่คุณรันจริง
  const endpoint = "https://g10tuesa.consolutechcloud.com/backend/predict";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("API Error: " + res.status);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error in predictImage:", err);
    throw err;
  }
};


