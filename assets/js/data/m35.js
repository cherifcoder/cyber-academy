export default {
  "id": "m35",
  "num": 35,
  "title": "ARTEX — Pentest autonome multi-agents : phases, installation complète et exploitation en lab",
  "short": "ARTEX & agents",
  "icon": "🤖",
  "xp": 520,
  "duration": 200,
  "summary": "Cours complet en français sur ARTEX (plateforme de pentest autonome multi-agents, AGPL-3.0) : architecture dual-graph, moteur (planner/workers, proxy d’enregistrement, garde-fous), toutes les phases d’un run autorisé, installation pas à pas (script, Docker Compose, GHCR, binaire, compilation), configuration, opérations, dépannage, plus 10 exercices interactifs, 10 labs et 10 CTF encadrés sur cibles de test uniquement.",
  "objectives": [
    "Comprendre le rôle d’ARTEX : exploration guidée par LLM avec traçabilité (asset graph + exploration graph).",
    "Décrire les phases d’un test autonome encadré : préparation, périmètre, déploiement, premier run, analyse, remédiation et bilan.",
    "Installer ARTEX par Docker Compose (checkout), script d’installation, image GHCR, binaire ou compilation source, selon l’environnement.",
    "Configurer PostgreSQL, secrets, proxy d’enregistrement, modèles LLM et accès sécurisé (bind, tunnel, reverse proxy).",
    "Appliquer les garde-fous : scope, approbations, budgets, pas d’actions hors autorisation écrite.",
    "Réaliser 10 labs de mise en place et d’utilisation contrôlée (sans attaquer d’actifs tiers).",
    "Résoudre 10 CTF pédagogiques sur des scénarios ARTEX (fichiers de lab, commandes, journaux).",
    "Produire un rapport d’engagement démontrant traçabilité, preuves et limites du pilotage autonome."
  ],
  "blocks": [
    {
      "t": "p",
      "x": "<strong>Module 35 — ARTEX (Autonomous Red Team EXploration)</strong>. ARTEX est une plateforme open source (AGPL-3.0, dépôt communautaire BaaRai/ARTEX) qui décompose un objectif de test en intentions, exécute des outils réels via des workers, et relie les preuves aux graphes d’assets et d’exploration. Ce module enseigne <em>comment l’installer et l’utiliser correctement</em>, avec une discipline stricte : cibles de laboratoire, autorisation écrite, scope figé."
    },
    {
      "t": "callout",
      "v": "danger",
      "title": "Cadre légal, éthique et sécurité (à lire avant toute action)",
      "x": "<ul><li><strong>Autorisation écrite obligatoire</strong> avant tout test sur un système qui ne vous appartient pas. Un contrat/périmètre (RoE) doit définir actifs autorisés, horaires, techniques interdites, contacts d’urgence et procédure d’arrêt.</li><li><strong>Ne lancez jamais</strong> ARTEX contre une cible réelle sans scope validé. Les labs de ce module utilisent des cibles locales (DVWA, Juice Shop, machines virtuelles de test) ou des fichiers d’exemple fournis.</li><li>Les modèles LLM peuvent produire des actions risquées : gardez les <strong>approbations humaines</strong>, les <strong>règles d’interception</strong> et les <strong>budgets</strong> activés en environnement sensible.</li><li>Ne collez jamais de clés API ou tokens dans des rapports publics. Utilisez des variables d’environnement ou le coffre chiffré de l’application.</li><li>ARTEX exécute des outils (shell, navigateur, scans). Isolez le poste (VM, réseau dédié) et surveillez les sorties.</li></ul>"
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Durée estimée : 200 min · XP : 520 · 10 exercices · 10 labs · 10 CTF",
      "x": "Prérequis : bases Linux, Docker, notions de pentest web/réseau, PostgreSQL (notions), clé API LLM (Anthropic/OpenAI-compatible ou Ollama en local) pour un run réel. Le module détaille aussi les étapes <em>sans clé</em> (installation, configuration, UI, santé)."
    },
    {
      "t": "h",
      "x": "35.1 Qu’est-ce qu’ARTEX (vue d’ensemble)"
    },
    {
      "t": "p",
      "x": "ARTEX n’est pas un « wrapper de scan » : un <strong>planner</strong> décompose un objectif en <strong>intents</strong>, des <strong>workers</strong> exécutent des outils réels, et les résultats sont réécrits dans deux graphes liés : le <strong>graphe d’assets</strong> (ce qui existe, partagé) et le <strong>graphe d’exploration</strong> (ce qui a été tenté, par tâche). Les <strong>ancres</strong> relient intentions/faits/constats aux assets. Un <strong>proxy d’enregistrement</strong> (MITM) peut capturer le trafic HTTP pour lier des preuves aux requêtes/réponses."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "cyan",
          "h": "Composants clés",
          "p": "API HTTP + UI (Go + Next.js embarqué), PostgreSQL, moteur (Engine), planner, workers, pool LLM, proxy trafic, garde-fous d’exécution."
        },
        {
          "v": "lime",
          "h": "Principe",
          "p": "Boucle événementielle : changement de graphe → planner → file d’intents → workers → écriture → nouveau tour jusqu’à l’objectif prouvé ou arrêté."
        },
        {
          "v": "amber",
          "h": "Traçabilité",
          "p": "Activité, nœuds d’exploration, findings avec références assets, captures trafic archivées (selon configuration)."
        }
      ]
    },
    {
      "t": "h",
      "x": "35.2 Architecture logique (à retenir)"
    },
    {
      "t": "table",
      "head": [
        "Couche",
        "Rôle",
        "Exemples concrets"
      ],
      "rows": [
        [
          "Graphe assets",
          "Source de vérité sur domaines/sous-domaines/IP/services/endpoints",
          "Tables assets, companies, scopes"
        ],
        [
          "Graphe exploration",
          "Intentions, faits, findings, chaînes d’attaque par tâche",
          "exploration_nodes, activity, anchors"
        ],
        [
          "Moteur (Engine)",
          "Orchestration : planner + N workers, contexte par tâche",
          "Pause/annulation/kill avec cause tracée"
        ],
        [
          "Outils & trafic",
          "Exécution shell/HTTP via proxy, gouverneur d’egress, règles d’interception",
          "PinnedDialer, redirect check, allow/ask/deny"
        ],
        [
          "Stockage",
          "PostgreSQL + schéma/migrations, secrets chiffrés (AES-256-GCM)",
          "Clés JWT dans KeyDir, pas dans data"
        ]
      ]
    },
    {
      "t": "h",
      "x": "35.3 Phases d’un engagement ARTEX (méthodologie)"
    },
    {
      "t": "p",
      "x": "Avant de toucher à l’outil, formalisez les <strong>phases</strong>. C’est ce qui sépare un exercice pédagogique d’une dérive dangereuse."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Phase 0 — Cadrage et autorisation",
          "p": "Document signé, scope (IPs/domaines/app), exclusions, fenêtres horaires, contacts, interdits (DoS, social engineering si non autorisé), environnement de test (lab) validé."
        },
        {
          "h": "Phase 1 — Préparation de la plateforme",
          "p": "Poste isolé (VM), Docker/ressources, PostgreSQL, sauvegardes prévues, génération de secrets (mot de passe DB, token runner), choix du modèle LLM et limites de coût."
        },
        {
          "h": "Phase 2 — Installation et vérification",
          "p": "Déploiement (Docker Compose recommandé), accès UI en localhost ou tunnel, récupération du token de setup au premier démarrage, création du compte admin local."
        },
        {
          "h": "Phase 3 — Configuration opérationnelle",
          "p": "Connexion LLM (System → LLM), paramètres workers, règles d’interception, règles argv, scope dans l’UI, notifications si besoin."
        },
        {
          "h": "Phase 4 — Run pilote (cible de lab)",
          "p": "Cible volontairement vulnérable (ex. DVWA, Juice Shop en local). Objectifs précis, petits budgets. Observer planner/worker, traces, findings, trafic capturé."
        },
        {
          "h": "Phase 5 — Analyse et validation humaine",
          "p": "Vérifier chaque finding manuellement (faux positifs), corréler avec captures, documenter preuves. Ne pas remettre un rapport brut sans validation."
        },
        {
          "h": "Phase 6 — Clôture",
          "p": "Export/rapport, sauvegarde DB + data + keys, purge des données sensibles si contrat, retour d’expérience, mise à jour ARTEX planifiée."
        }
      ]
    },
    {
      "t": "h",
      "x": "35.4 Prérequis matériels et logiciels"
    },
    {
      "t": "table",
      "head": [
        "Élément",
        "Recommandation",
        "Notes"
      ],
      "rows": [
        [
          "OS",
          "Linux (Debian/Ubuntu, Fedora/RHEL) ou macOS/Windows via Docker Desktop",
          "Sur Windows, attention aux bind mounts (overlay Desktop) si Docker Desktop."
        ],
        [
          "Docker",
          "Docker Engine 24+ avec Compose v2 et buildx",
          "Docker Desktop inclut les deux. buildx requis pour le build checkout."
        ],
        [
          "PostgreSQL",
          "16 (fourni par Compose) ou instance existante",
          "Mots de passe avec caractères spéciaux : bien gérer l’encodage dans .env."
        ],
        [
          "Ressources",
          "CPU/RAM confortables si scans lourds",
          "Les workers et outils (nmap, navigateurs) consomment des ressources."
        ],
        [
          "LLM",
          "Clé API Anthropic/OpenAI-compatible ou Ollama",
          "Requis pour l’exploration ; UI démarre sans, à configurer ensuite."
        ],
        [
          "Réseau",
          "Ports 8787 (console), 8788 (proxy enregistrement) libres",
          "Éviter d’exposer 0.0.0.0 sans reverse proxy/firewall."
        ],
        [
          "Navigateur",
          "Chrome/Chromium récent pour l’UI",
          "L’outil Playwright peut être embarqué côté plateforme selon build."
        ]
      ]
    },
    {
      "t": "h",
      "x": "35.5 Installation — Option A : script one-click (recommandé pour débuter)"
    },
    {
      "t": "p",
      "x": "Le script <code>install.sh</code> clone ou détecte le dépôt, vérifie Docker/Compose, crée un <code>.env</code> si nécessaire et propose un déploiement tout-Docker ou un build local."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Cloner et lancer l’installateur",
      "x": "git clone https://github.com/BaaRai/ARTEX.git\ncd ARTEX\nchmod +x install.sh\n./install.sh"
    },
    {
      "t": "p",
      "x": "Au menu, choisissez <strong>1) all-Docker</strong> sauf besoin explicite d’un binaire local. Après démarrage, récupérez le <strong>token de setup</strong> (première connexion) :"
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Récupérer le token de première connexion",
      "x": "docker compose logs artex | grep \"Setup token\""
    },
    {
      "t": "callout",
      "v": "warn",
      "title": "Après installation",
      "x": "Ouvrez <code>http://localhost:8787</code>. Sur <code>/setup</code>, collez le token puis définissez le mot de passe console. Ne partagez jamais le token ni les logs bruts contenant des secrets."
    },
    {
      "t": "h",
      "x": "35.6 Installation — Option B : Docker Compose (manuel, build depuis le checkout)"
    },
    {
      "t": "p",
      "x": "Méthode la plus transparente : vous contrôlez chaque étape, le build se fait depuis le code source du dépôt."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Étapes complètes (Linux/macOS)",
      "x": "git clone https://github.com/BaaRai/ARTEX.git\ncd ARTEX\ncp .env.example .env\n# Éditez .env : POSTGRES_PASSWORD (obligatoire), ARTEX_RUNNER_TOKEN (openssl rand -hex 32),\n# optionnellement une clé LLM (ANTHROPIC_API_KEY / OPENAI_API_KEY) ou configurez plus tard dans l’UI.\nnano .env  # ou votre éditeur\n\n# Générer un token runner si absent dans .env\nopenssl rand -hex 32\n\n# Build et démarrage\ndocker compose up -d --build\n\n# Vérifier l’état\ndocker compose ps\ndocker compose logs --tail=120 artex\n\n# Token setup\ndocker compose logs artex | grep \"Setup token\"\n\n# Santé API (sans session)\ncurl -sS http://127.0.0.1:8787/api/health"
    },
    {
      "t": "callout",
      "v": "tip",
      "title": "Mots de passe avec caractères spéciaux",
      "x": "Dans <code>.env</code>, mettez des guillemets si la valeur contient <code>#</code>. Pour un <code>$</code> littéral, écrivez <code>$$</code>. ARTEX encode les variables <code>ARTEX_PG_*</code> côté connexion selon sa logique ; suivez les commentaires du <code>.env.example</code>."
    },
    {
      "t": "h",
      "x": "35.7 Docker Desktop (Windows/macOS) et WSL2"
    },
    {
      "t": "p",
      "x": "Sur Docker Desktop, les bind mounts vers <code>./data</code>, <code>./keys</code>, <code>./skills</code> posent problème au test d’isolation des agents : le conteneur peut redémarrer en boucle (<em>self-test failed</em>). Utilisez l’overlay nommé <code>docker-compose.desktop.yml</code> qui remplace ces montages par des volumes Docker gérés."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Démarrage avec overlay Desktop (checkout)",
      "x": "docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d --build\n# Toutes les commandes suivantes doivent réutiliser la même paire -f :\ndocker compose -f docker-compose.yml -f docker-compose.desktop.yml ps\ndocker compose -f docker-compose.yml -f docker-compose.desktop.yml logs --tail=80 artex"
    },
    {
      "t": "p",
      "x": "<strong>Migration</strong> si vous aviez déjà des données chiffrées sur des bind mounts : copiez <code>./keys</code> et <code>./data</code> dans les volumes nommés <em>avant</em> le premier démarrage avec l’overlay (voir documentation officielle ARTEX). Sous WSL2 avec dépôt sous <code>/mnt/c</code>, même problème : préférez l’overlay ou déplacez le dépôt sur le système de fichiers Linux de WSL."
    },
    {
      "t": "h",
      "x": "35.8 SELinux (Fedora/RHEL/Rocky/Alma)"
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Overlay SELinux (labels privés :Z)",
      "x": "docker compose -f docker-compose.yml -f docker-compose.selinux.yml up -d\ndocker compose -f docker-compose.yml -f docker-compose.selinux.yml logs --tail=60 artex"
    },
    {
      "t": "callout",
      "v": "warn",
      "title": "Ne pas ajouter :z sur le fichier de base",
      "x": "Un label partagé peut exposer les clés de chiffrement à d’autres conteneurs. Utilisez uniquement l’overlay fourni (<code>docker-compose.selinux.yml</code>) qui applique des labels privés."
    },
    {
      "t": "h",
      "x": "35.9 Installation — Option C : image précompilée GHCR (quand disponible)"
    },
    {
      "t": "p",
      "x": "Le projet publie des images multi-arch sur GHCR après les releases taguées. <strong>Important</strong> : selon la version, l’image peut ne pas encore exister (<code>denied</code>). Vérifiez d’abord la page Releases / packages GitHub."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Exemple avec docker-compose.ghcr.yml (après publication)",
      "x": "curl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/docker-compose.ghcr.yml\ncurl -fsSLO https://raw.githubusercontent.com/BaaRai/ARTEX/main/.env.example\ncp .env.example .env\n# Renseignez POSTGRES_PASSWORD, ARTEX_RUNNER_TOKEN, puis :\ndocker compose -f docker-compose.ghcr.yml --profile build-only pull\ndocker compose -f docker-compose.ghcr.yml up -d\ndocker compose -f docker-compose.ghcr.yml logs artex | grep \"Setup token\""
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Conteneur standalone (exemple générique)",
      "x": "docker pull ghcr.io/baarai/artex:latest\nmkdir -p data keys\ndocker run -d --name artex \\\n  --security-opt no-new-privileges:true \\\n  -p 127.0.0.1:8787:8787 \\\n  -p 127.0.0.1:8788:8788 \\\n  -e ARTEX_PG_HOST=host.docker.internal \\\n  -e ARTEX_PG_PORT=5432 \\\n  -e ARTEX_PG_USER=artex \\\n  -e ARTEX_PG_PASSWORD='VOTRE_MOT_DE_PASSE' \\\n  -e ARTEX_PG_DBNAME=artex \\\n  -e ARTEX_PG_SSLMODE=disable \\\n  -e ARTEX_JWT_KEY_DIR=/app/keys \\\n  -v \"$PWD/data:/app/data\" \\\n  -v \"$PWD/keys:/app/keys\" \\\n  ghcr.io/baarai/artex:latest"
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Linux natif vs Desktop",
      "x": "Sur Linux natif avec un système de fichiers POSIX, les bind mounts fonctionnent normalement. Sur Docker Desktop (et parfois WSL2 sur <code>/mnt/c</code>), utilisez l’overlay Desktop décrit ci-dessus."
    },
    {
      "t": "h",
      "x": "35.10 Installation — Option D : binaires précompilés (Releases)"
    },
    {
      "t": "p",
      "x": "Téléchargez l’archive pour votre plateforme depuis la page Releases GitHub du projet. L’archive contient généralement <code>artex</code>, des scripts de démarrage, <code>skills/</code> et un exemple de configuration."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Exemple d’installation manuelle (Linux)",
      "x": "# Après téléchargement et extraction dans un dossier, par exemple ~/artex-release\ncd ~/artex-release\ncp config.example.json config.json\n# Éditez config.json (PostgreSQL, clés, chemins) selon la doc README/INSTALL\nchmod +x start.sh\n./start.sh\n# UI : http://localhost:8787"
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Arrière-plan (nohup) — exemple",
      "x": "nohup ./start.sh >artex.log 2>&1 &\ntail -f artex.log"
    },
    {
      "t": "p",
      "x": "Vérifiez les sommes SHA256 et les attestations si fournies (<code>SHA256SUMS</code>, SBOM CycloneDX) comme indiqué dans la documentation de release."
    },
    {
      "t": "h",
      "x": "35.11 Installation — Option E : compilation depuis les sources"
    },
    {
      "t": "p",
      "x": "Utile pour contribuer ou pour un environnement sans image Docker préconstruite. Prérequis typiques : Node.js ≥ 20.9 (Node 22 LTS recommandé), Go, puis build du front statique embarqué."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Build binaire unique avec UI embarquée (exemple)",
      "x": "git clone https://github.com/BaaRai/ARTEX.git\ncd ARTEX\ncd web\nnpm ci\nnpm run build:static\ncd ..\ncp -r web/out server/webui/dist\nCGO_ENABLED=0 go build -tags embedui -o artex ./cmd/artex\n./start.sh"
    },
    {
      "t": "callout",
      "v": "warn",
      "title": "Tag embedui",
      "x": "Sans <code>-tags embedui</code>, le binaire peut ne pas inclure l’interface embarquée selon la configuration du projet. Suivez la section « build from source » du README officiel."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Archives multi-plateformes (build.sh — optionnel)",
      "x": "./build.sh --release\n# ou cibler des plateformes :\nARTEX_TARGETS=linux/amd64,windows/amd64 ./build.sh --release"
    },
    {
      "t": "h",
      "x": "35.12 Configuration essentielle (.env / config)"
    },
    {
      "t": "p",
      "x": "Les variables exactes peuvent évoluer ; référez-vous à <code>.env.example</code> et au README. Voici les points critiques à vérifier."
    },
    {
      "t": "table",
      "head": [
        "Sujet",
        "Exemple / action",
        "Risque si mal fait"
      ],
      "rows": [
        [
          "PostgreSQL",
          "POSTGRES_PASSWORD, hôte/port/user/db/sslmode ou ARTEX_PG_*",
          "Connexion impossible, ou fuite si logs exposés"
        ],
        [
          "Token runner",
          "ARTEX_RUNNER_TOKEN (ex. openssl rand -hex 32)",
          "Compose peut refuser de démarrer si vide selon version"
        ],
        [
          "Clés LLM",
          "ANTHROPIC_API_KEY / OPENAI_API_KEY ou config UI",
          "Pas d’exploration LLM possible"
        ],
        [
          "Binding",
          "ARTEX_BIND_ADDR=127.0.0.1 par défaut ; 0.0.0.0 seulement derrière protection",
          "Exposition réseau non désirée"
        ],
        [
          "Clés JWT",
          "Répertoire KeyDir (souvent ./keys), monté persistant",
          "Perte = invalidation sessions ; ne pas perdre en prod"
        ],
        [
          "Données chiffrées",
          "Sauvegarder data + keys + dump DB ensemble",
          "Dump seul inutilisable si secret.key perdu"
        ]
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Exemple minimaliste de variables (à adapter)",
      "x": "# .env (extrait illustratif — vérifier .env.example)\nPOSTGRES_PASSWORD=change_me_strong\nARTEX_RUNNER_TOKEN=$(openssl rand -hex 32)\n# ANTHROPIC_API_KEY=sk-ant-...\n# OPENAI_API_KEY=sk-...\n# ARTEX_BIND_ADDR=127.0.0.1"
    },
    {
      "t": "h",
      "x": "35.13 Accès distant sécurisé (sans exposer le port au monde)"
    },
    {
      "t": "p",
      "x": "La console écoute en boucle locale par défaut. Pour y accéder depuis une autre machine, préférez un tunnel SSH plutôt qu’un bind public immédiat."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Tunnel SSH (depuis votre poste)",
      "x": "ssh -L 8787:127.0.0.1:8787 utilisateur@serveur-artex\n# Puis ouvrir http://localhost:8787 dans le navigateur local"
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Bind volontaire (déconseillé sans reverse proxy/firewall)",
      "x": "# Dans .env\nARTEX_BIND_ADDR=0.0.0.0\n# Puis redémarrer le service Docker/compose concerné"
    },
    {
      "t": "h",
      "x": "35.14 Premier démarrage : checklist opérationnelle"
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Vérifier les conteneurs/services",
          "p": "docker compose ps : postgres et artex en état running (pas de restart loop)."
        },
        {
          "h": "Vérifier le port",
          "p": "docker compose port artex 8787 doit retourner un mapping (ex. 127.0.0.1:8787)."
        },
        {
          "h": "Healthcheck",
          "p": "curl -sS http://127.0.0.1:8787/api/health renvoie {\"ok\":true}."
        },
        {
          "h": "Token setup",
          "p": "Lire les logs au démarrage ; si déjà configuré, utiliser le mot de passe console."
        },
        {
          "h": "Config LLM",
          "p": "System → LLM : ajouter un profil (API key ou endpoint compatible), tester avant un gros run."
        },
        {
          "h": "Cible de lab",
          "p": "Démarrer DVWA/Juice Shop en local ou VM isolée, noter le scope exact dans ARTEX."
        }
      ]
    },
    {
      "t": "h",
      "x": "35.15 Commandes de référence (opérations courantes)"
    },
    {
      "t": "cmdref",
      "title": "Commandes ARTEX / Docker — aide-mémoire",
      "intro": "Commandes typiques pour un déploiement Docker Compose depuis le checkout. Adaptez les noms de services si vous utilisez un autre fichier compose.",
      "items": [
        {
          "cmd": "docker compose up -d --build",
          "tag": "démarrage",
          "what": "Construit (si besoin) et démarre la pile en arrière-plan.",
          "gives": "Conteneurs postgres et artex lancés selon docker-compose.yml.",
          "use": "Après modification de .env ou mise à jour du code (checkout).",
          "syntax": "docker compose up -d --build",
          "example": "cd ARTEX && docker compose up -d --build",
          "read": "Si un conteneur redémarre, lisez les logs immédiatement."
        },
        {
          "cmd": "docker compose ps",
          "tag": "état",
          "what": "Liste les services et leur état.",
          "gives": "Colonnes State, Ports, Names.",
          "use": "Diagnostic rapide avant d’ouvrir l’UI.",
          "syntax": "docker compose ps",
          "example": "docker compose ps",
          "read": "« restarting » ou « exited » = problème (logs, ports, volumes)."
        },
        {
          "cmd": "docker compose logs artex | grep \"Setup token\"",
          "tag": "setup",
          "what": "Extrait le token de première configuration depuis les logs.",
          "gives": "Ligne contenant le token (une seule fois dans le flux initial selon implémentation).",
          "use": "Juste après le premier démarrage, avant de créer le compte.",
          "syntax": "docker compose logs artex | grep \"Setup token\"",
          "example": "docker compose logs artex | grep \"Setup token\"",
          "read": "Si rien n’apparaît, le setup est peut-être déjà fait : utilisez le mot de passe."
        },
        {
          "cmd": "curl -sS http://127.0.0.1:8787/api/health",
          "tag": "health",
          "what": "Vérifie que l’API répond sans authentification.",
          "gives": "JSON {\"ok\":true} en cas de succès.",
          "use": "Test automatisé ou script de supervision locale.",
          "syntax": "curl -sS <url>/api/health",
          "example": "curl -sS http://127.0.0.1:8787/api/health",
          "read": "Timeout ou refus = réseau, bind ou conteneur arrêté."
        },
        {
          "cmd": "docker compose down",
          "tag": "arrêt",
          "what": "Arrête et supprime les conteneurs du projet (volumes nommés conservés sauf option).",
          "gives": "Stack arrêtée.",
          "use": "Maintenance, changement de compose file majeur (attention aux volumes).",
          "syntax": "docker compose down",
          "example": "docker compose -f docker-compose.yml -f docker-compose.desktop.yml down",
          "read": "Ne supprime pas vos volumes de données sauf --volumes (dangereux)."
        }
      ]
    },
    {
      "t": "h",
      "x": "35.16 Mises à jour et sauvegardes"
    },
    {
      "t": "p",
      "x": "Pour un checkout, la mise à jour suit généralement : <code>git pull</code> puis reconstruction (<code>docker compose up -d --build</code>) ou script <code>update.sh</code> si présent. Sauvegardez <strong>PostgreSQL</strong> (dump), le dossier <strong>data</strong> et le dossier <strong>keys</strong> ensemble : sans <code>keys/secret.key</code> (ou équivalent), les secrets chiffrés en base ne sont pas récupérables."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Exemple de sauvegarde (à adapter à votre environnement)",
      "x": "# Exemple : dump PostgreSQL (variables selon votre config)\ndocker compose exec -T postgres pg_dump -U artex artex > backup_artex_$(date +%F).sql\n# Sauvegarder ensuite ./data et ./keys (ou volumes) avec les outils de votre OS/backup"
    },
    {
      "t": "callout",
      "v": "danger",
      "title": "Restauration",
      "x": "Restaurez toujours le dump DB <strong>et</strong> les clés/data correspondants à la même période logique. Tester la restauration dans un environnement isolé avant un incident réel."
    },
    {
      "t": "h",
      "x": "35.17 Dépannage rapide (symptômes fréquents)"
    },
    {
      "t": "table",
      "head": [
        "Symptôme",
        "Vérification",
        "Action typique"
      ],
      "rows": [
        [
          "UI ne répond pas sur :8787",
          "docker compose ps, logs artex, curl /api/health",
          "Corriger bind, port occupé, ou attendre démarrage DB"
        ],
        [
          "Conteneur artex en boucle",
          "Logs : “self-test failed”, permissions volumes",
          "Docker Desktop/WSL : overlay desktop ; Linux : permissions POSIX sur data/keys/skills"
        ],
        [
          "Build échoue : buildx",
          "docker buildx version",
          "Installer plugin buildx (paquet distro ou brew)"
        ],
        [
          "Port 8787 déjà utilisé",
          "ss -ltnp | grep 8787",
          "Arrêter le processus ou changer le mapping hôte"
        ],
        [
          "Token setup introuvable",
          "docker compose logs artex | grep -i setup",
          "Si setup déjà fait, utiliser mot de passe ; sinon relire logs de démarrage"
        ],
        [
          "Erreur bash dans outils agents",
          "Environnement d’exécution outils (image/container)",
          "Vérifier présence de bash/sh dans l’image ou le runtime utilisé par ARTEX"
        ]
      ]
    },
    {
      "t": "h",
      "x": "35.18 Bonnes pratiques d’utilisation (run contrôlé)"
    },
    {
      "t": "ul",
      "x": [
        "Toujours partir d’un <strong>scope écrit</strong> dans l’outil (assets/entreprise/scope) et le vérifier avant le run.",
        "Commencer par un objectif étroit sur une cible de lab, budgets faibles, puis augmenter progressivement.",
        "Surveiller les <strong>approbations</strong> : ne pas tout auto-approuver en aveugle.",
        "Journaliser les décisions (pourquoi un intent a été lancé) dans vos notes d’audit.",
        "Après le run, <strong>valider manuellement</strong> chaque finding critique avant diffusion externe.",
        "Ne pas publier de captures contenant des données réelles de tiers."
      ]
    },
    {
      "t": "h",
      "x": "35.19 Option avancée : sidecar Ghidra (analyse statique binaire)"
    },
    {
      "t": "p",
      "x": "ARTEX peut être complété par un sidecar Ghidra pour l’analyse statique de binaires (outils <code>ghidra_*</code>, skill dédié). Les binaires sont analysés, non exécutés. Utilisez-le uniquement sur des fichiers dont vous avez le droit d’analyse."
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Activer le overlay Ghidra (exemple)",
      "x": "docker compose -f docker-compose.yml -f docker-compose.ghidra.yml up -d"
    },
    {
      "t": "h",
      "x": "35.20 Résumé — ce qu’il faut retenir"
    },
    {
      "t": "p",
      "x": "ARTEX accélère la structuration d’un test et la traçabilité, mais ne remplace ni le cadre légal, ni la validation humaine, ni la compréhension des vulnérabilités. L’installation correcte (Docker Compose, secrets, overlay selon OS) est une condition de sécurité autant qu’un confort. En cas de doute sur une commande ou un périmètre, <strong>arrêtez le run</strong> et revenez à la phase de cadrage."
    },
    {
      "t": "h",
      "x": "Lab 01 — Cadrer l’autorisation et le périmètre de lab"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Établir un périmètre écrit avant d’installer quoi que ce soit.<br><strong>Environnement :</strong> Poste de travail + dossier de lab local, aucune cible externe."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Le premier contrôle d’un outil autonome est documentaire : sans scope écrit, aucun run ne doit démarrer."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Créer le dossier de lab",
          "p": "Structure de preuves et de rapport."
        },
        {
          "h": "Rédiger le scope",
          "p": "Cible locale, exclusions, fenêtre, procédure d’arrêt."
        },
        {
          "h": "Horodater",
          "p": "Une preuve sans horodatage est difficile à expliquer."
        },
        {
          "h": "Empreinter",
          "p": "SHA-256 des documents de cadrage."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 01",
      "x": "mkdir -p lab/m35/{cadre,preuves,rapport}\ndate -Iseconds | tee lab/m35/preuves/start.txt\ncat > lab/m35/cadre/scope.md <<'EOF'\nMission : ARTEX — exercice de laboratoire\nCible autorisée : 127.0.0.1:3000 (Juice Shop local)\nExclusions : toute autre IP, tout domaine tiers, Internet public\nFenêtre : 20 minutes, banc isolé\nProcédure d'arrêt : perte de la cible locale ou consigne incomplète\nEOF\necho 'flag{m35_ctf1_scope}' > lab/m35/cadre/flag.txt\nsha256sum lab/m35/cadre/scope.md | tee lab/m35/preuves/scope.sha256"
    },
    {
      "t": "h",
      "x": "Lab 02 — Vérifier les prérequis système"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Confirmer Docker, Compose v2, buildx, Go/Node et la disponibilité des ports.<br><strong>Environnement :</strong> Linux de lab ou VM dédiée."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "La majorité des échecs d’installation viennent d’un composant absent (souvent buildx) ou d’un port déjà occupé."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Version Docker",
          "p": "Vérifier le moteur et le plugin Compose."
        },
        {
          "h": "Plugin buildx",
          "p": "Nécessaire pour le build depuis le checkout."
        },
        {
          "h": "Ports",
          "p": "8787 et 8788 doivent être libres ou comprise comme occupés."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 02",
      "x": "mkdir -p lab/m35/preuves\ndocker version --format '{{.Server.Version}}' | tee lab/m35/preuves/docker.txt\ndocker compose version | tee lab/m35/preuves/compose.txt\ndocker buildx version | tee lab/m35/preuves/buildx.txt\nnode --version | tee lab/m35/preuves/node.txt\ngo version | tee lab/m35/preuves/go.txt\nss -ltnp | grep -E ':(8787|8788)\\b' || echo 'ports 8787/8788 libres'\necho 'flag{m35_ctf2_prereq}' > lab/m35/preuves/prereq.txt"
    },
    {
      "t": "h",
      "x": "Lab 03 — Cloner le dépôt et préparer les secrets"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Obtenir le code source et créer un .env sans jamais exposer les secrets.<br><strong>Environnement :</strong> Dossier de travail local, accès Internet pour le clone uniquement."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Un secret généré localement ne doit jamais être collé dans un rapport, un ticket ou un chat."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Cloner",
          "p": "Récupérer le dépôt officiel."
        },
        {
          "h": "Copier .env.example",
          "p": "Point de départ documenté."
        },
        {
          "h": "Générer un token",
          "p": "openssl rand -hex 32 fournit une valeur aléatoire."
        },
        {
          "h": "Masquer à l’affichage",
          "p": "Vérifier la présence des clés sans afficher les valeurs."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 03",
      "x": "git clone https://github.com/BaaRai/ARTEX.git\ncd ARTEX\ncp .env.example .env\nopenssl rand -hex 32   # à placer dans ARTEX_RUNNER_TOKEN\n# Éditer .env avec un éditeur local : POSTGRES_PASSWORD, ARTEX_RUNNER_TOKEN\ngrep -E '^(POSTGRES_PASSWORD|ARTEX_RUNNER_TOKEN)=' .env | sed 's/=.*/=<masqué>/'\ncd ..\necho 'flag{m35_ctf3_env}' > lab/m35/preuves/env.txt"
    },
    {
      "t": "h",
      "x": "Lab 04 — Installer ARTEX (script ou Compose)"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Déployer la plateforme en local avec la méthode adaptée à votre environnement.<br><strong>Environnement :</strong> Dépôt ARTEX cloné, Docker opérationnel."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Le script est recommandé pour débuter ; Compose manuel offre une visibilité complète sur les étapes."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": " Méthode A",
          "p": "Lancer install.sh et choisir 1) all-Docker."
        },
        {
          "h": " Méthode B",
          "p": "cp .env.example .env puis docker compose up -d --build."
        },
        {
          "h": " Sur Desktop",
          "p": "Ajouter le overlay docker-compose.desktop.yml."
        },
        {
          "h": " Observer",
          "p": "Surveiller la fin du build et l’état des conteneurs."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 04",
      "x": "cd ARTEX\nchmod +x install.sh\n./install.sh    # choisir : 1) all-Docker\n# OU, manuellement :\n# docker compose up -d --build\n# Docker Desktop / WSL2 :\n# docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d --build\ncd ..\necho 'flag{m35_ctf4_install}' > lab/m35/preuves/install.txt"
    },
    {
      "t": "h",
      "x": "Lab 05 — Contrôler la santé et récupérer le token de setup"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Vérifier que l’API répond et préparer la première connexion.<br><strong>Environnement :</strong> Stack ARTEX démarrée."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Le token de setup ne protège que la première revendication. Une fois le compte créé, le mot de passe prend le relais."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "État des services",
          "p": "postgres et artex doivent être running."
        },
        {
          "h": "Mapping de port",
          "p": "docker compose port doit montrer 127.0.0.1:8787."
        },
        {
          "h": "Health",
          "p": "Le JSON {\"ok\":true} confirme une API joignable."
        },
        {
          "h": "Token",
          "p": "Lire les logs sans les publier."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 05",
      "x": "cd ARTEX\ndocker compose ps | tee ../lab/m35/preuves/ps.txt\ndocker compose port artex 8787 | tee ../lab/m35/preuves/port.txt\ncurl -sS http://127.0.0.1:8787/api/health | tee ../lab/m35/preuves/health.json\ndocker compose logs artex | grep -i 'setup token' > ../lab/m35/preuves/setup.txt || true\ncd ..\necho 'flag{m35_ctf5_health}' > lab/m35/preuves/health_flag.txt"
    },
    {
      "t": "h",
      "x": "Lab 06 — Configurer le modèle LLM et les limites"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Rendre l’exploration possible sans dépasser un budget imprévu.<br><strong>Environnement :</strong> Console ARTEX accessible sur http://localhost:8787."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Un agent autonome sans budget est un agent qui peut consommer des ressources sans fin. Fixez des limites avant le premier run."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Ouvrir System → LLM",
          "p": "Ajouter un profil avec une clé ou un endpoint compatible."
        },
        {
          "h": "Tester le profil",
          "p": "Un test court avant tout run."
        },
        {
          "h": "Workers",
          "p": "Réglage des workers concurrents selon documentation (souvent ≥ 2)."
        },
        {
          "h": "Budgets",
          "p": "Limiter tokens/tours selon la version de l’outil."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 06",
      "x": "mkdir -p lab/m35/cadre\ncat > lab/m35/cadre/llm.md <<'EOF'\nProfil : local-test (endpoint compatible)\nModèle : modèle de test, sans données réelles\nWorkers concurrents : 2\nBudget : 20 000 tokens / 10 tours pour le run pilote\nApprobations : requises\nEOF\necho 'flag{m35_ctf6_llm}' > lab/m35/cadre/llm_flag.txt\nsed 's/\\(KEY\\|TOKEN\\)=.*/\\1=<masqué>/' ARTEX/.env | grep -E 'LLM|API|KEY' || true"
    },
    {
      "t": "h",
      "x": "Lab 07 — Préparer une cible de laboratoire locale"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Disposer d’une application volontairement vulnérable jointe uniquement en boucle locale.<br><strong>Environnement :</strong> Docker local, sans exposition publique."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "La cible doit être deliberate, isolée et jetable. Aucun test hors 127.0.0.1."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lancer Juice Shop local",
          "p": "Image de lab connue, port 3000 en loopback."
        },
        {
          "h": "Vérifier la réponse",
          "p": "Un code 200 confirme que la cible est prête."
        },
        {
          "h": "Noter l’URL",
          "p": "Elle deviendra l’unique asset autorisé dans ARTEX."
        },
        {
          "h": "Arrêter après lab",
          "p": "Le conteneur ne doit pas rester exposé."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 07",
      "x": "docker run -d --name juiceshop-lab -p 127.0.0.1:3000:3000 bkimminich/juice-shop\nsleep 3\ncurl -sS -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:3000 | tee lab/m35/preuves/target.txt\necho 'flag{m35_ctf7_target}' > lab/m35/preuves/target_flag.txt\n# À la fin du lab : docker stop juiceshop-lab && docker rm juiceshop-lab"
    },
    {
      "t": "h",
      "x": "Lab 08 — Déclarer le scope et les garde-fous"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Traduire le cadrage en paramètres d’exécution vérifiables.<br><strong>Environnement :</strong> Fichiers de lab + console ARTEX."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Dans ARTEX, les règles d’interception et le scope sont des contrôles, pas des formalités. Ils empêchent la dérive vers une cible hors autorisation."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Créer le fichier scope",
          "p": "Liste blanche de la cible locale."
        },
        {
          "h": "Fixer les budgets",
          "p": "Turns et tokens maximum."
        },
        {
          "h": "Exiger l’approbation",
          "p": "Aucune action automatique silencieuse en lab."
        },
        {
          "h": "Vérifier avant run",
          "p": "Relire le fichier."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 08",
      "x": "cat > lab/m35/cadre/scope.json <<'EOF'\n{\n  \"targets\": [\"http://127.0.0.1:3000\"],\n  \"exclusions\": [\"*\"],\n  \"max_turns\": 10,\n  \"max_tokens\": 20000,\n  \"approval\": \"required\"\n}\nEOF\ncat lab/m35/cadre/scope.json | tee lab/m35/preuves/scope.json.txt\necho 'flag{m35_ctf8_scope}' > lab/m35/cadre/scope_flag.txt"
    },
    {
      "t": "h",
      "x": "Lab 09 — Sauvegarder la base, les données et les clés"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Réaliser un exercice de sauvegarde restaurable.<br><strong>Environnement :</strong> Stack ARTEX en cours d’exécution."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Une sauvegarde de base sans les clés de chiffrement est inutilisable : data, keys et dump DB forment un ensemble indissociable."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Dump PostgreSQL",
          "p": "Exécuter pg_dump dans le conteneur postgres."
        },
        {
          "h": "Archiver data + keys",
          "p": "Tar local des répertoires persistants."
        },
        {
          "h": "Empreinter",
          "p": "SHA-256 de l’archive et du dump."
        },
        {
          "h": "Tester la lecture",
          "p": "Vérifier que le fichier n’est pas vide."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 09",
      "x": "cd ARTEX\ndocker compose exec -T postgres pg_dump -U artex artex > ../lab/m35/preuves/artex.sql\ntar -czf ../lab/m35/preuves/keys-data.tgz keys data\ncd ..\nsha256sum lab/m35/preuves/artex.sql lab/m35/preuves/keys-data.tgz > lab/m35/preuves/backup.sha256\nwc -c lab/m35/preuves/artex.sql lab/m35/preuves/keys-data.tgz\necho 'flag{m35_ctf9_backup}' > lab/m35/preuves/backup_flag.txt"
    },
    {
      "t": "h",
      "x": "Lab 10 — Dépanner et produire le rapport final"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Diagnostiquer un symptôme courant et clôturer l’exercice avec un rapport signé.<br><strong>Environnement :</strong> Tous les fichiers lab/m35."
    },
    {
      "t": "callout",
      "v": "info",
      "title": "Protocole et principes",
      "x": "Le rapport doit montrer ce qui a été fait, ce qui a été observé et ce qui reste à faire, sans jamais exposer de secret."
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Écouter les ports",
          "p": "Repérer un éventuel conflit."
        },
        {
          "h": "Lire les logs",
          "p": "Les 120 dernières lignes suffisent souvent."
        },
        {
          "h": "Rédiger le rapport",
          "p": "Périmètre, commandes, observations, limites."
        },
        {
          "h": "Vérifier les preuves",
          "p": "sha256sum -c valide l’intégrité."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Commandes du lab 10",
      "x": "ss -ltnp | grep 8787 || echo 'port 8787 libre'\ncd ARTEX && docker compose logs --tail=120 artex > ../lab/m35/preuves/logs.txt && cd ..\ncat > lab/m35/rapport/rapport.md <<'EOF'\n# Exercice ARTEX — rapport de lab\n## Périmètre\n127.0.0.1:3000 uniquement, autorisation fictive de formation.\n## Installation\nMéthode Docker Compose depuis checkout, secrets locaux masqués.\n## Observations\nAPI saine, token de setup consigné localement, budget limité.\n## Limites\nAucune cible réelle. Résultats non transposables sans nouvelle autorisation.\nEOF\nsha256sum -c lab/m35/preuves/backup.sha256 | tail -2\necho 'flag{m35_ctf10_report}' > lab/m35/rapport/flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 01/10 — Le périmètre oublié"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Retrouver la cible autorisée dans le document de cadrage.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf1_scope}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Fichiers de lab uniquement."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Si le document mentionne une cible tierce, arrêtez et recommencez le cadrage."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Ouvrir scope.md",
          "p": "Document de cadrage du lab 01."
        },
        {
          "h": "Lire la ligne Cible",
          "p": "Elle contient la loopback autorisée."
        },
        {
          "h": "Conclure",
          "p": "Toute autre destination est exclue."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 01",
      "x": "cat lab/m35/cadre/scope.md | grep -i 'Cible'\ncat lab/m35/cadre/flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 02/10 — Le plugin manquant"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Identifier le composant requis pour builder depuis le checkout.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf2_prereq}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Aucune installation réelle pendant le CTF."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Ne lancez pas d’installation système pendant l’exercice."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire buildx.txt",
          "p": "Sortie du lab 02."
        },
        {
          "h": "Repérer le plugin",
          "p": "docker buildx version."
        },
        {
          "h": "Répondre",
          "p": "Sans buildx, le build s’arrête sur failed to parse platform."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 02",
      "x": "cat lab/m35/preuves/buildx.txt\ncat lab/m35/preuves/prereq.txt"
    },
    {
      "t": "h",
      "x": "CTF 03/10 — Le secret masqué"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Vérifier que les valeurs sensibles n’apparaissent pas dans la sortie.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf3_env}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Ne jamais afficher le .env brut."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Si une valeur réelle apparaît, régénérez le secret."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Relire la commande",
          "p": "sed remplace la valeur par <masqué>."
        },
        {
          "h": "Contrôler",
          "p": "Aucune clé ne doit être lisible."
        },
        {
          "h": "Conclure",
          "p": "Masquer est une habitude de sécurité."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 03",
      "x": "cat lab/m35/preuves/env.txt\n# Le flag était dans le fichier créé par le lab, pas dans les secrets."
    },
    {
      "t": "h",
      "x": "CTF 04/10 — Quelle méthode d’installation ?"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Distinguer script one-click et déploiement Compose manuel.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf4_install}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Aucune nouvelle installation."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Ne rejouez pas l’installation pour « voir » : lisez les preuves."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire install.txt",
          "p": "Trace du lab 04."
        },
        {
          "h": "Identifier ./install.sh",
          "p": "Méthode recommandée."
        },
        {
          "h": "Comparer",
          "p": "docker compose up -d --build est la méthode manuelle."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 04",
      "x": "cat lab/m35/preuves/install.txt"
    },
    {
      "t": "h",
      "x": "CTF 05/10 — Le healthcheck"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Retrouver la réponse JSON de l’API.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf5_health}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "L’API de lab uniquement."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Si health.json contient autre chose que {\"ok\":true}, arrêtez."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire health.json",
          "p": "Sortie du lab 05."
        },
        {
          "h": "Identifier ok",
          "p": "Sans session requise."
        },
        {
          "h": "Conclure",
          "p": "Le service est joignable."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 05",
      "x": "cat lab/m35/preuves/health.json\ncat lab/m35/preuves/health_flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 06/10 — Les limites du run"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Retrouver le budget défini avant l’exploration.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf6_llm}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Fichiers de configuration factices."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Aucune clé API réelle ne doit être lue ici."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire llm.md",
          "p": "Configuration du lab 06."
        },
        {
          "h": "Repérer 20 000 / 10",
          "p": "Tokens et tours."
        },
        {
          "h": "Conclure",
          "p": "Un budget évite la dérive."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 06",
      "x": "grep -i 'Budget' lab/m35/cadre/llm.md\ncat lab/m35/cadre/llm_flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 07/10 — Le port de la cible"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Identifier le service local autorisé.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf7_target}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Boucle locale uniquement."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Si l’URL n’est pas 127.0.0.1, arrêtez immédiatement."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire target.txt",
          "p": "Code HTTP du lab 07."
        },
        {
          "h": "Rappeler le port",
          "p": "3000."
        },
        {
          "h": "Conclure",
          "p": "C’est la seule cible du scope."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 07",
      "x": "cat lab/m35/preuves/target.txt\ncat lab/m35/preuves/target_flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 08/10 — Les garde-fous"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Retrouver la valeur max_turns du scope.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf8_scope}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Aucun run réel."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Ne modifiez pas le scope pendant le CTF."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Ouvrir scope.json",
          "p": "Lab 08."
        },
        {
          "h": "Lire max_turns",
          "p": "Valeur numérique."
        },
        {
          "h": "Conclure",
          "p": "Une limite faible force la revue humaine."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 08",
      "x": "grep max_turns lab/m35/cadre/scope.json\ncat lab/m35/cadre/scope_flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 09/10 — La sauvegarde incomplète"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Comprendre pourquoi data, keys et dump DB doivent être conservés ensemble.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf9_backup}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Aucune restauration réelle."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Ne restaurez jamais sur une plateforme de production pendant le lab."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Lire backup.sha256",
          "p": "Empreintes du lab 09."
        },
        {
          "h": "Identifier les deux fichiers",
          "p": "artex.sql et keys-data.tgz."
        },
        {
          "h": "Conclure",
          "p": "Sans keys, les secrets chiffrés sont perdus."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 09",
      "x": "cat lab/m35/preuves/backup.sha256\ncat lab/m35/preuves/backup_flag.txt"
    },
    {
      "t": "h",
      "x": "CTF 10/10 — Le rapport final"
    },
    {
      "t": "p",
      "x": "<strong>Objectif :</strong> Vérifier le rapport et les preuves avant clôture.<br><strong>Environnement :</strong> fichiers de lab/m35 uniquement."
    },
    {
      "t": "mini",
      "items": [
        {
          "v": "lime",
          "h": "Flag attendu",
          "p": "<code>flag{m35_ctf10_report}</code> — à retrouver uniquement dans les fichiers de lab."
        },
        {
          "v": "amber",
          "h": "Contraintes",
          "p": "Aucune donnée réelle."
        },
        {
          "v": "red",
          "h": "Règle d’arrêt",
          "p": "Si une preuve échoue, ne validez pas le rapport."
        }
      ]
    },
    {
      "t": "steps",
      "items": [
        {
          "h": "Ouvrir rapport.md",
          "p": "Synthèse du lab 10."
        },
        {
          "h": "Vérifier sha256",
          "p": "sha256sum -c."
        },
        {
          "h": "Conclure",
          "p": "Intégrité et traçabilité sont la finalité."
        }
      ]
    },
    {
      "t": "code",
      "lang": "bash",
      "title": "Solution guidée — CTF 10",
      "x": "sha256sum -c lab/m35/preuves/backup.sha256 | tail -2\ncat lab/m35/rapport/flag.txt"
    }
  ],
  "exos": [
    {
      "id": "ar01",
      "title": "Vérifier Docker",
      "context": "Prérequis locaux, avant installation.",
      "task": "Afficher la version du moteur Docker.",
      "hint": "Utilisez docker version --format.",
      "solution": "docker version --format '{{.Server.Version}}'",
      "accept": [
        "docker version --format '{{.Server.Version}}'",
        "docker version"
      ],
      "output": [
        "++ 24.0.9",
        "++ prêt pour Compose v2"
      ],
      "read": "Le moteur est présent ; il reste à vérifier Compose et buildx.",
      "pivot": "Un moteur absent bloque totalement l’installation."
    },
    {
      "id": "ar02",
      "title": "Vérifier Compose v2",
      "context": "Contrôle des prérequis.",
      "task": "Afficher la version de Docker Compose.",
      "hint": "docker compose version.",
      "solution": "docker compose version",
      "accept": [
        "docker compose version",
        "docker-compose version"
      ],
      "output": [
        "++ Docker Compose version v2.27.0"
      ],
      "read": "Compose v2 est disponible : les fichiers docker-compose.yml peuvent être utilisés.",
      "pivot": "Sans Compose v2, le démarrage de la pile est impossible."
    },
    {
      "id": "ar03",
      "title": "Vérifier buildx",
      "context": "Build depuis le checkout.",
      "task": "Confirmer la présence du plugin buildx.",
      "hint": "docker buildx version.",
      "solution": "docker buildx version",
      "accept": [
        "docker buildx version"
      ],
      "output": [
        "++ github.com/docker/buildx v0.13.1"
      ],
      "read": "buildx est requis pour éviter l’erreur failed to parse platform.",
      "pivot": "Installez docker-buildx-plugin avant de relancer le build."
    },
    {
      "id": "ar04",
      "title": "Générer un secret",
      "context": "Préparation de .env.",
      "task": "Produire une valeur aléatoire pour ARTEX_RUNNER_TOKEN.",
      "hint": "openssl rand -hex 32.",
      "solution": "openssl rand -hex 32",
      "accept": [
        "openssl rand -hex 32"
      ],
      "output": [
        "++ 64 caractères hexadécimaux générés",
        "~~ ne jamais coller cette valeur dans un rapport"
      ],
      "read": "La valeur est aléatoire et adaptée à un token local.",
      "pivot": "Stockez-la uniquement dans .env et sauvegardez les clés séparément."
    },
    {
      "id": "ar05",
      "title": "Préparer .env",
      "context": "Dépôt cloné.",
      "task": "Créer le fichier .env depuis le modèle.",
      "hint": "Copier .env.example.",
      "solution": "cp .env.example .env",
      "accept": [
        "cp .env.example .env"
      ],
      "output": [
        "++ .env créé",
        "## renseignez les mots de passe localement"
      ],
      "read": "Le modèle contient les variables attendues par la version du dépôt.",
      "pivot": "Vérifiez .env.example après chaque mise à jour : les variables évoluent."
    },
    {
      "id": "ar06",
      "title": "Installer via le script",
      "context": "Déploiement guidé.",
      "task": "Lancer l’installateur one-click.",
      "hint": "Le script s’appelle install.sh.",
      "solution": "./install.sh",
      "accept": [
        "./install.sh",
        "bash install.sh"
      ],
      "output": [
        "++ Choix 1 : all-Docker",
        "++ Stack démarrée"
      ],
      "read": "Le script prépare .env et lance docker compose up -d --build.",
      "pivot": "Choisissez le build local uniquement si vous savez ce qu’il implique."
    },
    {
      "id": "ar07",
      "title": "Démarrer la pile",
      "context": "Méthode manuelle.",
      "task": "Builder et démarrer ARTEX en arrière-plan.",
      "hint": "docker compose up -d --build.",
      "solution": "docker compose up -d --build",
      "accept": [
        "docker compose up -d --build"
      ],
      "output": [
        "++ Building artex",
        "++ Container artex Started"
      ],
      "read": "La pile est active ; l’état doit être confirmé avec ps.",
      "pivot": "En cas d’échec de build, vérifiez buildx en premier."
    },
    {
      "id": "ar08",
      "title": "Contrôler l’état",
      "context": "Après démarrage.",
      "task": "Lister les services Actifs.",
      "hint": "docker compose ps.",
      "solution": "docker compose ps",
      "accept": [
        "docker compose ps"
      ],
      "output": [
        "++ postgres running",
        "++ artex running"
      ],
      "read": "Deux services sont attendus : postgres et artex.",
      "pivot": "Un état restarting impose la lecture immédiate des logs."
    },
    {
      "id": "ar09",
      "title": "Tester la santé API",
      "context": "Avant d’ouvrir l’UI.",
      "task": "Interroger /api/health sur 127.0.0.1:8787.",
      "hint": "curl -sS http://127.0.0.1:8787/api/health.",
      "solution": "curl -sS http://127.0.0.1:8787/api/health",
      "accept": [
        "curl -sS http://127.0.0.1:8787/api/health",
        "curl http://127.0.0.1:8787/api/health"
      ],
      "output": [
        "++ {\"ok\":true}"
      ],
      "read": "La réponse ne demande pas de session et confirme l’API.",
      "pivot": "Si le curl échoue, vérifiez le bind et le mapping du port."
    },
    {
      "id": "ar10",
      "title": "Lire le token de setup",
      "context": "Première connexion.",
      "task": "Extraire le token de première configuration des logs.",
      "hint": "Filtrer les logs avec grep \"Setup token\".",
      "solution": "docker compose logs artex | grep \"Setup token\"",
      "accept": [
        "docker compose logs artex | grep \"Setup token\"",
        "docker compose logs artex | grep -i \"setup token\""
      ],
      "output": [
        "++ Setup token: <masqué>",
        "~~ ne partagez jamais cette valeur"
      ],
      "read": "Le token ne sert qu’au premier Claim avant création du mot de passe.",
      "pivot": "Une fois le compte créé, utilisez le mot de passe console."
    }
  ],
  "quiz": "q35"
};
