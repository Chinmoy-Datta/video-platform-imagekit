import UserModel from "@/models/User";
import { connectToDatabase } from "@/lib/db";

export async function POST(request:Request) {
    await connectToDatabase()

   try {

    const {email, password} = await request.json()

    if(!email || !password) {
        return Response.json({
            message: "Email and Password are required",
            success: false
        }, {status: 400})
    }

    const existingUser = await UserModel.findOne({email})

    if(existingUser){
        return Response.json({
            message: "Email already exist",
            success: false
        }, {status: 400}) 
    }

    const newUser = new UserModel({
        email: email,
        password: password

    })

    await newUser.save()

    return Response.json({
            message: "User created successfully",
            success: true
        }, {status: 201}) 
    
   } 
   
   catch (error) {
      console.error("Error during signup:", error)
      return Response.json({
        message: "Internal Server Error",
        success: false
      }, {status: 500})
   }    
    
}