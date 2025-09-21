// Advanced Browser Fingerprinting
function generateFingerprint() {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    const data = {
        userAgent: navigator.userAgent,
        screen: `${window.screen.width}x${window.screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        plugins: Array.from(navigator.plugins).map(p => p.name),
        canvas: canvas.toDataURL(),
        webgl: gl ? {
            vendor: gl.getParameter(gl.VENDOR),
            renderer: gl.getParameter(gl.RENDERER)
        } : null,
        audioContext: new (window.AudioContext || window.webkitAudioContext)().destination.maxChannelCount,
        touchSupport: 'ontouchstart' in window
    };
    return btoa(JSON.stringify(data));
}

// Form handling with realistic delays
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add fingerprint to form
            const fpInput = document.createElement('input');
            fpInput.type = 'hidden';
            fpInput.name = 'fingerprint';
            fpInput.value = generateFingerprint();
            form.appendChild(fpInput);
            
            // Simulate network delay
            const submitBtn = form.querySelector('[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
            
            setTimeout(() => {
                form.submit();
            }, 1500 + Math.random() * 1000);
        });
    });
});