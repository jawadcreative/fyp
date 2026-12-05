import { account } from "../appwrite/config";
import { generateTrip } from "../appwrite/trip";

export const createTrip = async (formData) => {
  try {
    const { jwt } = await account.createJWT();

    const response = await fetch("/api/generate-trip", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error(`Failed to generate trip: ${response.status}`);
    }

    const { trip, imageUrls } = await response.json();

    return await generateTrip({ trip, imageUrls });
  } catch (error) {
    console.error("Error generating trip:", error);
    throw error;
  }
};
