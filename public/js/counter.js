let count = 0;

const display = document.getElementById('count-display');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');
const saveBtn = document.getElementById('save-btn');

// Increment count
incrementBtn.addEventListener('click', () => {
    count++;
    display.textContent = count;
});

// Reset count
resetBtn.addEventListener('click', () => {
    count = 0;
    display.textContent = count;
});

// Save count to backend
saveBtn.addEventListener('click', async () => {
    if (count === 0) {
        alert("Please recite at least once before saving.");
        return;
    }

    try {
        const res = await fetch('/api/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ count })
        });
        const data = await res.json();

        if (res.ok) {
            alert(`Alhamdulillah! Your ${count} dhikr has been added to the global count.`);
            count = 0;
            display.textContent = count;
        } else {
            alert("Error saving dhikr: " + data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Server error. Please try again.");
    }
});
