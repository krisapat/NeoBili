export const readFileAsBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};


export const predictImage = async (file: File, type: "gallbladder" | "jaundice") => {
  const formData = new FormData();
  formData.append("file", file);

  const endpoint =
    type === "gallbladder"
      ? "https://g10tuesa.consolutechcloud.com/backend/predict"
      : "https://g10tuesa.consolutechcloud.com/backend/predict_jaundice";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    const data: { class?: string; confidence?: number; error?: string } = await res.json();
    return data;
  } catch (err) {
    console.error("Error in predictImage:", err);
    throw err;
  }
};
