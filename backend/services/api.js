const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function predictTransaction(data) {
    const response = await fetch(
        `${API_URL}/transactions/predict`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    if (!response.ok) {
        throw new Error("Prediction request failed");
    }

    return await response.json();
}