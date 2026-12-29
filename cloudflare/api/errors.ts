/** A problem to show to the person, in plain words. */
export class ApiError extends Error {
    constructor(message: string, public status = 400, public field?: string) {
        super(message);
    }
}

export const alreadyChanged = () => new ApiError("Someone has already updated this. Please reload the page.", 409);
export const notFound = () => new ApiError("Not found.", 404);
