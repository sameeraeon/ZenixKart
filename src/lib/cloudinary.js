const IMGBB_KEY = import.meta.env.VITE_IMGBB_API_KEY || "7bbf91fbc4b639111110995b061ac77b";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.readAsDataURL(file);
  });
}

export async function uploadImageAsset(file) {
  if (!IMGBB_KEY) {
    throw new Error("Missing IMGBB API key.");
  }

  const image = await fileToBase64(file);
  const body = new URLSearchParams();
  body.set("image", image);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
    method: "POST",
    body,
  });

  if (!response.ok) {
    throw new Error("Image upload failed.");
  }

  const data = await response.json();
  return data?.data?.url || data?.data?.display_url;
}

export const uploadImageToCloudinary = uploadImageAsset;
