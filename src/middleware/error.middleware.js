       export const globalErrorHandling = (error,req,res,next)=>{
        if(error.name?.toLowerCase()?.includes("sequelize")){
            error.cause ??= {status:400}
        }
        return res.status(error.cause?.status?? 500).json({
            message:error.message || "something went wrong",
            error,
            stack:error.stack
        })
       }