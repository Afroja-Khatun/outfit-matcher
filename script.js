async function suggestHijab() {
    let outfitColor = document.getElementById("outfitColor").value;

    if (outfitColor === "") {
        document.getElementById("result").innerHTML = "Please select a color.";
        return;
    }

    // Load matching color data
    let response = await fetch("colors.json");
    let colorData = await response.json();

    let suggestions = colorData[outfitColor];

    if (!suggestions) {
        document.getElementById("result").innerHTML = "No match found!";
        return;
    }

    document.getElementById("result").innerHTML =
        "Best Hijab Colors: <br><b>" + suggestions.join(", ") + "</b>";
}
