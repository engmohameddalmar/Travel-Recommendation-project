
const recommendations = [
    {
        name: "Copacabana Beach",
        category: "beach",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        description: "Enjoy beautiful golden sand, blue water and amazing coastal views."
    },
    {
        name: "Maldives Beach",
        category: "beach",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206",
        description: "Discover tropical beaches, clear turquoise water and relaxing scenery."
    },
    {
        name: "Taj Mahal",
        category: "temple",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
        description: "Visit one of India's most famous historical landmarks."
    },
    {
        name: "Eiffel Tower",
        category: "country",
        image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f",
        description: "Explore the famous landmark in Paris, France."
    }
];

function displayRecommendations(items) {
    const results = document.getElementById("results");

    if (items.length === 0) {
        results.innerHTML =
            '<p class="message">No recommendations found. Try beach!</p>';
        return;
    }

    results.innerHTML = items.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <div class="card-content">
                <h2>${item.name}</h2>
                <p>${item.description}</p>
            </div>
        </div>
    `).join("");
}

function searchRecommendations() {
    const searchTerm = document
        .getElementById("searchInput")
        .value.trim().toLowerCase();

    if (!searchTerm) {
        document.getElementById("results").innerHTML =
            '<p class="message">Please enter a search term.</p>';
        return;
    }

    const filtered = recommendations.filter(item =>
        item.category.includes(searchTerm) ||
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );

    displayRecommendations(filtered);
}

function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("results").innerHTML = "";
}

document.getElementById("searchInput").addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchRecommendations();
    }
});
