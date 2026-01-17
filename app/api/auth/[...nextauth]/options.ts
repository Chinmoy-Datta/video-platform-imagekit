import { NextAuthOptions } from "next-auth";

import bcrypt from "bcryptjs";

import UserModel from "@/models/User";

import CredentialsProvider from "next-auth/providers/credentials";

import { connectToDatabase } from "@/lib/db";


export const authOptions:NextAuthOptions = {
   providers: [
     CredentialsProvider({
        name: "Credentials",
        credentials: {
            email: {label: "email", type: "email"},
            password: {label: "password", type: "password"}
        },
        async authorize(credentials: any): Promise<any>{
              await connectToDatabase()

              try {
                if(!credentials?.email || !credentials?.password){
                    throw new Error("Missing Required Credentials")
                }

                const user = await UserModel.findOne({
                    email: credentials.email
                })

                if(!user){
                    throw new Error("User not found")
                }

                const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password)

                if(!isPasswordCorrect){
                    throw new Error("Invalid credentials")
                }

               return({
                 id: user._id,
                 email: user.email

               })


              } 
              
              catch (error) {
                console.error("Auth error : ", error)
                throw error
              }
        }
     })
   ],
    
   callbacks: {
     async jwt({token, user}){
           if(user){
             token.id = user.id?.toString()
             token.email = user.email
           }
           return token
     },

     async session({session, token}){
      if(token){
         session.user.id = token.id
         session.user.email = token.email
      }
      return session
     }
   },

   pages: {
      signIn: "/login",
      error: "/login"
   },

   session: {
     strategy: "jwt",
     maxAge: 30 * 24 * 60 * 60
   },

   secret: process.env.NEXTAUTH_SECRET


   
}