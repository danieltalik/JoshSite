import Event from '../model/Event.js';

/** DAO: events (mirrors website.DAO.EventsDAO). */
export default class EventsDAO {
  constructor(dataSource, table = 'events') {
    this.ds = dataSource;
    this.table = table;
  }

  async all() {
    const rows = (await this.ds.findAll(this.table)) ?? [];
    return rows
      .map((r) => new Event(r))
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  }

  /** dao.currentEventQuery: end date in the future, soonest first. */
  async upcomingEvents(now = new Date()) {
    return (await this.all()).filter((e) => !e.isPast(now));
  }

  /** dao.pastEventQuery: end date already passed, most recent first. */
  async pastEvents(now = new Date()) {
    return (await this.all()).filter((e) => e.isPast(now)).reverse();
  }

  /** dao.addEvent: single-day events get end date = start date. */
  async addEvent({ name, location, link, multiDay, startDate, endDate }) {
    const row = {
      name: name.trim(),
      location: location.trim(),
      link: link.trim(),
      multiDay: Boolean(multiDay),
      startDate,
      endDate: multiDay && endDate ? endDate : startDate,
    };
    return new Event(await this.ds.insert(this.table, row));
  }

  /** dao.deleteEvent */
  async deleteEvent(id) {
    await this.ds.delete(this.table, id);
  }
}
