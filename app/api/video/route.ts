import { connectToDatabase } from "@/lib/db";
import VideoModel, { IVideo } from "@/models/Video";
import { authOptions } from "../auth/[...nextauth]/options";
import { getServerSession } from "next-auth";

export async function GET() {
  await connectToDatabase();

  try {
    const videos = await VideoModel.find({}).sort({ createdAt: -1 }).lean();

    if (!videos || videos.length == 0) {
      return Response.json([], { status: 200 });
    }

    return Response.json(videos);
  } catch (error) {
    console.error("Error: ", error);
    return Response.json(
      {
        message: "Failed to fetch videos",
        success: false,
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  await connectToDatabase();

  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return Response.json(
        {
          message: "Unauthorized",
          success: false,
        },
        { status: 401 }
      );
    }

    const body:IVideo = await request.json()

    console.log(body)

    const {
      title,
      description,
      videoUrl,
      thumbnailUrl,
      videoFileID,
      thumbnailFileID,
      controls,
      transformation,
    }= body;

    if (!title || !description || !videoUrl || !thumbnailUrl || !videoFileID || !thumbnailFileID) {
      return Response.json(
        {
          message: "Missing Required Fields",
          success: false,
        },
        { status: 400 }
      );
    }

    const newVideo = await VideoModel.create({
      title: title,
      description: description,
      videoUrl: videoUrl,
      thumbnailUrl: thumbnailUrl,
      videoFileID: videoFileID,
      thumbnailFileID: thumbnailFileID,
      controls: controls ?? true,
      transformation: {
        height: transformation?.height ?? 1920,
        width: transformation?.width ?? 1080,
        quality: transformation?.quality ?? 100,
      },
    });

    return Response.json(newVideo);
  } catch (error) {
    console.error("Error: ", error);
    return Response.json(
      {
        message: "Failed to create video",
        success: false,
      },
      { status: 500 }
    );
  }
}
