
// Add a new recommendation
function addRecommendation() {

    // Get the recommendation message
    let recommendation = document.getElementById(
        "new_recommendation"
    ).value.trim();

    // Get the optional name
    let name = document.getElementById(
        "recommendation_name"
    ).value.trim();

    // Check that the recommendation is not empty
    if (recommendation === "") {
        alert("Please enter a recommendation.");
        return;
    }

    // Create a new recommendation element
    let newRecommendation = document.createElement("div");

    // Add the recommendation class
    newRecommendation.className = "recommendation";

    // Create recommendation text safely
    let quoteStart = document.createElement("span");
    quoteStart.textContent = "“";

    let quoteEnd = document.createElement("span");
    quoteEnd.textContent = "”";

    newRecommendation.appendChild(quoteStart);

    newRecommendation.appendChild(
        document.createTextNode(
            recommendation + (name ? " — " + name : "")
        )
    );

    newRecommendation.appendChild(quoteEnd);

    // Add the new recommendation to the page
    document.getElementById("all_recommendations")
        .appendChild(newRecommendation);

    // Clear the form
    document.getElementById("new_recommendation").value = "";
    document.getElementById("recommendation_name").value = "";

    // Show popup only after successful submission
    showPopup(true);
}


// Show or close the success popup
function showPopup(show) {

    let popup = document.getElementById("popup");

    if (show === true) {
        popup.style.display = "block";
    } else {
        popup.style.display = "none";
    }

}
