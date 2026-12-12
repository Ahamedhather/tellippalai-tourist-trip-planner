let map;
let directionsService;
let directionsRenderer;
let destinations = [];

function initMap() {
    const tellippalai = { lat: 9.7890, lng: 80.0400 };

    map = new google.maps.Map(document.getElementById("map"), {
        center: tellippalai,
        zoom: 11
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();
    directionsRenderer.setMap(map);

    fetch("/api/destinations")
        .then(response => response.json())
        .then(data => {
            destinations = data;

            const select = document.getElementById("destinationSelect");

            data.forEach(place => {
                const option = document.createElement("option");
                option.value = place.destination_id;
                option.textContent = place.name;
                select.appendChild(option);

                new google.maps.Marker({
                    position: {
                        lat: parseFloat(place.latitude),
                        lng: parseFloat(place.longitude)
                    },
                    map,
                    title: place.name
                });
            });
        });
}

function generateRoute() {
    const select = document.getElementById("destinationSelect");
    const selectedIds = Array.from(select.selectedOptions).map(opt =>
        parseInt(opt.value)
    );

    if (selectedIds.length < 2) {
        alert("Select at least 2 destinations.");
        return;
    }

    const selectedPlaces = destinations.filter(d =>
        selectedIds.includes(d.destination_id)
    );

    const origin = {
        lat: parseFloat(selectedPlaces[0].latitude),
        lng: parseFloat(selectedPlaces[0].longitude)
    };

    const destination = {
        lat: parseFloat(
            selectedPlaces[selectedPlaces.length - 1].latitude
        ),
        lng: parseFloat(
            selectedPlaces[selectedPlaces.length - 1].longitude
        )
    };

    const waypoints = selectedPlaces.slice(1, -1).map(place => ({
        location: {
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude)
        },
        stopover: true
    }));

    directionsService.route(
        {
            origin,
            destination,
            waypoints,
            optimizeWaypoints: true,
            travelMode: google.maps.TravelMode.DRIVING
        },
        (result, status) => {
            if (status === "OK") {
                directionsRenderer.setDirections(result);

                let totalDistance = 0;
                let totalDuration = 0;
                let totalEntranceFees = 0;

                const legs = result.routes[0].legs;

                legs.forEach(leg => {
                    totalDistance += leg.distance.value;
                    totalDuration += leg.duration.value;
                });

                // Entrance fee calculation
                selectedPlaces.forEach(place => {
                    totalEntranceFees += parseFloat(
                        place.entrance_fee || 0
                    );
                });

                const km = (totalDistance / 1000).toFixed(2);
                const mins = Math.round(totalDuration / 60);

                document.getElementById("totalDistance").textContent =
                    km + " km";
                document.getElementById("totalTime").textContent =
                    mins + " mins";

                // ===== BUDGET CALCULATION =====
                const fuelRatePerKm = 30;
                const fuelCost = (km * fuelRatePerKm).toFixed(2);

                document.getElementById("fuelCost").textContent =
                    fuelCost;

                document.getElementById("entranceFees").textContent =
                    totalEntranceFees.toFixed(2);

                const foodCost = parseFloat(
                    document.getElementById("foodCostInput").value || 0
                );

                document.getElementById("foodCost").textContent =
                    foodCost.toFixed(2);

                const totalBudget = (
                    parseFloat(fuelCost) +
                    totalEntranceFees +
                    foodCost
                ).toFixed(2);

                document.getElementById("totalBudget").textContent =
                    totalBudget;

                const peopleCount = parseInt(
                    document.getElementById("peopleCountInput").value || 1
                );

                const perPersonCost = (
                    totalBudget / peopleCount
                ).toFixed(2);

                document.getElementById("perPersonCost").textContent =
                    perPersonCost;
            } else {
                alert("Route generation failed.");
            }
        }
    );
}
function saveTripPlan() {
    const tripData = {
        trip_name: "One Day Jaffna Trip",
        selected_places: Array.from(
            document.getElementById("routeOrder").children
        ).map(li => li.textContent).join(", "),
        total_distance: parseFloat(
            document.getElementById("totalDistance").textContent
        ),
        total_time: parseInt(
            document.getElementById("totalTime").textContent
        ),
        total_budget: parseFloat(
            document.getElementById("totalBudget").textContent
        ),
        per_person_cost: parseFloat(
            document.getElementById("perPersonCost").textContent
        )
    };

    fetch("/api/trips/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(tripData)
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
    });
}

// Auto recalculate when food cost OR people count changes
document.addEventListener("input", function (e) {
    if (
        e.target.id === "foodCostInput" ||
        e.target.id === "peopleCountInput"
    ) {
        const routeExists =
            document.getElementById("totalDistance").textContent !== "0 km";

        if (routeExists) {
            generateRoute();
        }
    }
});