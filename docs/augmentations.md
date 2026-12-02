---
title: Augmentations
hide_table_of_contents: true
---

import AugmentList from '@site/src/components/AugmentList';
import { monnaies, augmentsBase, raretes } from '@site/src/data/augments';

# Augmentations

Entre chaque manche, les joueurs qui ont perdu peuvent acheter une augmentation
pour devenir plus forts. Il en existe deux types : les **augmentations de base**,
accessibles à tous les personnages, et les **augmentations uniques**, propres à
chaque personnage.

## Monnaies

<AugmentList items={monnaies} cols={2} />

## Raretés

La couleur de la bordure d'une augmentation indique sa rareté. Plus elle est rare, plus le bonus est fort, et plus elle coûte cher en or.

<div className="row">
  {raretes.map((r) => (
    <div key={r.nom} className="col col--3" style={{ marginBottom: '1rem' }}>
      <div style={{ border: `3px solid ${r.couleur}`, borderRadius: 12, padding: '0.75rem 1rem', textAlign: 'center' }}>
        <strong style={{ color: r.couleur }}>{r.nom}</strong>
        <div>{r.prix} or</div>
        <small>{r.description}</small>
      </div>
    </div>
  ))}
</div>

## Augmentations de base

<AugmentList items={augmentsBase} />

## Augmentations uniques

Chaque personnage possède trois augmentations uniques qui modifient ses capacités.
Tu les trouveras dans l'onglet **Capacités** de chaque [personnage](/wiki/personnages).