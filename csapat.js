var PokemonModal = new bootstrap.Modal("#PokeModal")
var kivalasztott = null

async function ModalKinyil(id) {
    PokemonModal.show()

    try {
        var response = await fetch("https://pokeapi.co/api/v2/pokemon/" + id)
        kivalasztott = await response.json()

        var szin = tipusSzinek[kivalasztott.types[0].type.name] || "#D3D1B4"
        document.querySelector(".modalSzam").textContent = Szam(kivalasztott.id)
        document.querySelector(".modalNev").textContent = kivalasztott.name
        document.querySelector(".modalKep").src = kivalasztott.sprites.other["official-artwork"].front_default
        document.querySelector(".modalKep").alt = kivalasztott.name
        document.querySelector(".modalKep").style.backgroundColor = szin
        document.querySelector(".modalTipus").textContent = kivalasztott.types[0].type.name

        var response1 = await fetch(kivalasztott.species.url)
        var species = await response1.json()
        var leiras = "Nincs leírás"
        for (let i = 0; i < species.flavor_text_entries.length; i++) {
            if (species.flavor_text_entries[i].language.name == "en") {
                leiras = species.flavor_text_entries[i].flavor_text
            }
        }
        document.querySelector(".modalLeiras").textContent = leiras

        var response2 = await fetch(kivalasztott.types[0].type.url)
        var tipusAdat = await response2.json()
        var gyengek = tipusAdat.damage_relations.double_damage_from
        document.querySelector(".modalGyengeseg").textContent = gyengek.length > 0 ? gyengek[0].name : "nincs"
    } catch (error) {
        alert(error)
    }
}

document.querySelector(".harcGomb").addEventListener("click", function () {
    sessionStorage.setItem("harcId", kivalasztott.id)
    window.location.href = "harc.html"
})
var tipusSzinek = {
    normal: "#D3D1B4", fire: "#F6B88A", water: "#9DB8F5", electric: "#F7E07A",
    grass: "#A9DB8A", ice: "#B8E6E3", fighting: "#E08A85", poison: "#CF8FCD",
    ground: "#EBD598", flying: "#C6B8F7", psychic: "#F9A0BB", bug: "#CAD66A",
    rock: "#D3C57A", ghost: "#A894C9", dragon: "#9C7CF9", dark: "#A38A7A",
    steel: "#CFCFE0", fairy: "#EDB5D0"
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

async function getCsapat() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b0fe13386caa748797375/PokemonCsapat");
        var data = await response.json();

        if (data.length == 0) {
            alert("Még nincs mentett csapat");
            return;
        }

        var utolso = data[data.length - 1];
        var ring = document.querySelector(".ring");
        ring.innerHTML = "";

        for (let i = 0; i < utolso.csapat.length; i++) {
            const pokemon = utolso.csapat[i];
            var szin = tipusSzinek[pokemon.type] || "#D3D1B4"
            var kep = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" + pokemon.id + ".png"

            var div = document.createElement("div");
            div.classList.add("kartya");
            div.style.setProperty("--i", i);
            div.style.setProperty("--n", utolso.csapat.length);
            div.innerHTML = `
                <div class="kartyaBelso">
                    <div class="kartyaFej">
                        <p class="kartyaNev">${pokemon.name}</p>
                        <span class="kartyaHp">HP ${pokemon.hp}</span>
                    </div>
                    <div class="kartyaKep" style="background-color: ${szin}">
                        <img src="${kep}" alt="${pokemon.name}">
                    </div>
                    <div class="kartyaAlj">
                        <span><span class="tipusPont" style="background-color: ${szin}"></span>${pokemon.type}</span>
                        <span class="kartyaSzam">${Szam(pokemon.id)}</span>
                    </div>
                </div>`;
            ring.style.height = div.height

             div.addEventListener("click", function () {
                ModalKinyil(pokemon.id)
            })
            ring.append(div);
        }
    } catch (error) {
        alert(error);
    }
}

getCsapat()