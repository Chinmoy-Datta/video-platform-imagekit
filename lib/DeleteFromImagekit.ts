import axios from "axios";

const DeleteFromImagekit = async (fileId: string) => {
  try {
    await axios.delete(
      `https://api.imagekit.io/v1/files/${fileId}`,
      {
        auth: {
          username: process.env.IMAGEKIT_PRIVATE_KEY!,
          password: "",
        },
      }
    );

    console.log("Deleted from ImageKit:", fileId);
  } catch (error) {
    console.error("Error deleting from ImageKit:", error);
    throw error;
  }
};

export { DeleteFromImagekit };
