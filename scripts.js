document.addEventListener('DOMContentLoaded', function() {
    const places = [
        {
            title: "Al-Ula",
            location: "Medina Province",
            image: "images/al-ula.jpg",
            description: "Al-Ula is home to the spectacular Madain Saleh, Saudi Arabia's first UNESCO World Heritage Site featuring ancient Nabatean tombs.",
            link: "#"
        },
        {
            title: "Riyadh",
            location: "Riyadh Province",
            image: "images/riyadh.jpg",
            description: "The capital city blends modern skyscrapers like the Kingdom Centre with historic sites such as Masmak Fortress.",
            link: "#"
        },
        // Add more places as needed
    ];

    function displayPlaces(placesToDisplay) {
        const container = document.getElementById('places-container');
        container.innerHTML = '';
        
        placesToDisplay.forEach(place => {
            const card = document.createElement('div');
            card.className = 'place-card';
            card.innerHTML = `
                <img src="${place.image}" alt="${place.title}" class="place-img">
                <div class="place-info">
                    <h3 class="place-title">${place.title}</h3>
                    <p class="place-location"><i class="fas fa-map-marker-alt"></i> ${place.location}</p>
                    <p class="place-description">${place.description}</p>
                    <a href="${place.link}" class="btn">Learn More</a>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Initial display
    displayPlaces(places);

    // Search functionality
    document.getElementById('search-btn').addEventListener('click', searchPlaces);
    
    function searchPlaces() {
        const term = document.getElementById('search-input').value.toLowerCase();
        const filtered = places.filter(place => 
            place.title.toLowerCase().includes(term) || 
            place.location.toLowerCase().includes(term)
        );
        displayPlaces(filtered);
    }
});