const BASE_URL = "http://localhost:5000";

export const getNews = async () => {
    const res = await fetch(`${BASE_URL}/news`);
    return await res.json();
};
