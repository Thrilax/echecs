# Revue d'échecs, version téléphone

Une page web qui s'installe sur l'écran d'accueil (Chrome : menu, puis « Installer l'application »).
Elle récupère les parties publiques d'un pseudo chess.com, les analyse sur le téléphone avec Stockfish 19 et les commente.

Rien n'est envoyé à un serveur : parties, analyses et réglages restent dans le navigateur du téléphone.
Vider les données du navigateur les efface. Une sauvegarde s'exporte dans Plus, Réglages, Tes données.

Licence : GPL-3.0 (LICENSE). Briques : stockfish.js et chessground (GPL), chess.js (BSD), fzstd (MIT), réseaux Maia (CSSLab), ouvertures et puzzles Lichess (CC0).

Sources du moteur : https://github.com/nmrugg/stockfish.js (19.0.1) et https://github.com/official-stockfish/Stockfish
