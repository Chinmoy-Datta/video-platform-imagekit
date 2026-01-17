import mongoose, {Schema, model, models} from "mongoose";

export const VIDEO_DIMENSION = {
    width: 1080,
    height: 1920
} as const;

export interface IVideo {
    id?: mongoose.Types.ObjectId;
    title: string;
    description: string;
    videoUrl: string;
    videoFileID: string;
    thumbnailUrl: string;
    thumbnailFileID: string;
    controls?: boolean;
    transformation?: {
        height: number;
        width: number;
        quality?: number
    }

}

const videoSchema = new Schema<IVideo>({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    videoUrl: {
        type: String,
        required: true
    },
    videoFileID: {
        type: String,
        required: true
    },
    thumbnailUrl: {
        type: String,
        required: true
    },
    thumbnailFileID: {
        type: String,
        required: true
    },
    controls: {
        type: Boolean,
        default: true
    },
    transformation: {
        height: {
            type: Number,
            default: VIDEO_DIMENSION.height
        },
        width: {
            type: Number,
            default:VIDEO_DIMENSION.width
        }
    }

    
})

const VideoModel = (models?.Video) || (model<IVideo>("Video", videoSchema))

export default VideoModel

