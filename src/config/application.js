/**
 * application.properties equivalent. Values come from Vite env vars (see .env.example).
 * The "queries" of the old DAO properties are now table/endpoint names.
 */
const env = import.meta.env ?? {};

const application = {
  dao: {
    apiUrl: env.VITE_API_URL || '',
    storagePrefix: 'joshsite.',
    tables: { blog: 'blog', events: 'events' },
  },
  auth: {
    adminUsername: env.VITE_ADMIN_USERNAME || 'admin',
    adminPassword: env.VITE_ADMIN_PASSWORD || 'admin',
    adminName: 'Josh Decker',
  },
  site: {
    title: 'Joshua Decker',
    tagline: 'Versatile Music Instructor and Voyaging Trumpeter',
  },
};

export default application;
