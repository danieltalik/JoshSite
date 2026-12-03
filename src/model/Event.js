import DateTransform from '../transformation/DateTransform.js';

/** Model: a performance / event (mirrors website.Model.Event). */
export default class Event {
  constructor({
    id = 0,
    name = '',
    location = '',
    link = '',
    multiDay = false,
    startDate = '',
    endDate = '',
  } = {}) {
    this.id = id;
    this.name = name;
    this.location = location;
    this.link = link;
    this.multiDay = multiDay;
    this.startDate = startDate; // ISO / datetime-local string
    this.endDate = endDate || startDate; // single-day events end when they start
  }

  /** Display date, formatted by DateTransform exactly like the old EventsDAO did. */
  get date() {
    return this.startDate ? DateTransform.eventDate(this.startDate, this.endDate, this.multiDay) : '';
  }

  isPast(now = new Date()) {
    return new Date(this.endDate) < now;
  }
}
