
function filterByPrice(flights, maxPrice) {
    return flights.filter(function(flight) {
        return flight.price <= maxPrice;
    });
}

function filterNonStop(flights) {
    return flights.filter(function(flight) {
        return flight.stops === 0;
    });
}

function sortByPrice(flights) {
    return [...flights].sort(function(a, b) {
        return a.price - b.price;
    });
}
