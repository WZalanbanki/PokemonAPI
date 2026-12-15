var jatekos = null
var ellenfel = null
var tipp = null

var tipusSzinek = {
    normal: "#D3D1B4", fire: "#F6B88A", water: "#9DB8F5", electric: "#F7E07A",
    grass: "#A9DB8A", ice: "#B8E6E3", fighting: "#E08A85", poison: "#CF8FCD",
    ground: "#EBD598", flying: "#C6B8F7", psychic: "#F9A0BB", bug: "#CAD66A",
    rock: "#D3C57A", ghost: "#A894C9", dragon: "#9C7CF9", dark: "#A38A7A",
    steel: "#CFCFE0", fairy: "#EDB5D0"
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

function Nagy(szo) {
    return szo.charAt(0).toUpperCase() + szo.slice(1)
}


var canvas = document.querySelector(".MyCanvas")
var ctx = canvas.getContext("2d")

function Rajzol() {
    canvas.width = canvas.clientWidth
    canvas.height = canvas.clientHeight

    ctx.beginPath()
    ctx.setLineDash([10, 10])
    ctx.moveTo(canvas.width, 0)
    ctx.lineTo(0, canvas.height)
    ctx.lineWidth = 3
    ctx.strokeStyle = "#44506A"
    ctx.stroke()
}

Rajzol()
window.addEventListener("resize", Rajzol)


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

function KartyaBetesz(hely, elem) {
    var gomb = document.createElement("button")
    gomb.classList.add("kartyaGomb")
    gomb.append(Kartya(elem))
    hely.innerHTML = ""
    hely.append(gomb)

    gomb.addEventListener("click", function () {
        var osszes = document.querySelectorAll(".kartyaGomb")
        for (let i = 0; i < osszes.length; i++) {
            osszes[i].classList.remove("valasztott")
        }
        gomb.classList.add("valasztott")
        tipp = elem
        document.querySelector(".fogadasSzoveg").textContent = "A tipped: " + Nagy(elem.name)
    })
}


function Oldal(en, masik) {
    var cimkek = ["HP", "Támadás", "Védelem", "Sebesség"]
    var helyek = [0, 1, 2, 5]

    var html = `
        <div class="osszFej">
            <p class="osszNev">${en.name}</p>
            <p class="osszTipus">${en.types[0].type.name}</p>
        </div>
        <p class="osszKepesseg">Képesség: <b>${en.abilities[0].ability.name}</b></p>`

    for (let i = 0; i < cimkek.length; i++) {
        var ertek = en.stats[helyek[i]].base_stat
        var masikErtek = masik.stats[helyek[i]].base_stat
        var szazalek = Math.round(ertek / Math.max(ertek, masikErtek) * 100)
        var osztaly = ""
        if (ertek > masikErtek) {
            osztaly = "jobb"
        }

        html += `
        <div class="osszSor">
            <div class="statFej">
                <span>${cimkek[i]}</span>
                <span class="statErtek ${osztaly}">${ertek}</span>
            </div>
            <div class="mertek"><div class="mertekTolt ${osztaly}" style="width: ${szazalek}%"></div></div>
        </div>`
    }
    return html
}

function Harc() {
    var hp1 = jatekos.stats[0].base_stat
    var hp2 = ellenfel.stats[0].base_stat

    while (hp1 > 0 && hp2 > 0) {
        hp2 = hp2 - 10
        if (hp2 > 0) {
            hp1 = hp1 - 10
        }
    }

    if (hp1 > 0) {
        return jatekos
    }
    return ellenfel
}

document.querySelector(".fogadasGomb").addEventListener("click", function () {
    if (tipp == null) {
        alert("Kattints arra a kártyára, amelyik szerinted nyer!")
        return
    }

    this.disabled = true
    var nyertes = Harc()


    setTimeout(function () {
        var hely = document.querySelector(".nyertesKartya")
        hely.append(Kartya(nyertes))
        document.querySelector(".harcNyertes").classList.remove("d-none")
        if (tipp == nyertes) {
            alert(Nagy(nyertes.name) + " nyert!")
        } else {
            alert("Rossz tipp! " + Nagy(nyertes.name) + " nyert.")
        }
    }, 2000)
})

document.querySelector(".ujHarcGomb").addEventListener("click", function () {
    window.location.reload()
})


async function Betoltes() {
    try {
        var jatekosId = sessionStorage.getItem("harcId")

        if (!jatekosId) {
            alert("Válassz egy Pokémont a Pokémonok oldalon, és kattints a 'Harcolj vele' gombra!")
            return
        }

        var ellenfelId = jatekosId
        while (ellenfelId == jatekosId) {
            ellenfelId = Math.floor(Math.random() * 300) + 1
        }

        var response1 = await fetch("https://pokeapi.co/api/v2/pokemon/" + jatekosId)
        jatekos = await response1.json()
        var response2 = await fetch("https://pokeapi.co/api/v2/pokemon/" + ellenfelId)
        ellenfel = await response2.json()

        KartyaBetesz(document.querySelector(".jatekosKartya"), jatekos)
        KartyaBetesz(document.querySelector(".ellenfelKartya"), ellenfel)
        document.querySelector(".osszBal").innerHTML = Oldal(jatekos, ellenfel)
        document.querySelector(".osszJobb").innerHTML = Oldal(ellenfel, jatekos)
    } catch (error) {
        alert(error)
    }
}
Betoltes()