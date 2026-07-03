"use client";

import { useState } from "react";

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

interface UseCloudinaryUploadResult {
  url: string;
  setUrl: (url: string) => void;
  uploading: boolean;
  uploadError: string | null;
  handleUpload: (event: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
}

export function useCloudinaryUpload(
  initialUrl = ""
): UseCloudinaryUploadResult {
  const [url, setUrl] = useState<string>(initialUrl);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      setUploadError(
        "Cloudinary is not configured. Set NEXT_PUBLIC_CLOUDINARY_* env vars."
      );
      return;
    }

    setUploading(true);
    setUploadError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("upload_preset", UPLOAD_PRESET);
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        { method: "POST", body }
      );
      if (!response.ok) {
        throw new Error("Upload failed.");
      }
      const json = (await response.json()) as { secure_url: string };
      setUrl(json.secure_url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return {
    url,
    setUrl,
    uploading,
    uploadError,
    handleUpload,
  };
}
