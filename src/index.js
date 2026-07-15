import { Elysia, t } from 'elysia';
import { db } from './db/index.js';
import { users } from './db/schema.js';

const app = new Elysia()
  .get('/', () => ({
    message: 'Welcome to Bun + Elysia + Drizzle MySQL Boilerplate!',
    status: 'healthy'
  }))
  .get('/users', async ({ set }) => {
    try {
      const allUsers = await db.select().from(users);
      return allUsers;
    } catch (error) {
      set.status = 500;
      return { error: error.message };
    }
  })
  .post('/users', async ({ body, set }) => {
    try {
      const { name, email } = body;
      if (!name || !email) {
        set.status = 400;
        return { error: 'Name and email are required fields.' };
      }
      const result = await db.insert(users).values({ name, email });
      return {
        message: 'User created successfully',
        insertId: result[0].insertId
      };
    } catch (error) {
      set.status = 500;
      return { error: error.message };
    }
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String()
    })
  })
  .listen(process.env.PORT || 3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
