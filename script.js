// Stores the selected prediction
let selectedGender = "";

// Show the requested page
function nextPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// Called when user selects Boy or Girl
function chooseGender(gender) {

    selectedGender = gender;

    const babyName = document.getElementById("babyName");

    if (gender === "Boy") {
        babyName.placeholder = "Suggest a Baby Boy Name";
    } else {
        babyName.placeholder = "Suggest a Baby Girl Name";
    }

    nextPage("guest");
}

// Submit Form
async function submitForm() {

    const guestName = document.getElementById("guestName").value.trim();
    const babyName = document.getElementById("babyName").value.trim();

    if (guestName === "") {
        alert("Please enter your name.");
        return;
    }

    if (babyName === "") {
        alert("Please suggest a baby name.");
        return;
    }

    const data = {
        guestName: guestName,
        prediction: selectedGender,
        babyName: babyName
    };

    try {

        const response = await fetch("https://script.google.com/macros/s/AKfycby9Cxsg5otpGgVe61vyC1TPeREGm2oFKyPxHVH34TWQ6d6jK74OimHydF_DKo96uxJu_g/exec", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {

            document.getElementById("guestName").value = "";
            document.getElementById("babyName").value = "";

            nextPage("thankyou");

        } else {
            alert("Submission failed. Please try again.");
        }

    } catch (error) {
        console.error(error);
        alert("Unable to connect to Google Sheets.");
    }
}