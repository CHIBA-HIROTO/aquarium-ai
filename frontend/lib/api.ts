const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const analyzeAquarium = async () => {
    const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to analyze");
    }

    return response.json();
};

export const createCheckoutSession = async (userId: string, priceId: string) => {
    const response = await fetch(`${API_URL}/create-checkout-session`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_id: userId, price_id: priceId }),
    });

    if (!response.ok) {
        throw new Error("Failed to create checkout session");
    }

    return response.json();
};

export const checkCompatibility = async (fishList: string[]) => {
    const response = await fetch(`${API_URL}/compatibility`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ fish_list: fishList }),
    });

    if (!response.ok) {
        throw new Error("Failed to check compatibility");
    }

    return response.json();
};
