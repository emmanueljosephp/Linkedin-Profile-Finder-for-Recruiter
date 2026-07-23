const API_URL = "https://linkedin-profile-finder-for-recruiter.onrender.com";

export async function searchProfiles(filters) {
    try {
        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (value && value.trim() !== "") {
                params.append(key, value.trim());
            }
        });

        const response = await fetch(
            `${API_URL}/search?${params.toString()}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch profiles");
        }

        const data = await response.json();

        console.log("API Response:", data);
        console.log("Profiles Count:", data.length);

        return data;

    } catch (error) {
        console.error("Search API Error:", error);
        return [];
    }
}