import { Link } from 'react-router-dom'
import ListingImage from './ListingImage.jsx'

export default function CourseWorkshopCard({ courseWorkshop, showDescription = false, imagePriority = false }) {

  return (
    <Link className="event-card-link" to={`/cursos-tallers/${courseWorkshop.id}`}>
      <article className="event-card">
        <ListingImage src={courseWorkshop.imageUrl} alt={`Imatge de ${courseWorkshop.title}`} priority={imagePriority} />
        <div className="event-content">
          <p className="card-meta">{courseWorkshop.date}</p>
          <h3>{courseWorkshop.title}</h3>
          <p className="location">● <span>{courseWorkshop.location}</span></p>
          {showDescription ? (courseWorkshop.description && <p>{courseWorkshop.description}</p>) : (courseWorkshop.organizer && <p>{courseWorkshop.organizer}</p>)}
        </div>
      </article>
    </Link>
  )
}
