"use client";
import { useParams } from "next/navigation";
import { useState, useEffect} from "react";
import axios from "axios";

function Page() {
  const { id } = useParams();
  const [video, setVideo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`/api/video/${id}`)
      .then((res) => setVideo(res.data))
      .catch(() => setVideo(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!video) return <p>Video not found</p>;

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <video src={video.videoUrl} controls className="w-full rounded-lg" />

      <h1 className="text-2xl font-semibold mt-4">{video.title}</h1>
      <p className="text-gray-600 mt-2">{video.description}</p>
    </div>
  );
}
export default Page;
