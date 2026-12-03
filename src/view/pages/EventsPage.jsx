import { Link } from 'react-router-dom';
import { useEvents } from '../../controller/HomeController.js';
import { useAdminActions } from '../../controller/AdminController.js';
import { useSession } from '../../session/SessionContext.jsx';
import EventCard from './EventCard.jsx';
import Status from '../layout/Status.jsx';

/** Renders /events (past = false) and /pastEvents (past = true). */
export default function EventsPage({ past = false }) {
  const { visitor } = useSession();
  const { data, loading, error, reload } = useEvents(past);
  const { deleteEvent } = useAdminActions();

  const handleDelete = async (id) => {
    try {
      await deleteEvent(id);
    } catch {
      window.alert('Could not delete the event. Your login may have expired.');
    }
    reload();
  };

  return (
    <>
      <div className="al">
        <h6 className="moreInfo">
          {past ? <Link to="/events">Back to Upcoming Events</Link> : <Link to="/pastEvents">Click Here for Past Events</Link>}
        </h6>
        {visitor.loggedIn && (
          <h6 className="moreInfo">
            <Link to="/addEvent">Click Here To Add Event</Link>
          </h6>
        )}
      </div>
      <Status
        loading={loading}
        error={error}
        empty={data?.length === 0}
        emptyText={past ? 'No past events.' : 'No upcoming events. Check back soon!'}
      />
      {data?.map((event) => (
        <EventCard key={event.id} event={event} onDelete={handleDelete} />
      ))}
    </>
  );
}
