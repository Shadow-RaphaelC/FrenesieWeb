import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';
import { raretes } from '@site/src/data/augments';

export default function AugmentList({ items, cols = 3 }) {
  const { withBaseUrl } = useBaseUrlUtils();
  return (
    <div className={styles.grid} style={{ '--cols': cols }}>
      {items.map((a) => (
        <div key={a.nom} className={styles.card}>
          <img className={styles.icon} src={withBaseUrl(a.icon)} alt={a.nom} loading="lazy" />
          <div>
            <h3 className={styles.nom}>{a.nom}</h3>
            <p className={styles.desc}>{a.description}</p>
            {a.valeurs && (
              <div className={styles.valeurs}>
                {a.valeurs.map((v, i) => (
                  <span key={i} className={styles.valeur} style={{ '--rarete': raretes[i].couleur }}>
                    {v}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}