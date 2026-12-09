const bot = "6.6.6.6";
export const logs = [
  "1.1.1.1 GET /home 200",
  "2.2.2.2 POST /login 200",
  ...Array(6).fill(`${bot} POST /login 401`),
  `${bot} GET /item?id=1%27%20OR%20%271%27=%271 200`,
  `${bot} GET /files/..%2f..%2fetc/passwd 403`,
  ...["/admin", "/.env", "/backup.zip", "/wp-login.php"]
    .map((p) => `3.3.3.3 GET ${p} 404`),
  "1.1.1.1 GET /cart 200",
];
