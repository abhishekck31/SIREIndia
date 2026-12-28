const MAX_SIDE = 2000;

/** Makes a phone screenshot small before it is sent, so uploads are quick on mobile data. */
export async function shrinkImage(file: File): Promise<Blob> {
    try {
        const picture = await createImageBitmap(file);
        const scale = Math.min(1, MAX_SIDE / Math.max(picture.width, picture.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(picture.width * scale);
        canvas.height = Math.round(picture.height * scale);
        const context = canvas.getContext("2d");
        if (!context) return file;
        context.fillStyle = "#fff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(picture, 0, 0, canvas.width, canvas.height);
        const small = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.85));
        return small && small.size < file.size ? small : file;
    } catch {
        return file; // The server checks it and says what is wrong.
    }
}
