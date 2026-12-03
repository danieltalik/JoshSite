import dataAccess from '../config/DataAccessConfig.js';
import useAsync from './useAsync.js';

/**
 * Controller for public pages (mirrors website.Controller.HomeController).
 * Each hook is a request mapping: it calls the DAO and hands the model to the view.
 */
const { blogDao, eventsDao } = dataAccess;

/** GET /blog */
export function useBlogList() {
  return useAsync(() => blogDao.allEntries(), []);
}

/** GET /blogPost/:id */
export function useBlogPost(id) {
  return useAsync(() => blogDao.blogEntry(id), [id]);
}

/** GET /events (past = false) and GET /pastEvents (past = true) */
export function useEvents(past = false) {
  return useAsync(() => (past ? eventsDao.pastEvents() : eventsDao.upcomingEvents()), [past]);
}
