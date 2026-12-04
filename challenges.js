// Author: Mansoor

var doneCount = 0;
var pointsEarned = 0;
var currentFilter = "all";

// Hamburger menu
function toggleMenu() {
    document.getElementById("menu").classList.toggle("open");
}

// Join button: shows the checkbox
function joinChallenge(number) {
    document.getElementById("card" + number).classList.add("joined");
    document.getElementById("join" + number).innerHTML = "Joined";
}

// Checkbox: adds or removes points
function tickChallenge(number, points) {
    var box = document.getElementById("check" + number);
    var card = document.getElementById("card" + number);

    if (box.checked == true) {
        card.classList.add("done");
        doneCount = doneCount + 1;
        pointsEarned = pointsEarned + points;
    } else {
        card.classList.remove("done");
        doneCount = doneCount - 1;
        pointsEarned = pointsEarned - points;
    }

    updateTracker();
    filterCards(currentFilter);
}

// Updates the numbers and the bar at the top
function updateTracker() {
    document.getElementById("doneCount").innerHTML = doneCount;
    document.getElementById("pointsEarned").innerHTML = pointsEarned;
    document.getElementById("meterFill").style.width = (pointsEarned / 155 * 100) + "%";

    localStorage.setItem("challengePoints", pointsEarned);
}

// Filter buttons: shows or hides the cards
function filterCards(filter) {
    currentFilter = filter;

    document.getElementById("filter-all").classList.remove("selected");
    document.getElementById("filter-daily").classList.remove("selected");
    document.getElementById("filter-weekly").classList.remove("selected");
    document.getElementById("filter-completed").classList.remove("selected");
    document.getElementById("filter-" + filter).classList.add("selected");

    for (var i = 1; i <= 6; i++) {
        var card = document.getElementById("card" + i);
        var type = card.getAttribute("data-type");

        if (filter == "all") {
            card.style.display = "block";
        } else if (filter == type) {
            card.style.display = "block";
        } else if (filter == "completed" && card.classList.contains("done")) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }
}

// Reset button: clears everything
function resetAll() {
    for (var i = 1; i <= 6; i++) {
        document.getElementById("card" + i).classList.remove("joined");
        document.getElementById("card" + i).classList.remove("done");
        document.getElementById("check" + i).checked = false;
        document.getElementById("join" + i).innerHTML = "Join";
    }

    doneCount = 0;
    pointsEarned = 0;
    updateTracker();
    filterCards(currentFilter);
}
