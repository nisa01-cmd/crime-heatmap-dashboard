// Convert crime type to heatmap intensity
export const getHeatmapIntensity = (crimeType) => {
    switch(crimeType) {
        case "Robbery": return 3;
        case "Assault": return 2;
        case "Burglary": return 1;
        case "Drug Possession": return 1.5;
        case "Fraud": return 1;
        default: return 1;
    }
};

// Convert crime type to color for markers
export const getCrimeColor = (crimeType) => {
    switch(crimeType) {
        case "Robbery": return "red";
        case "Assault": return "orange";
        case "Burglary": return "yellow";
        case "Drug Possession": return "blue";
        case "Fraud": return "purple";
        default: return "green";
    }
};
