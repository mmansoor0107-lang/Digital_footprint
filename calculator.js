// Author: Mansoor

// Example emission figures - replace with your own sourced figures
var streamingFactor = 0.05;
var emailFactor = 0.004;
var cloudFactor = 0.2;
var callFactor = 0.15;
var deviceFactor = 50;

var latestTotal = 0;

// Hamburger menu
function toggleMenu() {
    document.getElementById("menu").classList.toggle("open");
}

// Removes old error colours and the old message
function clearErrors() {
    document.getElementById("streaming").classList.remove("error");
    document.getElementById("emails").classList.remove("error");
    document.getElementById("cloud").classList.remove("error");
    document.getElementById("calls").classList.remove("error");
    document.getElementById("devices").classList.remove("error");
    document.getElementById("message").innerHTML = "";
}

// Form validation for one field
function checkField(id, name, max) {
    var input = document.getElementById(id);
    var message = document.getElementById("message");

    if (input.value == "") {
        message.innerHTML = "Please enter a value for " + name + ".";
        input.classList.add("error");
        input.focus();
        return false;
    }

    if (Number(input.value) < 0) {
        message.innerHTML = name + " cannot be negative.";
        input.classList.add("error");
        input.focus();
        return false;
    }

    if (Number(input.value) > max) {
        message.innerHTML = name + " cannot be more than " + max + ".";
        input.classList.add("error");
        input.focus();
        return false;
    }

    return true;
}

// Calculate button
function calculate() {
    clearErrors();

    if (checkField("streaming", "Streaming hours", 168) == false) { return; }
    if (checkField("emails", "Emails per day", 1000) == false) { return; }
    if (checkField("cloud", "Cloud storage", 100000) == false) { return; }
    if (checkField("calls", "Video calls", 168) == false) { return; }
    if (checkField("devices", "Devices owned", 100) == false) { return; }

    var streaming = Number(document.getElementById("streaming").value) * 52 * streamingFactor;
    var emails = Number(document.getElementById("emails").value) * 365 * emailFactor;
    var cloud = Number(document.getElementById("cloud").value) * cloudFactor;
    var calls = Number(document.getElementById("calls").value) * 52 * callFactor;
    var devices = Number(document.getElementById("devices").value) * deviceFactor;

    var total = streaming + emails + cloud + calls + devices;
    latestTotal = total;

    document.getElementById("total").innerHTML = total.toFixed(1) + " kg";
    document.getElementById("r-streaming").innerHTML = streaming.toFixed(1);
    document.getElementById("r-emails").innerHTML = emails.toFixed(1);
    document.getElementById("r-cloud").innerHTML = cloud.toFixed(1);
    document.getElementById("r-calls").innerHTML = calls.toFixed(1);
    document.getElementById("r-devices").innerHTML = devices.toFixed(1);

    if (total == 0) {
        document.getElementById("chart").style.background = "#FBCED7";
        document.getElementById("chart").innerHTML = "Chart";
        document.getElementById("resultText").innerHTML = "Enter some values above zero to see your result.";
        return;
    }

    // Pie chart: each slice is a percentage of the total
    var a = streaming / total * 100;
    var b = a + emails / total * 100;
    var c = b + cloud / total * 100;
    var d = c + calls / total * 100;

    document.getElementById("chart").style.background = "conic-gradient(#A0DB7A 0% " + a + "%, #F79AAE " + a + "% " + b + "%, #FBCED7 " + b + "% " + c + "%, #1E1E1E " + c + "% " + d + "%, #FFFFFF " + d + "% 100%)";
    document.getElementById("chart").innerHTML = "";

    // Finds the biggest source
    var biggestName = "streaming";
    var biggestValue = streaming;

    if (emails > biggestValue) { biggestName = "emails"; biggestValue = emails; }
    if (cloud > biggestValue) { biggestName = "cloud storage"; biggestValue = cloud; }
    if (calls > biggestValue) { biggestName = "video calls"; biggestValue = calls; }
    if (devices > biggestValue) { biggestName = "devices"; biggestValue = devices; }

    // Example levels - change them if you like
    var level = "high";
    if (total < 300) {
        level = "low";
    } else if (total < 800) {
        level = "medium";
    }

    document.getElementById("resultText").innerHTML = "Your footprint is " + level + ". Your biggest source is " + biggestName + ". See the tips below.";
}

// Reset button
function resetAll() {
    clearErrors();

    document.getElementById("streaming").value = "";
    document.getElementById("emails").value = "";
    document.getElementById("cloud").value = "";
    document.getElementById("calls").value = "";
    document.getElementById("devices").value = "";

    document.getElementById("total").innerHTML = "0 kg";
    document.getElementById("r-streaming").innerHTML = "0";
    document.getElementById("r-emails").innerHTML = "0";
    document.getElementById("r-cloud").innerHTML = "0";
    document.getElementById("r-calls").innerHTML = "0";
    document.getElementById("r-devices").innerHTML = "0";

    document.getElementById("chart").style.background = "#FBCED7";
    document.getElementById("chart").innerHTML = "Chart";
    document.getElementById("resultText").innerHTML = "Your result will appear here.";
    document.getElementById("saveButton").innerHTML = "Save Score";

    latestTotal = 0;
}

// Save Score button
function saveScore() {
    if (latestTotal == 0) {
        document.getElementById("message").innerHTML = "Please calculate your result first.";
        return;
    }

    localStorage.setItem("carbonScore", latestTotal.toFixed(1));
    document.getElementById("saveButton").innerHTML = "Saved!";
}
