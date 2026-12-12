const destinationList = document.getElementById("destinationList");
const categoryFilter = document.getElementById("categoryFilter");
const searchBox = document.getElementById("searchBox");
function viewDetails(id) {
    window.location.href = `details.html?id=${id}`;

}

function loadDestinations(category = "", search = "") {
    let url = "/api/destinations";

    const params = [];

    if (category) params.push(`category=${category}`);
    if (search) params.push(`search=${search}`);

    if (params.length > 0) {
        url += "?" + params.join("&");
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            let output = "";

            if (data.length === 0) {
                output = "<p>No destinations found.</p>";
            } else {
                data.forEach(place => {
                    
                    output += `
    <div class="card" onclick="viewDetails(${place.destination_id})">
        <img src="images/destinations/${place.image}" alt="${place.name}">
        <h2>${place.name}</h2>
        <p><strong>Category:</strong> ${place.category}</p>
        <p>${place.description}</p>
        <p class="distance"><strong>Distance:</strong> ${place.distance_from_tellippalai} km</p>
        // <p><strong>Distance:</strong> ${place.distance_from_tellippalai} km</p>
        <p><strong>Fee:</strong> Rs. ${place.entrance_fee}</p>
    </div>
`;

                });
            }

            destinationList.innerHTML = output;
        });
}

categoryFilter.addEventListener("change", function () {
    loadDestinations(this.value, searchBox.value);
});

searchBox.addEventListener("keyup", function () {
    loadDestinations(categoryFilter.value, this.value);
});

loadDestinations();