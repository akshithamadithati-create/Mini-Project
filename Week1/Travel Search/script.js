console.log("JavaScript is connected");

const searchForm = document.getElementById("search-form");

const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");

const flightResults = document.getElementById("flight-results");

const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const retryButton = document.getElementById("retry-button");

const maxPriceInput = document.getElementById("max-price");
const nonStopCheckbox = document.getElementById("non-stop");
const sortPriceSelect = document.getElementById("sort-price");

let flights = [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Load flight data from JSON
async function loadFlights() {
    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    retryButton.hidden = true;

    // Disable Search while flights are loading
    searchForm.querySelector('button[type="submit"]').disabled = true;

    try {
        
        const response = await fetch("flights.json");

        if (!response.ok) {
            throw new Error("Failed to load flights");
        }

        const data = await response.json();

        flights = data;

        console.log("Flights loaded:", flights);

        loadingMessage.hidden = true;

        // Enable Search after flights load successfully
        searchForm.querySelector('button[type="submit"]').disabled = false;

    } catch (error) {
        console.error("Error loading flights:", error);

        loadingMessage.hidden = true;
        errorMessage.hidden = false;
        retryButton.hidden = false;

        // Enable Search again; Retry is available if loading failed
        searchForm.querySelector('button[type="submit"]').disabled = false;
    }
}

// Retry loading flights
retryButton.addEventListener("click", loadFlights);

// Load flights when the page opens
loadFlights();

// Create a paragraph safely using textContent
function createParagraph(text) {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
}

// Search flights
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Don't search if flight data hasn't loaded
    if (flights.length === 0) {
        return;
    }

    const fromCity = fromInput.value.trim().toLowerCase();
    const toCity = toInput.value.trim().toLowerCase();

    // Filter by departure and destination
    let matchingFlights = flights.filter(function (flight) {
        return (
            flight.from.toLowerCase() === fromCity &&
            flight.to.toLowerCase() === toCity
        );
    });

    // Apply maximum price filter
    const maxPrice = Number(maxPriceInput.value);

    if (maxPriceInput.value !== "") {
        matchingFlights = filterByPrice(matchingFlights, maxPrice);
    }

    // Apply non-stop filter
    if (nonStopCheckbox.checked) {
        matchingFlights = filterNonStop(matchingFlights);
    }

    // Apply price sorting
    if (sortPriceSelect.value === "low-high") {
        matchingFlights = sortByPrice(matchingFlights);
    }

    if (sortPriceSelect.value === "high-low") {
        matchingFlights = sortByPrice(matchingFlights).reverse();
    }

    // Remove previously displayed cards and empty-state message
    flightResults
        .querySelectorAll(".flight-card, .no-results")
        .forEach(function (element) {
            element.remove();
        });

    // Display empty-state message
    if (matchingFlights.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No flights found.";
        message.className = "no-results";
        flightResults.appendChild(message);
        return;
    }

    // Display matching flights
    matchingFlights.forEach(function (flight) {
        const card = document.createElement("div");
        card.className = "flight-card";

        const airlineHeading = document.createElement("h3");
        airlineHeading.textContent = flight.airline;
        card.appendChild(airlineHeading);

        card.appendChild(
            createParagraph(`From: ${flight.from} (${flight.fromCode})`)
        );

        card.appendChild(
            createParagraph(`To: ${flight.to} (${flight.toCode})`)
        );

        card.appendChild(
            createParagraph(`Departure: ${flight.departure}`)
        );

        card.appendChild(
            createParagraph(`Arrival: ${flight.arrival}`)
        );

        const stopsText =
            flight.stops === 0 ? "Non-stop" : `${flight.stops}`;

        card.appendChild(createParagraph(`Stops: ${stopsText}`));

        const priceText =
            typeof flight.price === "number"
                ? `Price: ₹${flight.price.toLocaleString("en-IN")}`
                : "Price: Not available";

        card.appendChild(createParagraph(priceText));

        // Create wishlist button
        const wishlistButton = document.createElement("button");
        wishlistButton.type = "button";
        wishlistButton.className = "wishlist-btn";

        function updateWishlistButton() {
            const isSaved = wishlist.includes(flight.id);

            wishlistButton.textContent = isSaved ? "❤️" : "♡";
            wishlistButton.setAttribute(
                "aria-label",
                isSaved
                    ? `Remove ${flight.airline} flight from wishlist`
                    : `Save ${flight.airline} flight to wishlist`
            );
        }

        updateWishlistButton();

        wishlistButton.addEventListener("click", function () {
            if (wishlist.includes(flight.id)) {
                // Remove flight from wishlist
                wishlist = wishlist.filter(function (id) {
                    return id !== flight.id;
                });
            } else {
                // Add flight to wishlist
                wishlist.push(flight.id);
            }

            // Save wishlist to localStorage
            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            updateWishlistButton();
        });

        card.appendChild(wishlistButton);
        flightResults.appendChild(card);
    });
});