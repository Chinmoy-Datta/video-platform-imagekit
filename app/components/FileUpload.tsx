"use client";
import React, { useState } from "react";
import { upload } from "@imagekit/next";

interface fileuploadProps {
  onSuccess: (res: any) => void;
  onProgress?: (progress: number) => void;
  fileType?: "image" | "video";
}

function FileUpload({ onSuccess, onProgress, fileType }: fileuploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  //optional validation

  const validateFile = (file: File) => {
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("Please upload a valid video file");
      }
    }

    if (file.size > 100 * 1024 * 1024) {
      setError("File size must be less than 100 MB");
    }

    return true;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !validateFile(file)) {
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const res = await fetch("/api/imagekit-auth");

      const auth = await res.json();

      console.log(auth);

      const uploadResponse = await upload({
        file,
        fileName: file.name,

        token: auth.token,
        expire: auth.expire,
        signature: auth.signature,

        publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,

        onProgress: (event) => {
          if (event.lengthComputable && onProgress) {
            const parcent = (event.loaded / event.total) * 100;
            onProgress(Math.round(parcent));
          }
        },
      });

      console.log(uploadResponse)

      onSuccess(uploadResponse);
    } catch (error) {
      console.error("Upload fails: ", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept={fileType === "video" ? "video/*" : "image/*"}
        onChange={handleFileChange}
      />
      {uploading && <span>Loading...</span>}
    </div>
  );
}

export default FileUpload;
