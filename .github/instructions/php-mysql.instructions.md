---
applyTo: "**/*.php,**/*.sql"
---

# PHP and MySQL

## Every PHP file
- `declare(strict_types=1);` at the top.
- Typed parameters, return types and properties.
- No closing `?>` tag in files that contain only PHP.
- Errors: `display_errors` off in production, errors logged. Users see a friendly message, never a stack trace or SQL error.
- Config and secrets come from environment variables or a config file **outside the web root**, never from code committed to git.

## Database
- PDO with `ERRMODE_EXCEPTION`, `EMULATE_PREPARES` off, `utf8mb4` charset, and a default fetch mode of `FETCH_ASSOC`.
- Every query with a variable uses a prepared statement with bound parameters. No exceptions, including `ORDER BY` and `LIMIT`: map those to a fixed list of allowed values.
- Wrap multi-step writes (a booking plus its payment row) in a transaction.
- No queries inside loops over results (N+1). Fetch with a `JOIN` or an `IN (...)` list of bound parameters.

```php
// Database connection: exceptions on, real prepared statements, utf8mb4
$pdo = new PDO($dsn, $user, $pass, [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_EMULATE_PREPARES   => false,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

// Sort column from a fixed list, never from the request directly
$allowedSorts = ['price', 'name', 'rating'];
$sort = in_array($_GET['sort'] ?? '', $allowedSorts, true) ? $_GET['sort'] : 'price';
$stmt = $pdo->prepare("SELECT id, name, price FROM rooms WHERE capacity >= :guests ORDER BY $sort");
$stmt->execute(['guests' => (int) ($_GET['guests'] ?? 1)]);
```

## Output
- Escape every value written into HTML: `htmlspecialchars($value, ENT_QUOTES, 'UTF-8')`, wrapped in a short helper like `e()`.
- Values in URLs use `rawurlencode()`. Values in JavaScript use `json_encode($value, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT)`.
- Send `Content-Type` with `charset=utf-8`.

## Input
- Read input with `filter_input()` or explicit checks, validate type, length and range, and reject bad input with a clear message.
- Never `extract($_POST)`, `eval()`, or variable variables built from input.
- File uploads: check `UPLOAD_ERR_OK`, size limits, the real MIME type with `finfo`, give the file a random name, and store it outside the web root.

## Sessions and auth
- `session_regenerate_id(true)` after login and privilege changes.
- Session cookie flags: `Secure`, `HttpOnly`, `SameSite=Lax`.
- Passwords: `password_hash($pw, PASSWORD_DEFAULT)` and `password_verify()`. Re-hash with `password_needs_rehash()`.
- Every state-changing request (POST, PUT, DELETE) checks a CSRF token with `hash_equals()`.
- Check authorisation on the server for every protected action. A hidden button isn't access control.
- Rate-limit login, contact and booking forms.

## Email and forms
- Contact and booking forms validate on the server even when the browser validates too.
- Never put user input into mail headers without stripping line breaks.

## Structure
- Separate logic from templates: a controller or handler prepares data, a template only prints it.
- One function per job, with a comment at the top saying what it does.
