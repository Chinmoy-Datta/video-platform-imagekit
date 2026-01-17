"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import VideoCard from "../components/VideoCard";
import { useRouter } from "next/navigation";

interface Video {
  _id: string;
  title: string;
  videoFileID: string;
  thumbnailFileID: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
}

function Page() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [fetching, setFetching] = useState(false);
  const router = useRouter();

  const handleVideoDelete = (_id: string) => {
    setVideos(videos.filter((video) => video._id !== _id));
  };

  const fetchVideos = async () => {
    setFetching(true);

    try {
      const response = await axios.get("/api/video");

      console.log(response);

      setVideos(response.data);

      console.log("Videos are fetched successfully");
      toast.success("Videos are fetched successfully");
    } catch (error: any) {
      console.error("Error while fetching the videos: ", error);
      toast.error(error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  if (fetching) {
    return <p>Loading Videos...</p>;
  }

  return (
    <div>
      {videos.length > 0 ? (
        <VideoCard videos={videos} onVideoDelete={handleVideoDelete} />
      ) : (
        <p>No Videos Found</p>
      )}

      <button
        onClick={() => router.push("/dashboard/upload")}
        className="
    mt-6
    inline-flex items-center gap-2
    px-5 py-2.5
    rounded-lg
    bg-blue-600
    text-white text-sm font-medium
    shadow-sm
    hover:bg-blue-700
    active:scale-[0.98]
    transition
  "
      >
        ➕ Post a Video
      </button>
    </div>
  );
}

export default Page;
