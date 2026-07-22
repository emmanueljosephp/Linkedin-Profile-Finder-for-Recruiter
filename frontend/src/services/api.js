const API_URL = "http://127.0.0.1:8000";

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

        return await response.json();
    } catch (error) {
        console.error("Search API Error:", error);
        return [];
    }
}