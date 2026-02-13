function saveEntry() {
    let date = document.getElementById("date").value;
    let mood = document.getElementById("mood").value;
    let activity = document.getElementById("activity").value;
    let note = document.getElementById("note").value;

    if (!date || !activity) {
        alert("Please enter a date and activity.");
        return;
    }

    let entry = {
        date,
        mood,
        activity,
        note
    };

    displayEntry(entry);
}

function displayEntry(entry) {
    let container = document.getElementById("entries");

    let div = document.createElement("div");
    div.className = "entry";
    div.innerHTML = `<strong>${entry.date} - ${entry.mood}</strong><br>
                     <em>${entry.activity}</em><br>
                     <p>${entry.note}</p>`;

    container.prepend(div);
}

function clearEntries() {
    document.getElementById("entries").innerHTML = "";
}
