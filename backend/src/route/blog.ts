import { Hono } from 'hono'
import { env } from "hono/adapter";
import { authMiddleware, prismaMiddleware } from '../middlewares/authMiddleware';
import { sign, verify } from "hono/jwt";


const blog = new Hono<{
  Bindings: {
    DATABASE_URL: string,
    JWT_SECRET: string
  }, 
  Variables : {
    id : string , 

  }
}>();

blog.get('/bulk', authMiddleware, async (c) => {
    //@ts-ignore
    const prisma = c.get("prisma") ; 
    //@ts-ignore
    const res = await prisma.post.findMany() ; 
    //console.log(res) ; 

    return c.json({
        "msg" :res
    } , 200) ; 

})
blog.get('/:id', authMiddleware, async (c) => {
    const id =  c.req.param("id") ; 
    //@ts-ignore
    const res = await c.get("prisma").post.findFirst({
        where :{
            id : id 
        }
    }); 

    return c.json({
        "blog" :res 
    }  , 200) ;  

})

blog.post('/', authMiddleware, async (c) => {
  const id = c.get("id");
  const {title , content} = await c.req.json() ; 
  //@ts-ignore
  const prisma = c.get("prisma") ; 
  //@ts-ignore
  const res = await prisma.post.create({
    data :{
        title  : title , 
        content : content ,
        authorId : id 
    }
  }); 
  return c.json({ msg: "Post Created Successfully" , id : res.id  }, 200);
})


blog.put('/', authMiddleware, async (c) => {
    const {title , content , postId }  : {title : string , content : string , postId : string}= await c.req.json() ; 
    //@ts-ignore
    const prisma = c.get("prisma") ; 
    //@ts-ignore
    const res = await prisma.post.update({
        where :{
            id : postId
        }, 
        data : {
            title : title , 
            content : content
        }
    }); 

    return c.json({
        msg : "post update successfully" , id : res.id 
    }, 200) ;  
})





export {blog} ; 