const noBtn = document.getElementById("noBtn");

if (noBtn) {
    noBtn.addEventListener("mouseover", moveNoButton);
    noBtn.addEventListener("click", moveNoButton);
}

function moveNoButton() {
    const padding = 20;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const x = Math.random() * (maxX - padding) + padding;
    const y = Math.random() * (maxY - padding) + padding;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transform = "none";
}

function goYes() {
    window.location.href = "yes.html";
}

function chooseFood(food) {
    localStorage.setItem("food", food);
    window.location.href = "date.html";
}

function setDate() {
    const day = document.getElementById("day").value;
    const time = document.getElementById("time").value;

    if (!day || !time) {
        alert("Pick day and time first 😭");
        return;
    }

    localStorage.setItem("day", day);
    localStorage.setItem("time", time);

    window.location.href = "final.html";
}

async function sendDateToMe(day, time, food, formattedDate) {
    const formspreeEndpoint = "https://formspree.io/f/mdarakka";

    try {
        await fetch(formspreeEndpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: "Someone accepted the date 💖",
                food: food || "Not selected",
                date: formattedDate,
                time: time,
                raw_date: day
            })
        });
    } catch (error) {
        console.log("Formspree error:", error);
    }
}

function showFinalMessage() {
    const finalText = document.getElementById("finalText");

    if (!finalText) return;

    const day = localStorage.getItem("day");
    const time = localStorage.getItem("time");
    const food = localStorage.getItem("food");

    if (!day || !time) {
        finalText.innerHTML =
            "glad you didn’t say no. I'm coming to get you 🚗";
        return;
    }

    const formattedDate = new Date(day).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    if (food) {
        finalText.innerHTML =
            `glad you didn’t say no. be ready on ${formattedDate} at ${time}, we're getting ${food} 🚗`;
    } else {
        finalText.innerHTML =
            `glad you didn’t say no. be ready on ${formattedDate} at ${time}, I'm coming to get you 🚗`;
    }

    const alreadySent = localStorage.getItem("sentToMe");

    if (!alreadySent) {
        sendDateToMe(day, time, food, formattedDate);
        localStorage.setItem("sentToMe", "yes");
    }
}

showFinalMessage();
