import VideoModel from "@/models/Video";
import { connectToDatabase } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { DeleteFromImagekit } from "@/lib/DeleteFromImagekit";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectToDatabase();
  try {
    const { id } = await context.params;

    console.log("VIDEO ID: ", id);

    const video = await VideoModel.findById(
      new mongoose.Types.ObjectId(id)
    ).lean();

    if (!video) {
      return NextResponse.json(
        {
          message: "Video not found",
          success: false,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(video, { status: 200 });
  } catch (error) {
    console.error("Error while fetching the video: ", error);
    return NextResponse.json(
      {
        message: "Failed to fetch the video",
        success: false,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

    const {id} = await context.params

    console.log("VIDEO id: ", id)

    const video = await VideoModel.findById(id) 

    if(!video){
      throw new Error("Video not found")
    }
    console.log("VIDEOFILEID: ", video.videoFileID)
    console.log("THUMBNAILFILEID: ", video.thumbnailFileID)

    //Delete videoFile from imagekit
    await DeleteFromImagekit(video.videoFileID)

    //Delete thumbnail from imagekit

    await DeleteFromImagekit(video.thumbnailFileID)


    //Delete DB Record

    await video.deleteOne()

    return NextResponse.json(
      {
        message: "Video deleted successfully",
        success: true,
      },
      { status: 200 }
    );
    


  } 
  catch (error) {
    console.error("Error while deleting the video: ", error);
    return NextResponse.json(
      {
        message: "Failed to delete the video",
        success: false,
      },
      { status: 500 }
    );

  }
}
