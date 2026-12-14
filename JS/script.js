
// Travel Recommendation Data

const destinations = {

    beach: [
        {
            name: "Maldives Beach",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        },
        {
            name: "Tropical Beach",
            image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57"
        }
    ],

    temple: [
        {
            name: "Angkor Wat Temple",
            image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81"
        },
        {
            name: "Japanese Temple",
            image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9"
        }
    ],

    country: [
        {
            name: "Japan",
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
        },
        {
            name: "Switzerland",
            image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7"
        }
    ]

};


// Search Function

function searchDestination() {

    const input = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const results = document.getElementById("results");

    const message = document.getElementById("message");

    // Clear previous results

    results.innerHTML = "";

    let selectedCategory = "";

    // Check Search Category

    if (input.includes("beach")) {

        selectedCategory = "beach";

    } else if (input.includes("temple")) {

        selectedCategory = "temple";

    } else if (
        input.includes("country") ||
        input.includes("countries") ||
        input.includes("japan") ||
        input.includes("switzerland")
    ) {

        selectedCategory = "country";

    }

    // If no category found

    if (selectedCategory === "") {

        message.textContent =
            "Please search for beach, temple or country.";

        return;
    }

    // Get matching destinations

    const data = destinations[selectedCategory];

    message.textContent =
        "Showing " + selectedCategory + " recommendations";

    // Display Results

    data.forEach(function(destination) {

        results.innerHTML += `
            <div class="result-card">

                <img src="${destination.image}"
                     alt="${destination.name}">

                <h3>${destination.name}</h3>

            </div>
        `;

    });

}


// Clear Search Function

function clearSearch() {

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";

    document.getElementById("message").textContent = "";

}
