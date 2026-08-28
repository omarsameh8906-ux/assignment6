export const successResponse = async ({ res, status = 200, message = "DONE", data = undefined } = {}) => {
    return res.status(status).json({message,data})
}
