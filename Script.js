// ==========================================
// RUCOY ONLINE GROUP DATABASE V4
// ==========================================

const database = {

    era1: [

        {
            name: "PlayerOne",
            level: 250,
            class: "Melee",
            melee: 120,
            distance: 105,
            magic: 98,
            defense: 115,
            update: "25/08/2026"
        },

        {
            name: "PlayerTwo",
            level: 235,
            class: "Distance",
            melee: 110,
            distance: 125,
            magic: 90,
            defense: 108,
            update: "24/08/2026"
        },

        {
            name: "PlayerThree",
            level: 220,
            class: "Magic",
            melee: 95,
            distance: 118,
            magic: 130,
            defense: 100,
            update: "23/08/2026"
        },

        {
            name: "PlayerFour",
            level: 210,
            class: "Melee",
            melee: 108,
            distance: 100,
            magic: 115,
            defense: 125,
            update: "22/08/2026"
        },

        {
            name: "PlayerFive",
            level: 195,
            class: "Distance",
            melee: 88,
            distance: 110,
            magic: 105,
            defense: 96,
            update: "21/08/2026"
        },

        {
            name: "PlayerSix",
            level: 180,
            class: "Magic",
            melee: 102,
            distance: 92,
            magic: 108,
            defense: 119,
            update: "20/08/2026"
        }

    ],


    era2: [

        { name: "Ocean Star", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Eclipse Soullx", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Fish Chise Chan", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Fish King Bum", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Rem Love Socola", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Aloz VN", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Dons Collyr", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Mong Khoi", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Ocean Pearl", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "CB Titan", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Celestial Luna", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Azreal Warrior", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Ly Lymora", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" },
        { name: "Ocean Canary", level: null, class: "—", melee: null, distance: null, magic: null, defense: null, update: "—" }

    ]

};


// ==========================================
// CURRENT ERA
// ==========================================

let currentEra = "era1";


// ==========================================
// ELEMENTS
// ==========================================

const eraTitle =
    document.getElementById("eraTitle");

const footerEra =
    document.getElementById("footerEra");

const memberCount =
    document.getElementById("memberCount");

const playersGrid =
    document.getElementById("playersGrid");

const resultCount =
    document.getElementById("resultCount");

const noResults =
    document.getElementById("noResults");

const searchInput =
    document.getElementById("searchInput");

const classFilter =
    document.getElementById("classFilter");

const sortSelect =
    document.getElementById("sortSelect");

const levelRanking =
    document.getElementById("levelRanking");

const meleeRanking =
    document.getElementById("meleeRanking");

const distanceRanking =
    document.getElementById("distanceRanking");

const magicRanking =
    document.getElementById("magicRanking");

const defenseRanking =
    document.getElementById("defenseRanking");

const modal =
    document.getElementById("profileModal");

const closeModal =
    document.getElementById("closeModal");


// ==========================================
// TOTAL STATS
// ==========================================

function getTotalStats(player) {

    return [player.melee, player.distance, player.magic, player.defense]
        .reduce((total, value) => total + (Number.isFinite(value) ? value : 0), 0);

}


// ==========================================
// RANK
// ==========================================

function getPlayerRank(player, players) {

    const sorted =
        [...players].sort(
            (a, b) =>
                getTotalStats(b) -
                getTotalStats(a)
        );

    return sorted.findIndex(
        p => p.name === player.name
    ) + 1;

}


// ==========================================
// RANK TITLE
// ==========================================

function getRankTitle(rank) {

    if (rank === 1) {
        return "👑 #1";
    }

    if (rank === 2) {
        return "🥈 #2";
    }

    if (rank === 3) {
        return "🥉 #3";
    }

    return `#${rank}`;
}


// ==========================================
// RANKING
// ==========================================

function renderRanking(element, players, stat) {

    const sorted = [...players]
        .filter(player => Number.isFinite(player[stat]))
        .sort((a, b) => b[stat] - a[stat]);

    element.innerHTML = "";

    sorted.slice(0, 5).forEach((player, index) => {
        const row = document.createElement("div");
        row.className = "rank-player";
        row.innerHTML = `
            <span class="rank-number">#${index + 1}</span>
            <span class="rank-name">${player.name}</span>
            <span class="rank-value">${player[stat]}</span>
        `;
        row.addEventListener("click", () => openProfile(player));
        element.appendChild(row);
    });

}


// ==========================================
// FILTER PLAYERS
// ==========================================

function getFilteredPlayers() {

    const players =
        database[currentEra];

    const search =
        searchInput.value
            .trim()
            .toLowerCase();

    const selectedClass =
        classFilter.value;


    let filtered =
        players.filter(player => {

            const nameMatch =
                player.name
                    .toLowerCase()
                    .includes(search);


            const classMatch =
                selectedClass === "all" ||
                player.class === selectedClass;


            return nameMatch && classMatch;

        });


    return filtered;

}


// ==========================================
// SORT PLAYERS
// ==========================================

function sortFilteredPlayers(players) {

    const sortType =
        sortSelect.value;


    return [...players].sort(
        (a, b) => {

            if (sortType === "rank") {

                return (
                    getPlayerRank(a, database[currentEra]) -
                    getPlayerRank(b, database[currentEra])
                );

            }


            if (sortType === "total") {

                return (
                    getTotalStats(b) -
                    getTotalStats(a)
                );

            }


            return b[sortType] - a[sortType];

        }
    );

}


function displayStat(value) {
    return Number.isFinite(value) ? value : "—";
}

function getPlayerClass(player) {
    const values = [
        ["Melee", player.melee],
        ["Distance", player.distance],
        ["Magic", player.magic]
    ].filter(([, value]) => Number.isFinite(value));

    if (!values.length) return "—";
    values.sort((a, b) => b[1] - a[1]);
    return values[0][0];
}

// ==========================================
// RENDER PLAYERS
// ==========================================

function renderPlayers(players) {

    const sortedPlayers =
        sortFilteredPlayers(players);


    playersGrid.innerHTML = "";


    resultCount.textContent =
        sortedPlayers.length;


    if (sortedPlayers.length === 0) {

        noResults.style.display =
            "block";

        return;

    }


    noResults.style.display =
        "none";


    sortedPlayers.forEach(player => {

        const card =
            document.createElement("div");

        card.className =
            "player-card";


        const firstLetter =
            player.name
                .charAt(0)
                .toUpperCase();


        const rank =
            getPlayerRank(
                player,
                database[currentEra]
            );


        const total =
            getTotalStats(player);


        card.innerHTML = `

            <div class="player-avatar">
                ${firstLetter}
            </div>


            <div class="player-card-top">

                <div>

                    <h3>
                        ${player.name}
                    </h3>

                    <p>
                        ⭐ LVL ${displayStat(player.level)}
                    </p>

                </div>


                <span class="player-rank">
                    ${getRankTitle(rank)}
                </span>

            </div>


            <div class="player-class">
                ${getPlayerClass(player)}
            </div>


            <div class="mini-stats">


                <div class="mini-stat">
                    ⚔️ Melee

                    <strong>
                        ${displayStat(player.melee)}
                    </strong>
                </div>


                <div class="mini-stat">
                    🏹 Distance

                    <strong>
                        ${displayStat(player.distance)}
                    </strong>
                </div>


                <div class="mini-stat">
                    🔮 Magic

                    <strong>
                        ${displayStat(player.magic)}
                    </strong>
                </div>


                <div class="mini-stat">
                    🛡️ Defense

                    <strong>
                        ${displayStat(player.defense)}
                    </strong>
                </div>


            </div>


            <div class="card-total">

                TOTAL

                <strong>
                    ${total}
                </strong>

            </div>

        `;


        card.addEventListener(
            "click",
            () => openProfile(player)
        );


        playersGrid.appendChild(card);

    });

}


// ==========================================
// UPDATE PAGE
// ==========================================

function updatePage() {

    const players =
        database[currentEra];


    const eraName =
        currentEra.toUpperCase();


    eraTitle.textContent =
        eraName;


    footerEra.textContent =
        eraName;


    memberCount.textContent =
        players.length;


    renderRanking(
        levelRanking,
        players,
        "level"
    );


    renderRanking(
        meleeRanking,
        players,
        "melee"
    );


    renderRanking(
        distanceRanking,
        players,
        "distance"
    );


    renderRanking(
        magicRanking,
        players,
        "magic"
    );


    renderRanking(
        defenseRanking,
        players,
        "defense"
    );


    updatePlayerList();

}


// ==========================================
// UPDATE PLAYER LIST
// ==========================================

function updatePlayerList() {

    const filtered =
        getFilteredPlayers();

    renderPlayers(filtered);

}


// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener(
    "input",
    updatePlayerList
);


// ==========================================
// CLASS FILTER
// ==========================================

classFilter.addEventListener(
    "change",
    updatePlayerList
);


// ==========================================
// SORT
// ==========================================

sortSelect.addEventListener(
    "change",
    updatePlayerList
);


// ==========================================
// ERA BUTTONS
// ==========================================

document
    .querySelectorAll(".era-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(".era-btn")
                    .forEach(btn => {

                        btn.classList.remove(
                            "active"
                        );

                    });


                button.classList.add(
                    "active"
                );


                currentEra =
                    button.dataset.era;


                searchInput.value =
                    "";


                classFilter.value =
                    "all";


                sortSelect.value =
                    "rank";


                updatePage();

            }
        );

    });


// ==========================================
// OPEN PROFILE
// ==========================================

function openProfile(player) {

    const players =
        database[currentEra];


    const rank =
        getPlayerRank(
            player,
            players
        );


    const total =
        getTotalStats(player);


    document
        .getElementById("profileAvatar")
        .textContent =
        player.name
            .charAt(0)
            .toUpperCase();


    document
        .getElementById("profileName")
        .textContent =
        player.name;


    document
        .getElementById("profileEra")
        .textContent =
        `${currentEra.toUpperCase()} • ${getPlayerClass(player)}`;


    document
        .getElementById("profileRank")
        .textContent =
        getRankTitle(rank);


    document
        .getElementById("profileLevel")
        .textContent =
        displayStat(player.level);


    document
        .getElementById("profileMelee")
        .textContent =
        displayStat(player.melee);


    document
        .getElementById("profileDistance")
        .textContent =
        displayStat(player.distance);


    document
        .getElementById("profileMagic")
        .textContent =
        displayStat(player.magic);


    document
        .getElementById("profileDefense")
        .textContent =
        displayStat(player.defense);


    document
        .getElementById("profileTotal")
        .textContent =
        total;


    document
        .getElementById("profileUpdate")
        .textContent =
        player.update || "—";


    modal.classList.add(
        "show"
    );

}


// ==========================================
// CLOSE MODAL
// ==========================================

closeModal.addEventListener(
    "click",
    () => {

        modal.classList.remove(
            "show"
        );

    }
);


modal.addEventListener(
    "click",
    event => {

        if (event.target === modal) {

            modal.classList.remove(
                "show"
            );

        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            modal.classList.remove(
                "show"
            );

        }

    }
);


// ==========================================
// ERA 2 AUTO UPDATE
// ==========================================

const ERA2_UPDATE_INTERVAL = 15 * 60 * 1000;

function applyEra2Data(payload) {
    if (!payload?.ok || !Array.isArray(payload.players)) return;

    const incoming = new Map(payload.players.map(player => [player.name.toLowerCase(), player]));

    database.era2 = database.era2.map(player => {
        const fresh = incoming.get(player.name.toLowerCase());
        if (!fresh) return player;

        return {
            ...player,
            level: Number.isFinite(fresh.level) ? fresh.level : null,
            melee: Number.isFinite(fresh.melee) ? fresh.melee : null,
            distance: Number.isFinite(fresh.distance) ? fresh.distance : null,
            magic: Number.isFinite(fresh.magic) ? fresh.magic : null,
            defense: Number.isFinite(fresh.defense) ? fresh.defense : null,
            class: getPlayerClass(fresh),
            update: payload.updatedAt ? new Date(payload.updatedAt).toLocaleString("vi-VN") : "—"
        };
    });
}

async function updateEra2FromOfficialLB() {
    try {
        const response = await fetch("/.netlify/functions/leaderboards", { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const payload = await response.json();
        applyEra2Data(payload);
        if (currentEra === "era2") updatePage();
    } catch (error) {
        console.warn("Era 2 auto-update failed:", error);
    }
}

// ==========================================
// START
// ==========================================

updatePage();

updateEra2FromOfficialLB();
setInterval(updateEra2FromOfficialLB, ERA2_UPDATE_INTERVAL);
