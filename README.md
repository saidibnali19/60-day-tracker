# 60-Day Progress Pie Chart

This is a small static page that visualizes a 60-day period starting on **24/11/2025** using a pie chart and a short textual summary.

How it works:

-   The page calculates a 60-day window starting at `2025-11-24` and ending 60 days later.
-   The chart shows elapsed vs remaining days as of the browser's current date/time.

To open locally:

1. Open `index.html` in your browser (double-click or use "Open File").
2. Or run a simple static server (recommended) from the project folder. Example using PowerShell's built-in server with Python:

```powershell
# from project root
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Notes:

-   The page uses Chart.js via CDN, no build step required.
-   Dates are displayed in the browser's locale.
