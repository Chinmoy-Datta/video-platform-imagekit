"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

interface Video {
  _id: string;
  title: string;
  videoFileID: string;
  thumbnailFileID: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
}

interface Props {
  videos: Video[];
  onVideoDelete: (_id: string) => void;
}

function VideoCard({ videos, onVideoDelete }: Props) {
  const [deletingID, setDeletingID] = useState<string | null>(null);

  const router = useRouter();

  const handleDeleteRequest = async (id: string) => {
    setDeletingID(id);
    try {
      const response = await axios.delete(`/api/video/${id}`);
      console.log(response)
      onVideoDelete(id);

      console.log("Video Deleted Successfully: ");
      toast.success(response?.data?.message);
    } catch (error) {
      console.error("Error while deleting video: ", error);
      toast.error("Error while deleting video");
    } finally {
      setDeletingID(null);
    }
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <div
          key={video._id}
          onClick={() => router.push(`/dashboard/video/${video._id}`)}
          className="cursor-pointer bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
        >
          {/* Thumbnail */}
          <div className="relative">
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-48 object-cover"
            />

            {/* Play icon overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/60 rounded-full p-3">▶️</div>
            </div>
          </div>

          {/* Video info */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 line-clamp-1">
              {video.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
              {video.description}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteRequest(video._id);
              }}
              disabled={deletingID === video._id}
              className={`
    mt-3
    inline-flex items-center justify-center
    px-3 py-1.5
    rounded-md
    text-sm font-medium
    transition
    ${
      deletingID === video._id
        ? "bg-red-300 text-white cursor-not-allowed"
        : "bg-red-500 text-white hover:bg-red-600"
    }
  `}
            >
              {deletingID === video._id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default VideoCard;
