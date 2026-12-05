import React from 'react';
import { fetchTmdb, posterUrl } from '../../services/tmdb';

const Credits = ({ id, type }) => {
  const [cast, setCast] = React.useState([]);

  React.useEffect(() => {
    let active = true;
    fetchTmdb(`/${type}/${id}/credits`)
      .then(data => {
        if (active) setCast((data.cast || []).slice(0, 12));
      })
      .catch(error => console.error('Unable to load cast details.', error));
    return () => { active = false; };
  }, [id, type]);

  if (cast.length === 0) return null;

  return (
    <div className="cast-rail" aria-label="Cast">
      {cast.map(person => (
        <div className="cast-card" key={`${person.cast_id}-${person.id}`}>
          {person.profile_path ? (
            <img src={posterUrl(person.profile_path, 'w185')} alt="" loading="lazy" />
          ) : (
            <div className="cast-card__placeholder" aria-hidden="true">{person.name.charAt(0)}</div>
          )}
          <span>{person.name}</span>
          {person.character && <small>{person.character}</small>}
        </div>
      ))}
    </div>
  );
};

export default Credits;
