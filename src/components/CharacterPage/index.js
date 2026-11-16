import clsx from 'clsx';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Heading from '@theme/Heading';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import personnages from '@site/src/data/personnages';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

export default function CharacterPage({ id }) {
  const { withBaseUrl } = useBaseUrlUtils();
  const p = personnages[id];
  if (!p) return <p>Personnage introuvable : {id}</p>;

  const img = p.images ?? {};
  const banniere = img.splash ?? img.pose;
  const galerie = [
    img.splash && { src: img.splash, legende: 'Splash art' },
    img.pose && { src: img.pose, legende: 'Illustration' },
    ...(img.galerie ?? []),
  ].filter(Boolean);

  return (
    <div className={styles.page} style={{ '--perso': p.couleur }}>
      {/* ---------- En-tête ---------- */}
      <header className={clsx(styles.header, !img.splash && styles.headerPose)}>
        {banniere && (
          <img className={styles.headerImg} src={withBaseUrl(banniere)} alt={p.nom} />
        )}
        <div className={styles.headerOverlay} />
        <div className={styles.headerText}>
          <h1 className={styles.nom}>{p.nom}</h1>
          <div className={styles.badges}>
            {p.roles.map((r) => (
              <span key={r} className={styles.badge}>{r}</span>
            ))}
            {p.difficulte && (
              <span className={clsx(styles.badge, styles.badgeAlt)}>
                Difficulté : {p.difficulte}
              </span>
            )}
          </div>
          {p.slogan && <p className={styles.slogan}>{p.slogan}</p>}
        </div>
      </header>

      {/* ---------- Onglets ---------- */}
      <Tabs groupId="personnage" queryString="tab" className={styles.tabs}>
        <TabItem value="apercu" label="Aperçu" default>
          <div className={styles.apercu}>
            <p className={styles.description}>{p.description}</p>
            {img.pose && (
              <img className={styles.pose} src={withBaseUrl(img.pose)} alt={p.nom} loading="lazy" />
            )}
          </div>

          {img.modele?.length > 0 && (
            <>
              <Heading as="h2">Modèle en jeu</Heading>
              <div className={styles.modeles}>
                {img.modele.map((m) => (
                  <figure key={m.src} className={styles.modele}>
                    <img src={withBaseUrl(m.src)} alt={`${p.nom} - ${m.label}`} loading="lazy" />
                    <figcaption>{m.label}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
        </TabItem>

        <TabItem value="capacites" label="Capacités">
          <div className={styles.capacites}>
            {p.capacites.map((c) => (
              <div key={c.nom} className={styles.capacite}>
                {c.img && (
                  <img className={styles.capaciteImg} src={withBaseUrl(c.img)} alt={c.nom} loading="lazy" />
                )}
                <div>
                  <div className={styles.capaciteMeta}>
                    <span className={styles.type}>{c.type}</span>
                    {c.touche && <kbd>{c.touche}</kbd>}
                  </div>
                  <h3 className={styles.capaciteNom}>{c.nom}</h3>
                  <p>{c.description}</p>
                </div>
              </div>
            ))}
          </div>

          {p.fusion && (
            <div className={styles.fusion}>
              <strong>Fusion</strong>
              <p>{p.fusion}</p>
            </div>
          )}

          {p.augments?.length > 0 && (
            <>
              <Heading as="h2">Augmentations uniques</Heading>
              <div className={styles.augments}>
                {p.augments.map((a) => (
                  <div key={a.nom} className={styles.augment}>
                    {a.icon && (
                      <img className={styles.augmentIcon} src={withBaseUrl(a.icon)} alt={a.nom} loading="lazy" />
                    )}
                    <h3>{a.nom}</h3>
                    <p>{a.description}</p>
                  </div>
                ))}
              </div>
              <p className={styles.lienAugments}>
                Ces augmentations s'ajoutent aux{' '}
                <Link to="/wiki/augmentations">augmentations de base</Link>, accessibles
                à tous les personnages.
              </p>
            </>
          )}
        </TabItem>

        <TabItem value="galerie" label="Galerie">
          <div className={styles.galerie}>
            {galerie.map((g) => (
              <figure key={g.src} className={styles.galerieItem}>
                <a href={withBaseUrl(g.src)} target="_blank" rel="noopener noreferrer">
                  <img src={withBaseUrl(g.src)} alt={g.legende} loading="lazy" />
                </a>
                <figcaption>{g.legende}</figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.credit}>Art : Julissa Ramos</p>
        </TabItem>

        <TabItem value="histoire" label="Histoire">
          {p.histoire ? (
            <p>{p.histoire}</p>
          ) : (
            <p className={styles.bientot}>Bientôt disponible.</p>
          )}
        </TabItem>
      </Tabs>
    </div>
  );
}