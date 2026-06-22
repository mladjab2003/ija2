var paketi = [
    { naziv: "Dnevni ulaz", cena: 500 },
    { naziv: "Mesečna članarina", cena: 3000 },
    { naziv: "6 meseci", cena: 8000 },
    { naziv: "Godišnja članarina", cena: 10000 }
];

function velikoSlovo(tekst) {
    return tekst.charAt(0).toUpperCase() + tekst.slice(1).toLowerCase();
}

function izracunajPopust(cena) {
    return cena - (cena * 0.10);
}

var wrap = document.querySelector(".wrap");

if (wrap) {
    var lista = document.createElement("div");
    lista.innerHTML = "<h2>Paketi</h2>";

    for (var i = 0; i < paketi.length; i++) {
        lista.innerHTML +=
            "<p>" +
            paketi[i].naziv +
            " - " +
            paketi[i].cena +
            " RSD</p>";
    }

    wrap.appendChild(lista);
}

document.addEventListener("DOMContentLoaded", function () {

    var cards = document.querySelectorAll(".card");

    for (var i = 0; i < cards.length; i++) {
        cards[i].addEventListener("mouseover", function () {
            this.style.background = "#ffe6e6";
        });

        cards[i].addEventListener("mouseout", function () {
            this.style.background = "white";
        });
    }

    var form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            var ime = form.querySelector("input").value;
            var email = form.querySelectorAll("input")[1].value;

            var rezultat = document.createElement("div");

            if (ime !== "" && email !== "") {
                rezultat.innerHTML =
                    "<h3>Poruka poslata!</h3>" +
                    "<p>Ime: " + velikoSlovo(ime) + "</p>" +
                    "<p>Email: " + email + "</p>";

                rezultat.style.background = "#28a745";
            } else {
                rezultat.innerHTML =
                    "<h3>Greška!</h3>" +
                    "<p>Popuni sva polja!</p>";

                rezultat.style.background = "#ff0015";
            }

            rezultat.style.color = "white";
            rezultat.style.padding = "15px";
            rezultat.style.marginTop = "15px";
            rezultat.style.borderRadius = "10px";

            form.appendChild(rezultat);

            form.reset();
        });
    }

    var vip = document.createElement("div");

    var cena = izracunajPopust(10000);

    vip.innerHTML =
        "<h2>VIP PONUDA</h2>" +
        "<p>Original cena: 10000 RSD</p>" +
        "<p>Sa popustom: " + cena + " RSD</p>";

    vip.style.background = "black";
    vip.style.color = "white";
    vip.style.padding = "15px";
    vip.style.marginTop = "20px";
    vip.style.borderRadius = "10px";

    if (wrap) {
        wrap.appendChild(vip);
    }
});