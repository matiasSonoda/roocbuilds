import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { voteBuild } from '../../service/buildService';
import styles from './BuildCard.module.css';

const formatTag = (value) => {
  if (!value) return '';
  return `#${value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())}`;
};

export function BuildCard({ build }) {
  const [hasVoted, setHasVoted] = useState(false);
  const [votesCount, setVotesCount] = useState(build.votes ?? 0);
  const [isVoting, setIsVoting] = useState(false);
  const [voteError, setVoteError] = useState('');
  const voteInFlight = useRef(false);

  const handleVoteClick = async () => {
    if (hasVoted || voteInFlight.current) return;

    voteInFlight.current = true;
    setIsVoting(true);
    setVoteError('');

    try {
      await voteBuild(build.id);
      setVotesCount((count) => count + 1);
      setHasVoted(true);
    } catch (error) {
      setVoteError(error instanceof Error ? error.message : 'No se pudo registrar el voto.');
    } finally {
      voteInFlight.current = false;
      setIsVoting(false);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.cardTopRow}>
        <div className={styles.cardTags}>
          <span className={styles.cardTag}>{formatTag(build.jobClass)}</span>
          <span className={styles.cardTag}>{formatTag(build.buildType)}</span>
        </div>
        <span className={styles.cardDate}>{build.createdAt}</span>
      </div>

      <h3 className={styles.cardTitle}>{build.title}</h3>
      <p className={styles.cardDescription}>{build.description}</p>

      <div className={styles.cardDivider} />

      <div className={styles.cardFooter}>
        {/* Botón de votar interactivo */}
        <button
          type="button"
          onClick={handleVoteClick}
          disabled={isVoting || hasVoted}
          aria-label={hasVoted ? 'Voto registrado' : 'Votar esta build'}
          aria-busy={isVoting}
          className={`${styles.voteButton} ${hasVoted ? styles.votedActive : ''}`}
        >
          <span>▲</span>
          <span aria-live="polite">{isVoting ? 'Voting...' : `${votesCount} Votes`}</span>
        </button>

        <Link className={styles.cardLink} to={`/build/${build.id}`}>
          See the complete Guide →
        </Link>
      </div>
      {voteError && <p className={styles.voteError} role="alert">{voteError}</p>}
    </article>
  );
}
