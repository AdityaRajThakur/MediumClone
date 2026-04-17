import { Hono } from "hono";
import { env } from "hono/adapter";
import { sign, verify , decode } from "hono/jwt";



const user = new Hono<{
  Bindings: {
    DATABASE_URL: string,
    JWT_SECRET: string
  } , 
  Variables : {
    id : string 
  }
}>();




user.post('/signup', async (c) => {
  //@ts-ignore 
  const prisma = c.get("prisma");
  const { email, name, password } = await c.req.json();
  //@ts-ignore
  const userExists = await prisma.user.findFirst({
    where: {
      email: email
    }
  });

  if (userExists) return c.json({ msg: "User alread Exists with this email" }, 200);
  //@ts-ignore
  const user = await prisma.user.create({
    data: {
      email: email,
      name: name,
      password: password
    }
  });


  const token = await sign({ id: user.id }, c.env.JWT_SECRET);


  return c.json({
    msg: "User Created successfully",
    token: token
  }, 200);


})

user.post('/signin', async (c) => {
  //@ts-ignore
  const prisma = c.get("prisma");
  const { email, name, password } = await c.req.json();
  //@ts-ignore
  const userExists = await prisma.user.findFirst({
    where: {
      email: email
    }
  });
  if (!userExists) {
    return c.json({ msg: "User does not exists " }, 200);
  }

  const token = await sign({ id: userExists.id }, c.env.JWT_SECRET);
  return c.json({
    token: token
  })
})

export {user} ; 