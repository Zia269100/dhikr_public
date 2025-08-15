// Element where we'll display the global count
const globalCountEl = document.getElementById('global-count');

// Fetch the total dhikr count from backend
async function fetchGlobalCount() {
    try {
        const res = await fetch('/api/total');
        const data = await res.json();

        if (res.ok) {
            // Format with commas (e.g., 1,234,567)
            globalCountEl.textContent = data.total.toLocaleString();
        } else {
            globalCountEl.textContent = "Error loading count";
        }
    } catch (err) {
        console.error(err);
        globalCountEl.textContent = "Server error";
    }
}

// Call it on page load
fetchGlobalCount();

// Optional: auto-refresh every 30 seconds
setInterval(fetchGlobalCount, 30000);
