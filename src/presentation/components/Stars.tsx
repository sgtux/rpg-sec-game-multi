const TOTAL = 3;

/** Três estrelas para a escolha recomendada que deu certo; nenhuma escolha fica sem uma. */
export function Stars({ followed, succeeded }: { followed: boolean; succeeded: boolean }) {
  const earned = followed ? (succeeded ? 3 : 2) : 1;
  return (
    <span className="stars" role="img" aria-label={`${earned} de ${TOTAL} estrelas`}>
      {Array.from({ length: TOTAL }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={i < earned ? 'on' : undefined} aria-hidden="true">
          <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9z" />
        </svg>
      ))}
    </span>
  );
}
