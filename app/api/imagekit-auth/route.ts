import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  try {
    const authParams = getUploadAuthParams({
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!, // Never expose this on client side

      publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
    });

    return Response.json(authParams);

  } catch (error) {
    console.error("Imagekit Auth Error: ", error);
    return Response.json(
      {
        message: "Authentication for Imagekit failed",
        success: false,
      },
      { status: 500 }
    );
  }
}
