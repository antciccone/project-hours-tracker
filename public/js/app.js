document.addEventListener('DOMContentLoaded', function() {
    // Show content after loading delay
    setTimeout(() => {
        const loadingElement = document.getElementById('loading');
        const contentElement = document.getElementById('content');
        
        if (loadingElement && contentElement) {
            loadingElement.classList.add('hidden');
            contentElement.classList.remove('hidden');
            contentElement.classList.add('fade-in');
        }
        
        // Update timestamp
        updateTimestamp();
    }, 2000);
});

function updateTimestamp() {
    const timestampElement = document.getElementById('last-updated');
    if (timestampElement) {
        const now = new Date();
        const timeString = now.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }) + ' at ' + now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        timestampElement.textContent = 'Last updated: ' + timeString;
    }
}  
