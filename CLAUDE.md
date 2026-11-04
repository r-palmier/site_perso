@AGENTS.md

## Worktrees (sessions Claude en parallèle)

- Une session parallèle = un worktree = une branche = une tâche. Dans l'app Claude : case **Worktree** au lancement ; en terminal : `claude --worktree <nom>`.
- Un worktree démarre sans dépendances : lancer `npm ci` (ou `npm install`) dedans avant toute commande.
- Les fichiers locaux ignorés par git (ex. `.env.local`) sont copiés via `.worktreeinclude` à la racine.
- Deux serveurs de dev en même temps se disputent le port : en lancer un seul, ou en décaler un avec `--port`.
- Ne pas lancer en parallèle deux tâches qui touchent les mêmes fichiers. Fusionner vite, par PR.
- Les worktrees sont dans `.claude/worktrees/` (ignoré par git).
