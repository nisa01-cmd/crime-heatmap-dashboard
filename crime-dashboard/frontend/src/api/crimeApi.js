const BASE_URL = "http://localhost:5000";

export const getCrimes = async (filters) => {
    const { type, zone, start, end } = filters;
    let url = `${BASE_URL}/data?type=${type || ""}&zone=${zone || ""}&start=${start || ""}&end=${end || ""}`;
    const res = await fetch(url);
    return await res.json();
};

export const getCrimeTypes = async () => {
    const res = await fetch(`${BASE_URL}/crime-types`);
    return await res.json();
};

export const getZones = async () => {
    const res = await fetch(`${BASE_URL}/zones`);
    return await res.json();
};

export const getZoneStats = async (zone) => {
    const res = await fetch(`${BASE_URL}/zone-stats/${zone}`);
    return await res.json();
};
