/** Sample rows for the local datasource so a fresh install isn't empty. Not real events. */
const now = new Date();
const daysFromNow = (d, hour = 19, minute = 30) => {
  const x = new Date(now);
  x.setDate(x.getDate() + d);
  x.setHours(hour, minute, 0, 0);
  return x.toISOString();
};

const seedData = {
  blog: [
    {
      id: 1,
      title: 'Welcome to the new site',
      content:
        'The website has been rebuilt from the ground up.\n\nYou can find upcoming performances on the Events page and lesson information under Teaching and Lessons.',
      postDate: daysFromNow(-2, 10, 0),
    },
  ],
  events: [
    {
      id: 1,
      name: 'Sample upcoming event (log in to delete)',
      location: 'Columbus, OH',
      link: '',
      multiDay: false,
      startDate: daysFromNow(21),
      endDate: daysFromNow(21),
    },
    {
      id: 2,
      name: 'Sample past multi-day event',
      location: 'Columbus, OH',
      link: '',
      multiDay: true,
      startDate: daysFromNow(-60, 9, 0),
      endDate: daysFromNow(-56, 16, 0),
    },
  ],
};

export default seedData;
