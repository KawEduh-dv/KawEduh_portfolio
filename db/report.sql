SELECT kind, SUM(count) AS total
FROM metrics
WHERE day >= date('now', '-29 days')
GROUP BY kind ORDER BY kind;

SELECT item AS page, SUM(count) AS views
FROM metrics
WHERE kind = 'page' AND day >= date('now', '-29 days')
GROUP BY item ORDER BY views DESC LIMIT 20;

SELECT item AS file_or_listing, SUM(count) AS clicks
FROM metrics
WHERE kind = 'file' AND day >= date('now', '-29 days')
GROUP BY item ORDER BY clicks DESC LIMIT 20;
