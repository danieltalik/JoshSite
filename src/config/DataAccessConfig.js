import application from './application.js';
import seedData from './seedData.js';
import { HttpDataSource, LocalDataSource } from '../dao/ConnectionConfiguration.js';
import BlogDAO from '../dao/BlogDAO.js';
import EventsDAO from '../dao/EventsDAO.js';
import UserDAO from '../dao/UserDAO.js';

/**
 * Bean wiring (mirrors website.DAO.DataAccessConfig): one datasource,
 * shared by all DAOs. Swap datasource by setting VITE_API_URL.
 */
export function createDataAccess(config = application, dataSource) {
  const ds =
    dataSource ??
    (config.dao.apiUrl
      ? new HttpDataSource({ baseUrl: config.dao.apiUrl })
      : new LocalDataSource({ prefix: config.dao.storagePrefix, seed: seedData }));

  return {
    blogDao: new BlogDAO(ds, config.dao.tables.blog),
    eventsDao: new EventsDAO(ds, config.dao.tables.events),
    userDao: new UserDAO(ds, config.auth),
  };
}

const dataAccess = createDataAccess();
export default dataAccess;
