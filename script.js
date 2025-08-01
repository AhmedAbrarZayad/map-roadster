console.log('WebGL support:', !!window.WebGLRenderingContext && !!document.createElement('canvas').getContext('webgl'));
console.log('script.js loaded');
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded');
    if (typeof maplibregl === 'undefined') {
        console.error('MapLibre GL library not loaded');
        return;
    }
    console.log('MapLibre GL loaded, initializing map');

    const map = new maplibregl.Map({
        container: 'map',
        style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=uSZHAA0ZFcoLru0ECNJq',
        center: [90.4125, 23.8103],
        zoom: 13
    }).on('load', () => {
        console.log('Map loaded successfully');
        const marker = new maplibregl.Marker({ color: 'red' })
            .setLngLat([90.4125, 23.8103])
            .addTo(map);
        console.log('Marker added');
    }).on('error', (e) => {
        console.error('Map error:', e.error || e.message);
    }).on('styleload', () => {
        console.log('Style loaded');
    });

    if (!map) {
        console.error('Map initialization failed');
    }
});