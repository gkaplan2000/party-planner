// === CONSTANTS ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2109-FTB-CT-WEB-PT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// === STATE ===
let PARTIES = []; 
let PARTY = {};

async function getParties(){
    try {
        const response = await fetch(API);
        const result = await response.json();

        PARTIES = result.data;
    } catch (err){
        console.error(err);
    }
}

async function getParty(id){
    try {
        const response = await fetch(API+"/"+id);
        const result = await response.json();

        PARTY = result.data;
    } catch (err){
        console.error(err);
    }
}

// === COMPONENTS ===
function getDetails(){
    const $card = document.createElement("article");
    $card.classList.add("party");

    const {id, name, description, date, location} = PARTY;

    $card.innerHTML = `
    <h3>${name}</h3>
    <p>${date}</p>
    <p>${location}</p>
    <p>${description}</p>
    `

    return $card;
}

function PartyList(){
    const $partyList = document.createElement("article");
    $partyList.classList.add("parties");
    const $parties = PARTIES.map((party) => {
        getParty(party.id);
        const $party = document.createElement("p");
        $party.innerHTML = `<p class=party-name>${party.name}</p>`;
        $party.addEventListener("click", (event) =>{
            getParty(party.id);
            if (document.querySelector(".selected")){
                document.querySelector(".selected").classList.remove("selected");
            }
            document.querySelector(".party-details").replaceChildren(getDetails());
            $party.classList.add("selected");
        });
        return $party;
    });

    $partyList.replaceChildren(...$parties);
    return $partyList;
}



// === RENDER ===
function render(){
    const $app = document.querySelector("#app");
    $app.innerHTML = `
    <h1>Party Planner</h1>
    <div> click on a party name for more details</div>
    <main>
        <article class=list>
            <h2>Upcoming Parties</h2>
            <parties></parties>
        </article>
        <article class=detail>
            <h2>Party Details</h2>
            <section class=party-details></section>
        </article>
    </main>
    `;
    $app.querySelector("parties").replaceWith(PartyList());
}

async function init(){
    await getParties();
    render();
}

init();