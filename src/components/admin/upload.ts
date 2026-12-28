type Kind = "video" | "image";

/** Uploads a file straight from the browser to Cloudinary and returns its URL. */
export async function uploadToCloudinary(
  file: File,
  kind: Kind,
  onProgress: (percent: number) => void,
  signal: AbortSignal
): Promise<string> {
  const response = await fetch("/api/admin/upload-signature", {
    method: "POST",
    signal,
  });
  const auth = await response.json().catch(() => null);
  if (!response.ok || !auth) {
    throw new Error(auth?.message ?? "Could not start the upload");
  }

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", auth.apiKey);
  body.append("timestamp", String(auth.timestamp));
  body.append("folder", auth.folder);
  body.append("signature", auth.signature);

  // fetch cannot report upload progress, so this uses XMLHttpRequest.
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${auth.cloudName}/${kind}/upload`
    );
    xhr.responseType = "json";
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status === 200 && xhr.response?.secure_url) {
        resolve(xhr.response.secure_url);
      } else {
        reject(new Error(xhr.response?.error?.message ?? "Upload failed"));
      }
    };
    xhr.onerror = () =>
      reject(new Error("Upload failed. Check your connection and file size."));
    xhr.onabort = () => reject(new Error("Upload cancelled"));
    signal.addEventListener("abort", () => xhr.abort());
    xhr.send(body);
  });
}
