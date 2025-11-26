// Calculate 60-day window starting 24/11/2025
const startDate = new Date('2025-11-24T00:00:00');
const totalDays = 60;
const endDate = new Date(startDate.getTime());
endDate.setDate(endDate.getDate() + totalDays);

function daysBetween(a, b) {
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor((b - a) / msPerDay);
}

function clampDate(d, min, max) {
    if (d < min) return new Date(min.getTime());
    if (d > max) return new Date(max.getTime());
    return d;
}

function formatDate(d) {
    try { return d.toLocaleDateString(); } catch (e) { return d.toISOString().slice(0, 10); }
}

function render() {
    const now = new Date();
    const clampedNow = clampDate(now, startDate, endDate);

    const elapsed = Math.max(0, daysBetween(startDate, clampedNow));
    const remaining = Math.max(0, totalDays - elapsed);
    const percent = Math.round((elapsed / totalDays) * 10000) / 100; // two decimals

    const summaryEl = document.getElementById('summary');
    summaryEl.innerHTML = `
    <p><strong>Start:</strong> ${formatDate(startDate)}</p>
    <p><strong>End:</strong> ${formatDate(endDate)}</p>
    <p><strong>Elapsed days:</strong> ${elapsed}</p>
    <p><strong>Remaining days:</strong> ${remaining}</p>
    <p><strong>Percent complete:</strong> ${percent}%</p>
  `;

    // Draw pie chart
    const ctx = document.getElementById('pieChart').getContext('2d');
    // Destroy previous chart if exists (helps when re-rendering)
    if (window._pieChart) window._pieChart.destroy();

    window._pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Elapsed', 'Remaining'],
            datasets: [{
                data: [elapsed, remaining],
                backgroundColor: ['#4caf50', '#e0e0e0'],
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

// Initial render
document.addEventListener('DOMContentLoaded', render);
