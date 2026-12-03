import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import dataAccess from '../config/DataAccessConfig.js';

/** Controller for admin actions (mirrors website.Controller.AdminController). */
const { blogDao, eventsDao } = dataAccess;

export function useAdminActions() {
  const navigate = useNavigate();

  /** POST /submitBlogPost -> redirect:/blog */
  const submitBlogPost = useCallback(
    async (blog) => {
      await blogDao.addBlogEntry(blog);
      navigate('/blog');
    },
    [navigate],
  );

  /** POST /submitEvent -> redirect:/events */
  const submitEvent = useCallback(
    async (event) => {
      await eventsDao.addEvent(event);
      navigate('/events');
    },
    [navigate],
  );

  /** /deleteBlog/:id -> stays on page; caller reloads its list */
  const deleteBlog = useCallback((id) => blogDao.deleteBlogEntry(id), []);

  /** /deleteEvent/:id */
  const deleteEvent = useCallback((id) => eventsDao.deleteEvent(id), []);

  return { submitBlogPost, submitEvent, deleteBlog, deleteEvent };
}
