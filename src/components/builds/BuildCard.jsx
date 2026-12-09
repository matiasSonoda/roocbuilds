import { useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { getServerLabel } from '../create-build/buildFormConstants';
import { voteBuild } from '../../service/buildService';
import styles from './BuildCard.module.css';

const formatTag = (value) => {
  if (!value) return '';
  return `#${value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())}`;
};

export function BuildCard({ build, onVote }) {
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const [voteError, setVoteError] = useState('');
  const voteInFlight = useRef(false);
  const serverLabel = getServerLabel(build.server);

  const handleVoteClick = async () => {
    if (hasVoted || voteInFlight.current) return;

    voteInFlight.current = true;
    setIsVoting(true);
    setVoteError('');

    try {
      await voteBuild(build.id);
      onVote?.();
      setHasVoted(true);
    } catch (error) {
      setVoteError(error instanceof Error ? error.message : 'Could not submit the vote.');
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
          {serverLabel && <span className={styles.badge}>Server: {serverLabel}</span>}
          {build.isVideo === true && <span className={styles.badge}>Video-only guide</span>}
        </div>
        <span className={styles.cardDate}>{build.createdAt}</span>
      </div>

      <h3 className={styles.cardTitle}>{build.title}</h3>
      <p className={styles.cardDescription}>{build.description}</p>

      <div className={styles.cardFooter}>
        <div className={styles.cardDivider} />
        <Button
          variant="secondary"
          onClick={handleVoteClick}
          disabled={isVoting || hasVoted}
          aria-label={hasVoted ? 'Vote submitted' : 'Vote for this build'}
          aria-busy={isVoting}
          className={hasVoted ? styles.votedActive : undefined}
        >
          <span>▲</span>
          <span aria-live="polite">{isVoting ? 'Voting...' : `${build.votes ?? 0} Votes`}</span>
        </Button>

        <Button variant="secondary" className={styles.cardLink} to={`/build/${build.id}`}>
          See the complete Guide
        </Button>
      </div>
      {voteError && <p className={styles.voteError} role="alert">{voteError}</p>}
    </article>
  );
}
