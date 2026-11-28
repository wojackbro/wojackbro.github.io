import CinematicShell from '../../components/CinematicShell';

const hobbies = [
  { name: 'Reading', description: 'Exploring new worlds through books.' },
  { name: 'Coding', description: 'Building fun and experimental applications.' },
  { name: 'Music', description: 'Listening across genres and finding new artists.' },
  { name: 'Travel', description: 'Experiencing different cultures and landscapes.' },
];

export default function HobbiesPage() {
  return (
    <CinematicShell
      kicker="LIFESTYLE / OFF-SCREEN"
      title="Hobbies & interests"
      intro="What I enjoy outside of work and research."
      backHref="/lifestyle"
      backLabel="LIFESTYLE"
    >
      <div className="cine-rows">
        {hobbies.map((hobby) => (
          <article className="cine-item" key={hobby.name}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">{hobby.name}</h2>
            </div>
            <p className="cine-item-desc">{hobby.description}</p>
          </article>
        ))}
      </div>
    </CinematicShell>
  );
}
