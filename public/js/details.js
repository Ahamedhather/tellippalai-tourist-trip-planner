const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`/api/destinations/${id}`)
    .then(response => response.json())
    .then(place => {
        const output = `
            <div class="card">
                <img src="images/destinations/${place.image}" alt="${place.name}">
                <h2>${place.name}</h2>
                <p><strong>Category:</strong> ${place.category}</p>
                <p><strong>Description:</strong> ${place.description}</p>
                <p><strong>Distance:</strong> ${place.distance_from_tellippalai} km</p>
                <p><strong>Visiting Hours:</strong> ${place.visiting_hours}</p>
                <p><strong>Entrance Fee:</strong> Rs. ${place.entrance_fee}</p>
                <p><strong>Safety:</strong> ${place.safety_guidelines}</p>
                <p><strong>Latitude:</strong> ${place.latitude}</p>
                <p><strong>Longitude:</strong> ${place.longitude}</p>
            </div>
        `;

        document.getElementById("detailsContainer").innerHTML = output;
    });