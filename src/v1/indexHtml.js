/**
 * Minimal HTML5 shell integrating Bootstrap 5 CSS/JS, Popper, Bootstrap Icons,
 * and KeshavSoft's json-renderers-build-simple CDN.
 */
export function getIndexHtml({ title = "KeshavSoft App" } = {}) {
    return `<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
</head>

<body class="bg-light">
    <main id="app" class="container py-4"></main>

    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js"></script>
    <script type="module" src="https://keshavsoft.github.io/json-renderers-build-simple/dist/v5/min.js"></script>
    <script type="module" src="./app.js"></script>
</body>

</html>
`;
}
