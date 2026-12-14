# Definition of Done

Un ticket est terminé uniquement si tous les critères suivants sont remplis.

## Fonctionnel

- [ ] Tous les **critères d'acceptation** du ticket sont validés.
- [ ] La fonctionnalité a été **essayée dans l'application** (`docker compose up --build`).
- [ ] La documentation (README, `docs/`) est à jour si le comportement change.

## Qualité

- [ ] Les **tests** automatiques passent (`npm test`) et couvrent le changement.
- [ ] Le **lint** et le formatage passent (`npm run lint`, `npm run format:check`).
- [ ] Les messages de commit respectent **Conventional Commits** (vérifié par le hook `commit-msg`).
- [ ] La branche est nommée `type/numero-description` et la PR contient `Closes #n`.

## Sécurité

- [ ] `npm audit --audit-level=high` ne remonte **aucune vulnérabilité** high ou critical.
- [ ] **Aucun secret** (mot de passe, token, chaîne de connexion) n'est commité (secretlint).
- [ ] Aucune saisie utilisateur n'est concaténée dans du SQL ni injectée via `innerHTML`.

## Revue

- [ ] La PR a été **relue et approuvée** par au moins un·e coéquipier·e.
- [ ] Les commentaires de revue sont traités.
- [ ] La PR est fusionnée en **squash merge** et la branche supprimée.
