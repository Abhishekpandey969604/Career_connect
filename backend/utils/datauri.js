const getDataUri = (file) => {
    if (!file?.buffer || !Buffer.isBuffer(file.buffer)) {
        throw new Error("A valid uploaded file is required.");
    }

    const mimeType = file.mimetype || "application/octet-stream";
    return `data:${mimeType};base64,${file.buffer.toString("base64")}`;
};

export default getDataUri;