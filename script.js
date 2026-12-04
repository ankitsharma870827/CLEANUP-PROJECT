// Page 2: Search the listed drives and update Google Maps.
const searchForm = document.getElementById('searchForm');
if (searchForm) {
    searchForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const location = document.getElementById('locationInput').value.trim();
        const words = location.toLowerCase().split(/[\s,]+/).filter(Boolean);
        let count = 0;
        document.querySelectorAll('.card').forEach(function (card) {
            const match = words.every(word => card.dataset.location.includes(word));
            card.hidden = !match;
            if (match) count++;
        });
        document.getElementById('noResults').hidden = count > 0;
        const campus = 'Lovely Professional University, Phagwara, Punjab';
        let place = location || campus;
        if (location.toLowerCase() === 'lpu') place = campus;
        if (location.toLowerCase() === 'central park') place = 'Central Park, ' + campus;
        if (location.toLowerCase() === 'lpu campus') place = campus;
        document.getElementById('driveMap').src =
            'https://maps.google.com/maps?q=' + encodeURIComponent(place) + '&z=15&output=embed';
    });
}

// Page 3: Select the drive and date from the clicked Register Now link.
function selectDrive(drive) {
    if (drive === 'central' || drive === 'green') {
        document.getElementById('drive').value = drive;
        document.getElementById('date').value = drive === 'central' ? '2026-11-29' : '2026-12-07';
        document.getElementById('success').hidden = true;
    }
}

// Stop the form from sending a request to a server.
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault();
        registrationForm.reset();
        const success = document.getElementById('success');
        success.hidden = false;
        alert('Registration Successful! Thank you for volunteering.');
        success.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
}

// Read the selected drive from the URL on the RSVP page.
if (registrationForm) {
    const params = new URLSearchParams(window.location.search);
    selectDrive(params.get('drive'));
}
