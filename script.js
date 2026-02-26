/**
 * SunsetCalc - Sunrise & Sunset Calculator
 * Calculates approximate sunrise/sunset times based on location and date
 */

// Major cities database with approximate coordinates
const citiesDB = {
    'beijing': { lat: 39.9042, lng: 116.4074, timezone: 8 },
    'shanghai': { lat: 31.2304, lng: 121.4737, timezone: 8 },
    'tokyo': { lat: 35.6762, lng: 139.6503, timezone: 9 },
    'new york': { lat: 40.7128, lng: -74.0060, timezone: -5 },
    'london': { lat: 51.5074, lng: -0.1278, timezone: 0 },
    'paris': { lat: 48.8566, lng: 2.3522, timezone: 1 },
    'sydney': { lat: -33.8688, lng: 151.2093, timezone: 10 },
    'dubai': { lat: 25.2048, lng: 55.2708, timezone: 4 },
    'singapore': { lat: 1.3521, lng: 103.8198, timezone: 8 },
    'los angeles': { lat: 34.0522, lng: -118.2437, timezone: -8 },
    'chicago': { lat: 41.8781, lng: -87.6298, timezone: -6 },
    'san francisco': { lat: 37.7749, lng: -122.4194, timezone: -8 },
    'mumbai': { lat: 19.0760, lng: 72.8777, timezone: 5.5 },
    'delhi': { lat: 28.7041, lng: 77.1025, timezone: 5.5 },
    'moscow': { lat: 55.7558, lng: 37.6173, timezone: 3 },
    'berlin': { lat: 52.5200, lng: 13.4050, timezone: 1 },
    'rome': { lat: 41.9028, lng: 12.4964, timezone: 1 },
    'madrid': { lat: 40.4168, lng: -3.7038, timezone: 1 },
    'toronto': { lat: 43.6532, lng: -79.3832, timezone: -5 },
    'vancouver': { lat: 49.2827, lng: -123.1207, timezone: -8 },
    'mexico city': { lat: 19.4326, lng: -99.1332, timezone: -6 },
    'sao paulo': { lat: -23.5505, lng: -46.6333, timezone: -3 },
    'buenos aires': { lat: -34.6037, lng: -58.3816, timezone: -3 },
    'cairo': { lat: 30.0444, lng: 31.2357, timezone: 2 },
    'johannesburg': { lat: -26.2041, lng: 28.0473, timezone: 2 },
    'istanbul': { lat: 41.0082, lng: 28.9784, timezone: 3 },
    'bangkok': { lat: 13.7563, lng: 100.5018, timezone: 7 },
    'jakarta': { lat: -6.2088, lng: 106.8456, timezone: 7 },
    'seoul': { lat: 37.5665, lng: 126.9780, timezone: 9 },
    'hong kong': { lat: 22.3193, lng: 114.1694, timezone: 8 },
    'taipei': { lat: 25.0330, lng: 121.5654, timezone: 8 },
    'kuala lumpur': { lat: 3.1390, lng: 101.6869, timezone: 8 },
    'manila': { lat: 14.5995, lng: 120.9842, timezone: 8 },
    'ho chi minh city': { lat: 10.8231, lng: 106.6297, timezone: 7 },
    'hanoi': { lat: 21.0278, lng: 105.8342, timezone: 7 },
    'mumbai': { lat: 19.0760, lng: 72.8777, timezone: 5.5 },
    'karachi': { lat: 24.8607, lng: 67.0011, timezone: 5 },
    'lagos': { lat: 6.5244, lng: 3.3792, timezone: 1 },
    'nairobi': { lat: -1.2921, lng: 36.8219, timezone: 3 },
    'casablanca': { lat: 33.5731, lng: -7.5898, timezone: 1 },
    'tel aviv': { lat: 32.0853, lng: 34.7818, timezone: 2 },
    'tehran': { lat: 35.6892, lng: 51.3890, timezone: 3.5 },
    'baghdad': { lat: 33.3152, lng: 44.3661, timezone: 3 },
    'riyadh': { lat: 24.7136, lng: 46.6753, timezone: 3 },
    'athens': { lat: 37.9838, lng: 23.7275, timezone: 2 },
    'vienna': { lat: 48.2082, lng: 16.3738, timezone: 1 },
    'amsterdam': { lat: 52.3676, lng: 4.9041, timezone: 1 },
    'brussels': { lat: 50.8503, lng: 4.3517, timezone: 1 },
    'zurich': { lat: 47.3769, lng: 8.5417, timezone: 1 },
    'stockholm': { lat: 59.3293, lng: 18.0686, timezone: 1 },
    'oslo': { lat: 59.9139, lng: 10.7522, timezone: 1 },
    'copenhagen': { lat: 55.6761, lng: 12.5683, timezone: 1 },
    'helsinki': { lat: 60.1699, lng: 24.9384, timezone: 2 },
    'warsaw': { lat: 52.2297, lng: 21.0122, timezone: 1 },
    'prague': { lat: 50.0755, lng: 14.4378, timezone: 1 },
    'budapest': { lat: 47.4979, lng: 19.0402, timezone: 1 },
    'lisbon': { lat: 38.7223, lng: -9.1393, timezone: 0 },
    'dublin': { lat: 53.3498, lng: -6.2603, timezone: 0 },
    'edinburgh': { lat: 55.9533, lng: -3.1883, timezone: 0 },
    'manchester': { lat: 53.4808, lng: -2.2426, timezone: 0 },
    'birmingham': { lat: 52.4862, lng: -1.8904, timezone: 0 },
    'miami': { lat: 25.7617, lng: -80.1918, timezone: -5 },
    'boston': { lat: 42.3601, lng: -71.0589, timezone: -5 },
    'seattle': { lat: 47.6062, lng: -122.3321, timezone: -8 },
    'denver': { lat: 39.7392, lng: -104.9903, timezone: -7 },
    'phoenix': { lat: 33.4484, lng: -112.0740, timezone: -7 },
    'las vegas': { lat: 36.1699, lng: -115.1398, timezone: -8 },
    'honolulu': { lat: 21.3099, lng: -157.8581, timezone: -10 },
    'anchorage': { lat: 61.2181, lng: -149.9003, timezone: -9 },
    'auckland': { lat: -36.8485, lng: 174.7633, timezone: 12 },
    'melbourne': { lat: -37.8136, lng: 144.9631, timezone: 10 },
    'brisbane': { lat: -27.4698, lng: 153.0251, timezone: 10 },
    'perth': { lat: -31.9505, lng: 115.8605, timezone: 8 },
    'adelaide': { lat: -34.9285, lng: 138.6007, timezone: 9.5 },
    'guangzhou': { lat: 23.1291, lng: 113.2644, timezone: 8 },
    'shenzhen': { lat: 22.5431, lng: 114.0579, timezone: 8 },
    'chengdu': { lat: 30.5728, lng: 104.0668, timezone: 8 },
    'hangzhou': { lat: 30.2741, lng: 120.1551, timezone: 8 },
    'wuhan': { lat: 30.5928, lng: 114.3055, timezone: 8 },
    'xian': { lat: 34.3416, lng: 108.9398, timezone: 8 },
    'nanjing': { lat: 32.0603, lng: 118.7969, timezone: 8 },
    'tianjin': { lat: 39.0842, lng: 117.2009, timezone: 8 },
    'chongqing': { lat: 29.5628, lng: 106.5528, timezone: 8 },
    'suzhou': { lat: 31.2989, lng: 120.5853, timezone: 8 },
    'qingdao': { lat: 36.0671, lng: 120.3826, timezone: 8 },
    'dalian': { lat: 38.9140, lng: 121.6147, timezone: 8 },
    'shenyang': { lat: 41.8057, lng: 123.4315, timezone: 8 },
    'harbin': { lat: 45.8038, lng: 126.5349, timezone: 8 },
    'kunming': { lat: 24.8801, lng: 102.8329, timezone: 8 },
    'changsha': { lat: 28.2282, lng: 112.9388, timezone: 8 },
    'zhengzhou': { lat: 34.7466, lng: 113.6253, timezone: 8 },
    'fuzhou': { lat: 26.0745, lng: 119.2965, timezone: 8 },
    'xiamen': { lat: 24.4798, lng: 118.0894, timezone: 8 },
    'ningbo': { lat: 29.8683, lng: 121.5440, timezone: 8 },
    'wuxi': { lat: 31.4912, lng: 120.3119, timezone: 8 },
    'jinan': { lat: 36.6512, lng: 117.1201, timezone: 8 },
    'hefei': { lat: 31.8206, lng: 117.2272, timezone: 8 },
    'nanchang': { lat: 28.6820, lng: 115.8579, timezone: 8 },
    'guiyang': { lat: 26.6470, lng: 106.6302, timezone: 8 },
    'lanzhou': { lat: 36.0611, lng: 103.8343, timezone: 8 },
    'taiyuan': { lat: 37.8706, lng: 112.5489, timezone: 8 },
    'shijiazhuang': { lat: 38.0428, lng: 114.5149, timezone: 8 },
    'haikou': { lat: 20.0440, lng: 110.1999, timezone: 8 },
    'nanning': { lat: 22.8170, lng: 108.3665, timezone: 8 },
    'urumqi': { lat: 43.8256, lng: 87.6168, timezone: 6 },
    'lhasa': { lat: 29.6500, lng: 91.1000, timezone: 6 },
    'yinchuan': { lat: 38.4872, lng: 106.2309, timezone: 8 },
    'xining': { lat: 36.6171, lng: 101.7782, timezone: 8 },
    'hohhot': { lat: 40.8414, lng: 111.7519, timezone: 8 }
};

// DOM Elements
const locationInput = document.getElementById('location');
const dateInput = document.getElementById('date');
const calculateBtn = document.getElementById('calculate-btn');
const resultsSection = document.getElementById('results');
const loadingSection = document.getElementById('loading');
const suggestionsDiv = document.getElementById('location-suggestions');

// Set default date to today
dateInput.valueAsDate = new Date();

// Event Listeners
calculateBtn.addEventListener('click', handleCalculate);
locationInput.addEventListener('input', handleInput);
locationInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        suggestionsDiv.classList.remove('active');
        handleCalculate();
    }
});

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.input-group')) {
        suggestionsDiv.classList.remove('active');
    }
});

function handleInput(e) {
    const value = e.target.value.toLowerCase().trim();
    if (value.length < 2) {
        suggestionsDiv.classList.remove('active');
        return;
    }

    const matches = Object.keys(citiesDB).filter(city => 
        city.includes(value)
    ).slice(0, 5);

    if (matches.length > 0) {
        suggestionsDiv.innerHTML = matches.map(city => 
            `<div class="suggestion-item" data-city="${city}">${capitalizeWords(city)}</div>`
        ).join('');
        suggestionsDiv.classList.add('active');

        // Add click handlers to suggestions
        suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                locationInput.value = capitalizeWords(item.dataset.city);
                suggestionsDiv.classList.remove('active');
            });
        });
    } else {
        suggestionsDiv.classList.remove('active');
    }
}

function capitalizeWords(str) {
    return str.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

async function handleCalculate() {
    const location = locationInput.value.trim();
    const date = dateInput.value;

    if (!location) {
        showError('Please enter a location');
        return;
    }

    if (!date) {
        showError('Please select a date');
        return;
    }

    // Show loading
    resultsSection.classList.add('hidden');
    loadingSection.classList.remove('hidden');

    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Calculate times
    const result = calculateSunTimes(location, date);

    if (result) {
        displayResults(result);
        loadingSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
    } else {
        loadingSection.classList.add('hidden');
        showError('Location not found. Try a major city name.');
    }
}

function calculateSunTimes(location, dateStr) {
    // Find city in database
    const cityKey = Object.keys(citiesDB).find(key => 
        key === location.toLowerCase() || 
        key.includes(location.toLowerCase()) ||
        location.toLowerCase().includes(key)
    );

    if (!cityKey) {
        // Default to Beijing if not found (for demo purposes)
        return calculateForLocation(citiesDB['beijing'], location, dateStr);
    }

    return calculateForLocation(citiesDB[cityKey], capitalizeWords(cityKey), dateStr);
}

function calculateForLocation(coords, locationName, dateStr) {
    const date = new Date(dateStr);
    const lat = coords.lat;
    const lng = coords.lng;
    const timezone = coords.timezone;

    // Calculate day of year
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    // Calculate sunrise/sunset using simplified algorithm
    const times = getSunriseSunset(lat, lng, date, timezone);

    return {
        location: locationName,
        date: date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }),
        sunrise: times.sunrise,
        sunset: times.sunset,
        solarNoon: times.solarNoon,
        dayLength: times.dayLength,
        civilTwilightAm: times.civilTwilightAm,
        civilTwilightPm: times.civilTwilightPm,
        lat: lat
    };
}

function getSunriseSunset(lat, lng, date, timezone) {
    // Simplified sunrise/sunset calculation
    // This is a basic approximation - real calculations are more complex
    
    const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    
    // Calculate approximate sunrise/sunset based on latitude and day of year
    // Using a simplified model
    const P = Math.asin(0.39795 * Math.cos(0.2163108 + 2 * Math.atan(0.9671396 * Math.tan(0.00860 * (dayOfYear - 186)))));
    
    // Sunrise equation
    const sunriseHourAngle = Math.acos(
        (Math.cos(0.8333 * Math.PI / 180) / (Math.cos(lat * Math.PI / 180) * Math.cos(P))) - 
        Math.tan(lat * Math.PI / 180) * Math.tan(P)
    );
    
    // Convert to hours
    const lngHour = lng / 15;
    const sunriseUTC = 12 - (sunriseHourAngle * 180 / Math.PI) / 15 - lngHour;
    const sunsetUTC = 12 + (sunriseHourAngle * 180 / Math.PI) / 15 - lngHour;
    
    // Adjust for timezone
    const sunriseLocal = sunriseUTC + timezone;
    const sunsetLocal = sunsetUTC + timezone;
    
    // Calculate solar noon
    const solarNoonLocal = 12 + (timezone - lngHour);
    
    // Calculate civil twilight (sun 6 degrees below horizon)
    const civilTwilightAngle = Math.acos(
        (Math.cos(96 * Math.PI / 180) / (Math.cos(lat * Math.PI / 180) * Math.cos(P))) - 
        Math.tan(lat * Math.PI / 180) * Math.tan(P)
    );
    const civilTwilightAmUTC = 12 - (civilTwilightAngle * 180 / Math.PI) / 15 - lngHour;
    const civilTwilightPmUTC = 12 + (civilTwilightAngle * 180 / Math.PI) / 15 - lngHour;
    
    // Format times
    const formatTime = (decimalHours) => {
        // Normalize to 0-24 range
        let hours = Math.floor(decimalHours);
        let minutes = Math.round((decimalHours - hours) * 60);
        
        while (hours < 0) hours += 24;
        while (hours >= 24) hours -= 24;
        
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    };
    
    const sunriseTime = formatTime(sunriseLocal);
    const sunsetTime = formatTime(sunsetLocal);
    const solarNoonTime = formatTime(solarNoonLocal);
    const civilTwilightAm = formatTime(civilTwilightAmUTC + timezone);
    const civilTwilightPm = formatTime(civilTwilightPmUTC + timezone);
    
    // Calculate day length
    let dayLengthHours = sunsetLocal - sunriseLocal;
    if (dayLengthHours < 0) dayLengthHours += 24;
    const dayLengthH = Math.floor(dayLengthHours);
    const dayLengthM = Math.round((dayLengthHours - dayLengthH) * 60);
    
    return {
        sunrise: sunriseTime,
        sunset: sunsetTime,
        solarNoon: solarNoonTime,
        dayLength: `${dayLengthH}h ${dayLengthM}m`,
        civilTwilightAm: civilTwilightAm,
        civilTwilightPm: civilTwilightPm,
        sunriseDecimal: sunriseLocal,
        sunsetDecimal: sunsetLocal
    };
}

function displayResults(result) {
    // Update location and date
    document.getElementById('result-location').textContent = result.location;
    document.getElementById('result-date').textContent = result.date;
    
    // Update times
    document.getElementById('sunrise-time').textContent = result.sunrise;
    document.getElementById('sunset-time').textContent = result.sunset;
    document.getElementById('day-length').textContent = result.dayLength;
    document.getElementById('solar-noon').textContent = result.solarNoon;
    document.getElementById('civil-twilight-am').textContent = result.civilTwilightAm;
    document.getElementById('civil-twilight-pm').textContent = result.civilTwilightPm;
    
    // Update sun path visualization
    updateSunPath(result);
}

function updateSunPath(result) {
    const svg = document.querySelector('.sun-path-svg');
    
    // Parse times
    const [sunriseH, sunriseM] = result.sunrise.split(':').map(Number);
    const [sunsetH, sunsetM] = result.sunset.split(':').map(Number);
    
    const sunriseDecimal = sunriseH + sunriseM / 60;
    const sunsetDecimal = sunsetH + sunsetM / 60;
    
    // Calculate sun position (0 = sunrise, 1 = sunset)
    const now = new Date();
    const currentDecimal = now.getHours() + now.getMinutes() / 60;
    
    let sunProgress = (currentDecimal - sunriseDecimal) / (sunsetDecimal - sunriseDecimal);
    sunProgress = Math.max(0, Math.min(1, sunProgress));
    
    // Update sun position on arc
    const sunX = 30 + sunProgress * 240;
    const sunY = 100 - Math.sin(sunProgress * Math.PI) * 90;
    
    const sun = document.getElementById('sun-position');
    sun.setAttribute('cx', sunX);
    sun.setAttribute('cy', sunY);
    
    // Add gradient definition if not exists
    if (!svg.querySelector('defs')) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#f1c40f"/>
                <stop offset="50%" style="stop-color:#ff6b35"/>
                <stop offset="100%" style="stop-color:#e74c3c"/>
            </linearGradient>
        `;
        svg.prepend(defs);
    }
}

function showError(message) {
    // Create error toast
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(231, 76, 60, 0.9);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 500;
        z-index: 1000;
        animation: fadeInUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translateX(-50%) translateY(0); }
        to { opacity: 0; transform: translateX(-50%) translateY(10px); }
    }
`;
document.head.appendChild(style);

// Initialize with a default calculation on page load
window.addEventListener('DOMContentLoaded', () => {
    // Optional: Auto-calculate for current location
    // For now, just set up the UI
});
