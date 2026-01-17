import { Connection } from "mongoose";

declare global{ //Global is already available in the node ecosystem.So we don't need to export it.We just need to add a new things in the existing variable
    var mongoose: {
        conn: Connection | null
        promise: Promise<Connection> | null
    }
}

export {}