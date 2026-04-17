import type { MiddlewareHandler } from "hono";
import { PrismaClient } from "@prisma/client/edge";
import { withAccelerate } from "@prisma/extension-accelerate";
import { verify } from "hono/jwt";


export const authMiddleware: MiddlewareHandler = async (_, next) => {
    const { Authorization }: { Authorization: String } = await _.req.json();
    const token = Authorization.split(" ")[1];
    try{
        const decoded = await verify(token, _.env.JWT_SECRET, "HS256");
        _.set("id" , decoded.id ) ;     
        await next();
    }catch(e){
        return _.json({"msg" :"token expired"} , 401) ; 
    }
}

export const prismaMiddleware :MiddlewareHandler = async (_ , next)=>{
  const prisma = new PrismaClient({
    accelerateUrl: _.env.DATABASE_URL,
  }).$extends(withAccelerate());
  _.set("prisma"  , prisma) ; 
  
  await next() ; 
}