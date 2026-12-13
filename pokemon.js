var pokemonData = []
var hely = document.querySelector(".pokemonKartyak")
var PokemonModal = new bootstrap.Modal("#PokeModal")
var kivalasztott = null 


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

function Kartyacsinalas(elem) {
    var gomb = document.createElement("button")
    var tarolo = document.createElement("div")
    var kep = document.createElement("img")
    var szovegBlokk = document.createElement("div")
    var szam = document.createElement("p")
    var nev = document.createElement("p")
    var tipus = document.createElement("p")

    gomb.classList.add("kartyaGomb")
    tarolo.classList.add("tarolo")
    szovegBlokk.classList.add("kartyaSzoveg")
    szam.classList.add("dexSzam")
    nev.classList.add("pokeNev")
    tipus.classList.add("tipusSor")

    kep.src = NagyKep(elem)
    kep.alt = elem.name
    szam.textContent = Szam(elem.id)
    nev.textContent = elem.name
    tipus.textContent = elem.types[0].type.name

    szovegBlokk.append(szam, nev, tipus)
    tarolo.append(kep, szovegBlokk)
    gomb.append(tarolo)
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
    document.getElementById("modalTipus").textContent = kivalasztott.types[0].type.name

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
    var helyek = document.querySelectorAll(".csapat div")
    var berakva = false

    for (let i = 0; i < helyek.length; i++) {
        if (berakva == false && helyek[i].innerHTML == "") {
            var kep = document.createElement("img")
            kep.src = NagyKep(kivalasztott)
            kep.alt = kivalasztott.name

            var nev = document.createElement("p")
            nev.textContent = kivalasztott.name

            helyek[i].append(kep, nev)
            berakva = true
        }
    }

    if (berakva == true) {
        PokemonModal.hide()
    } else {
        alert("A csapatod megtelt")
    }
})
