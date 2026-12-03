import { useSession } from '../../session/SessionContext.jsx';

export default function EventCard({ event, onDelete }) {
  const { visitor } = useSession();
  return (
    <div className="al textBorder card">
      <h4>{event.name}</h4>
      <h6>{event.date}</h6>
      <h6>{event.location}</h6>
      {event.link && (
        <h6 className="moreInfo">
          <a href={event.link} target="_blank" rel="noopener noreferrer">
            More Info
          </a>
        </h6>
      )}
      {visitor.loggedIn && (
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => window.confirm('Are you sure you want to delete this event?') && onDelete(event.id)}
        >
          Delete Event
        </button>
      )}
    </div>
  );
}
