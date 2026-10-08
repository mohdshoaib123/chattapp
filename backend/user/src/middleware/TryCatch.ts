import type{asyncHandler} from "../shared/types/index.js"
import type { Request, Response, NextFunction } from "express";

export const tryCatch=(fn:asyncHandler)=>{
  return async(req:Request,res:Response,next:NextFunction):Promise<void>=>{
    try{
      await fn(req,res,next)
    }
    catch(error){
      next(error)
    }
  }

}