
/* PET FILTERING */

const typeFilter = document.getElementById("typeFilter");
const ageFilter = document.getElementById("ageFilter");

if (typeFilter && ageFilter) {

    function filterPets() {

        const type = typeFilter.value;
        const age = ageFilter.value;

        const pets = document.querySelectorAll(".pet-card");
        let count = 0;

        pets.forEach(function(pet) {

            const typeMatch =
                type === "all" || pet.dataset.type === type;

            const ageMatch =
                age === "all" || pet.dataset.age === age;

            if (typeMatch && ageMatch) {
                pet.style.display = "block";
                count++;
            } else {
                pet.style.display = "none";
            }
        });

        document.getElementById("noPets").hidden = count !== 0;
    }

    typeFilter.addEventListener("change", filterPets);
    ageFilter.addEventListener("change", filterPets);
}


/* ADOPTION FORM VALIDATION */

const adoptionForm = document.getElementById("adoptionForm");

if (adoptionForm) {

    const params = new URLSearchParams(window.location.search);
    const selectedPet = params.get("pet");

    if (selectedPet) {
        document.getElementById("pet").value = selectedPet;
    }

    adoptionForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pet = document.getElementById("pet").value;
        const reason = document.getElementById("reason").value.trim();

        const message = document.getElementById("formMessage");

        if (!name || !email || !phone || !pet || !reason) {
            message.style.color = "#d77f68";
            message.textContent = "Please fill in all the details! 🐾";
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            message.style.color = "#d77f68";
            message.textContent = "Enter a valid 10-digit phone number.";
            return;
        }

        message.style.color = "#536d57";
        message.textContent =
            "Yay! Your application for " + pet +
            " has been submitted successfully! ♡";

        adoptionForm.reset();
    });
}
