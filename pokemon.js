var pokemonok = []
var pokemonData = []
var hely = document.querySelector(".pokemonKartyak")

for (let i = 0; i < 300; i++) {
    pokemonok.push(GetPokemon())
}

async function GetPokemon() {
    try{
        var response = await fetch("https://pokeapi.co/api/v2/pokemon/"+ (pokemonok.length + 1))
        var data = await response.json()
        Kartyacsinalas(data)  
        pokemonData.push(data)
    }catch(error){
        alert(error)
    }
}
function Kartyacsinalas(elem){
    var gomb = document.createElement("button")  //    gomb.innerHTML = `<button data-bs-toggle="modal" data-bs-target="#PokeModal"> </button>`
    var tarolo = document.createElement("div")
    var kep = document.createElement("img")
    var szoveg = document.createElement("p")

    
    tarolo.classList.add("tarolo")
    gomb.classList.add("kartyaGomb")
    tarolo.style.height = 250 + "px";
    tarolo.style.width = 300 + "px";
    kep.src = elem.sprites.front_default;
    kep.style.height = 150 + "px"
    kep.style.width = 150 + "px"
    szoveg.textContent = elem.name;   //elem.stats[0].base_stat + " "+ elem.stats[0].stat.name

    tarolo.append(kep, szoveg)
    gomb.append(tarolo)
    hely.appendChild(gomb)
}
const PokemonModal = new bootstrap.Modal("#PokeModal")
document.querySelector(".kartyaGomb").addEventListener('click', (e)=> ModalKinyil(e))

function ModalKinyil(e){
        document.querySelector(".modal-title").textContent = pokemonData[e].name
        document.querySelector(".modal-body").innerHTML = `<p> ${pokemonData[e].base_stat} ${pokemonData[e].stats[0].stat.name} </p>`
        PokemonModal.show()
}
