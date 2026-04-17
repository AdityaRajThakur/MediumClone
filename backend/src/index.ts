import { Hono } from 'hono';
import { env } from "hono/adapter";
import { authMiddleware, prismaMiddleware } from './middlewares/authMiddleware';
import { sign, verify } from "hono/jwt";
import { user } from './route/user';
import { blog } from './route/blog';

const app = new Hono<{
  Bindings: {
    DATABASE_URL: string,
    JWT_SECRET: string
  }
}>();


//* asterik means it is applied to all the route
app.use("*", prismaMiddleware);
// user route 
app.route("api/v1/user" , user) ; 
// blog route 
app.route("/api/v1/blog" , blog) ; 


app.get('/', (c) => {
  return c.text('Hello Hono!')
})

export default app
