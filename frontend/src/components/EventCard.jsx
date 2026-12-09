import ListingImage from './ListingImage.jsx'
import { Link } from 'react-router-dom'

export default function EventCard({ event, imagePriority = false }) {
  return (
    <Link className="event-card-link" to={`/agenda/${event.id}`}>
      <article className="event-card">
        <ListingImage src={event.imageUrl} alt={`Imatge de ${event.title}`} priority={imagePriority} />
        <div className="event-content">
          <p className="card-meta">{event.date}</p>
          <h3>{event.title}</h3>
          <p className="location">● <span>{event.location}</span></p>
          <p>{event.description}</p>
        </div>
      </article>
    </Link>
  )
}
