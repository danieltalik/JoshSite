import { describe, expect, it } from 'vitest';
import { createDataAccess } from '../src/config/DataAccessConfig.js';
import { LocalDataSource } from '../src/dao/ConnectionConfiguration.js';

const config = {
  dao: { apiUrl: '', tables: { blog: 'blog', events: 'events' } },
  auth: { adminUsername: 'josh', adminPassword: 'secret', adminName: 'Josh' },
};
const fresh = () => createDataAccess(config, new LocalDataSource({ storage: null }));

describe('BlogDAO', () => {
  it('adds, lists newest first, reads and deletes posts', async () => {
    const { blogDao } = fresh();
    const a = await blogDao.addBlogEntry({ title: 'First', content: 'a' });
    await new Promise((r) => setTimeout(r, 5));
    const b = await blogDao.addBlogEntry({ title: 'Second', content: 'para 1\n\npara 2' });
    expect((await blogDao.allEntries()).map((x) => x.title)).toEqual(['Second', 'First']);
    expect((await blogDao.blogEntry(b.id)).paragraphs).toEqual(['para 1', 'para 2']);
    await blogDao.deleteBlogEntry(a.id);
    expect(await blogDao.blogEntry(a.id)).toBeNull();
  });
});

describe('EventsDAO', () => {
  it('splits upcoming and past events by end date', async () => {
    const { eventsDao } = fresh();
    await eventsDao.addEvent({ name: 'Old', location: '', link: '', multiDay: false, startDate: '2020-01-01T19:00' });
    await eventsDao.addEvent({ name: 'Series', location: '', link: '', multiDay: true, startDate: '2020-01-01T19:00', endDate: '2999-01-01T19:00' });
    expect((await eventsDao.upcomingEvents()).map((e) => e.name)).toEqual(['Series']);
    expect((await eventsDao.pastEvents()).map((e) => e.name)).toEqual(['Old']);
  });
});

describe('UserDAO', () => {
  it('only logs in with the configured credentials', async () => {
    const { userDao } = fresh();
    expect(await userDao.userLogin('josh', 'nope')).toBeNull();
    expect((await userDao.userLogin('josh', 'secret')).loggedIn).toBe(true);
  });
});
