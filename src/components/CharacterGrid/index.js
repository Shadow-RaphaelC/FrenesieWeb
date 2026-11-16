import Link from '@docusaurus/Link';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import personnages from '@site/src/data/personnages';
import styles from './styles.module.css';

export default function CharacterGrid() {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <div className={styles.grid}>
      {Object.entries(personnages).map(([id, p]) => (
        <Link
          key={id}
          to={`/wiki/personnages/${id}`}
          className={styles.card}
          style={{ '--perso': p.couleur }}>
          <img className={styles.icon} src={withBaseUrl(p.images.icon)} alt={p.nom} />
          <div className={styles.nom}>{p.nom}</div>
          <div className={styles.roles}>{p.roles.join(' · ')}</div>
        </Link>
      ))}
    </div>
  );
}