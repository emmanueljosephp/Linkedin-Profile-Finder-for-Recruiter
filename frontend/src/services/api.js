const API_URL = "https://linkedin-profile-finder-udjs.onrender.com";

export async function searchProfiles(filters) {
  try {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value && value.trim() !== "") {
        params.append(key, value);
      }
    });

    const response = await fetch(
      `${API_URL}/search?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch profiles");
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}