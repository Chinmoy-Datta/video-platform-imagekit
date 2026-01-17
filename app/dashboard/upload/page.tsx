"use client";
import React, { useState } from "react";
import FileUpload from "@/app/components/FileUpload";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
export interface UploadResponseType {
  fileId: string;
  name: string;
  url: string;
  thumbnailUrl?: string;
  filePath: string;
  height?: number;
  width?: number;
  size: number;
  fileType: "image" | "video";
  mime?: string;
  createdAt?: string;
}

function Page() {
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [title, setTitle] = useState("");
  const [videoFileID, setVideoFileID] = useState("")
  const [thumbnailFileID, setThumbnailFileID] = useState("")
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVideoSuccess = (res: UploadResponseType) => {
    setVideoUrl(res.url);
    setVideoFileID(res.fileId)
  };

  const handleThumbnailSuccess = (res: UploadResponseType) => {
    setThumbnailUrl(res.thumbnailUrl || res.url);
    setThumbnailFileID(res.fileId)
  };

  const handleProgress = (progress: number) => {
    setProgress(progress);
  };

  const handleSubmit = async () => {
    if(!title || !description || !videoUrl || !thumbnailUrl || !videoFileID || !thumbnailFileID){
       toast.error("All fields are required")
       return
    }
    setLoading(true);
    try {
      const response = await axios.post("/api/video", {
        title,
        description,
        videoUrl,
        thumbnailUrl,
        videoFileID,
        thumbnailFileID
      });

      console.log(response.data);
      toast.success("Successfully saved video into database");

      router.push("/dashboard");
    } catch (error) {
      console.error("Error while saving meta data: ", error);
      toast.error("Failed to save video")
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="max-w-3xl mx-auto mt-10 bg-white rounded-xl shadow-md p-8">
    {/* Page title */}
    <h1 className="text-2xl font-semibold text-gray-900 mb-6">
      Upload a New Video
    </h1>

    {/* Title */}
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Video Title
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter video title"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Description */}
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Description
      </label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Describe your video"
        rows={4}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Upload sections */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* Video upload */}
      <div className="border border-dashed border-gray-300 rounded-lg p-4">
        <p className="text-sm font-medium text-gray-700 mb-2">
          Upload Video File
        </p>
        <FileUpload
          fileType="video"
          onSuccess={handleVideoSuccess}
          onProgress={setProgress}
        />
        {videoUrl && videoFileID &&(
          <p className="text-xs text-green-600 mt-2">
            Video uploaded successfully
          </p>
        )}
      </div>

      {/* Thumbnail upload */}
      <div className="border border-dashed border-gray-300 rounded-lg p-4">
        <p className="text-sm font-medium text-gray-700 mb-2">
          Upload Thumbnail
        </p>
        <FileUpload
          fileType="image"
          onSuccess={handleThumbnailSuccess}
          onProgress={setProgress}
        />
        {thumbnailUrl && thumbnailFileID &&(
          <p className="text-xs text-green-600 mt-2">
            Thumbnail uploaded successfully
          </p>
        )}
      </div>
    </div>

    {/* Submit button */}
    <div className="flex justify-end">
      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`px-6 py-2 rounded-lg font-medium text-white transition
          ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {loading ? "Saving..." : "Publish Video"}
      </button>
    </div>
  </div>
  );
}

export default Page;
