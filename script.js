// ข้อมูลสิ่งมีชีวิต

const creatures = {

    "001": {
        name: "THE WATCHER",

        type: "Unknown Organism",

        habitat: "Abandoned Forest",

        danger: "HIGH",

        status: "UNDER OBSERVATION",

        description:
            "A mysterious entity frequently observed standing between trees. Its physical structure remains unidentified."
    },

    "002": {
        name: "MIRE WRAITH",

        type: "Amphibious Organism",

        habitat: "Deep Swamps",

        danger: "EXTREME",

        status: "HOSTILE",

        description:
            "An unidentified organism living in deep swamps. It is believed to be capable of surviving underwater for extended periods."
    },

    "003": {
        name: "SKYBORNE",

        type: "Unknown Flying Organism",

        habitat: "Upper Atmosphere",

        danger: "UNKNOWN",

        status: "UNCONFIRMED",

        description:
            "A mysterious flying organism occasionally detected above the clouds. Very little information is currently available."
    }

};


const modal = document.getElementById("creatureModal");

const closeButton = document.getElementById("closeModal");


const buttons = document.querySelectorAll(".detail-button");

buttons.forEach(button => {

    button.addEventListener("click", function() {

        const id = this.dataset.id;

        const creature = creatures[id];

        // 

        document.getElementById("modalCode").textContent =
            "ENTITY-" + id;

        document.getElementById("modalTitle").textContent =
            creature.name;

        document.getElementById("modalDescription").textContent =
            creature.description;

        document.getElementById("modalType").textContent =
            creature.type;

        document.getElementById("modalHabitat").textContent =
            creature.habitat;

        document.getElementById("modalDanger").textContent =
            creature.danger;

        document.getElementById("modalStatus").textContent =
            creature.status;

        // 

        modal.classList.add("show");

    });

});


// Open tabs

closeButton.addEventListener("click", function() {

    modal.classList.remove("show");

});


// คลิกพื้นที่ด้านนอกเพื่อปิด

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


// กด ESC เพื่อปิด

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        modal.classList.remove("show");

    }

});


// ระบบค้นหาสิ่งมีชีวิต

const searchInput = document.getElementById("searchInput");

const cards = document.querySelectorAll(".creature-card");

searchInput.addEventListener("input", function() {

    const keyword = this.value.toLowerCase();

    cards.forEach(card => {

        const content = card.textContent.toLowerCase();

        card.hidden = !content.includes(keyword);

    });

});