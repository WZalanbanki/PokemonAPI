var pokemonData = []
var hely = document.querySelector(".pokemonKartyak")
var PokemonModal = new bootstrap.Modal("#PokeModal")
var kivalasztott = null  

var tipusSzinek = {
    normal: "#D3D1B4",
    fire: "#F6B88A",
    water: "#9DB8F5",
    electric: "#F7E07A",
    grass: "#A9DB8A",
    ice: "#B8E6E3",
    fighting: "#E08A85",
    poison: "#CF8FCD",
    ground: "#EBD598",
    flying: "#C6B8F7",
    psychic: "#F9A0BB",
    bug: "#CAD66A",
    rock: "#D3C57A",
    ghost: "#A894C9",
    dragon: "#9C7CF9",
    dark: "#A38A7A",
    steel: "#CFCFE0",
    fairy: "#EDB5D0"
}

function Szin(elem) {
    var szin = tipusSzinek[elem.types[0].type.name]
    if (szin == undefined) {
        szin = "#D3D1B4"
    }
    return szin
}

function NagyKep(elem) {
    return elem.sprites.other["official-artwork"].front_default
}


function Szam(id) {
    var szam = String(id)
    if (id < 10) {
        szam = "00" + id
    } else if (id < 100) {
        szam = "0" + id
    }
    return "No. " + szam
}

async function Betoltes() {
    try {
        for (let i = 1; i <= 300; i++) {
            var response = await fetch("https://pokeapi.co/api/v2/pokemon/" + i)
            var data = await response.json()
            pokemonData[i] = data
            Kartyacsinalas(data)
        }
    } catch (error) {
        alert(error)
    }
}
Betoltes()

function Kartya(elem) {
    var szin = Szin(elem)
    var kartya = document.createElement("div")
    kartya.classList.add("kartya")

    kartya.innerHTML = `
        <div class="kartyaBelso">
            <div class="kartyaFej">
                <p class="kartyaNev">${elem.name}</p>
                <span class="kartyaHp">HP ${elem.stats[0].base_stat}</span>
            </div>
            <div class="kartyaKep" style="background-color: ${szin}">
                <img src="${NagyKep(elem)}" alt="${elem.name}">
            </div>
            <div class="kartyaAlj">
                <span><span class="tipusPont" style="background-color: ${szin}"></span>${elem.types[0].type.name}</span>
                <span class="kartyaSzam">${Szam(elem.id)}</span>
            </div>
        </div>`

    return kartya
}

function Kartyacsinalas(elem) {
    var gomb = document.createElement("button")
    gomb.classList.add("kartyaGomb")
    gomb.append(Kartya(elem))
    hely.appendChild(gomb)

    gomb.addEventListener("click", function () {
        ModalKinyil(elem.id)
    })
}

async function ModalKinyil(id) {
    kivalasztott = pokemonData[id]
    document.getElementById("modalSzam").textContent = Szam(kivalasztott.id)
    document.getElementById("modalNev").textContent = kivalasztott.name
    document.getElementById("modalKep").src = NagyKep(kivalasztott)
    document.getElementById("modalKep").alt = kivalasztott.name
    document.getElementById("modalKep").style.backgroundColor = Szin(kivalasztott)
    document.getElementById("modalTipus").textContent = kivalasztott.types[0].type.name

    document.getElementById("modalLeiras").textContent = "Betöltés..."
    document.getElementById("modalGyengeseg").textContent = "..."

    PokemonModal.show()

    var response1 = await fetch(kivalasztott.species.url)
    var species = await response1.json()
    var leiras = "Nincs leírás"
    for (let i = 0; i < species.flavor_text_entries.length; i++) {
        if (species.flavor_text_entries[i].language.name == "en") {
            leiras = species.flavor_text_entries[i].flavor_text
        }
    }
    document.getElementById("modalLeiras").textContent = leiras


    var response2 = await fetch(kivalasztott.types[0].type.url)
    var tipusAdat = await response2.json()
    var gyengek = tipusAdat.damage_relations.double_damage_from
    if (gyengek.length > 0) {
        document.getElementById("modalGyengeseg").textContent = gyengek[0].name
    } else {
        document.getElementById("modalGyengeseg").textContent = "nincs"
    }
}

document.getElementById("harcGomb").addEventListener("click", function () {
    alert("Harcolj vele: " + kivalasztott.name) 
})

document.getElementById("csapatGomb").addEventListener("click", function () {
    var helyek = document.querySelectorAll(".csapatHely")
    var berakva = false
    var tele = 0

    for (let i = 0; i < helyek.length; i++) {
        if (berakva == false && helyek[i].querySelector(".kartya") == null) {
            helyek[i].innerHTML = ""
            helyek[i].append(Kartya(kivalasztott))
            berakva = true
        }
        if (helyek[i].querySelector(".kartya") != null) {
            tele = tele + 1
        }
    }

    document.getElementById("csapatSzam").textContent = tele + " / 6"

    if (berakva == true) {
        PokemonModal.hide()
    } else {
        alert("A csapatod megtelt")
    }
})
