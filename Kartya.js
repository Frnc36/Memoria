// Kartya osztály - egy kártya viselkedését valósítja meg
export default class Kartya {
  constructor(id, fajlnev, szuloElem) {
    this.id = id;
    this.fajlnev = fajlnev;
    this.allapot = false;
    this.blokkolt = false;

    this.divElem = document.createElement("div");
    this.divElem.className = "kartya";

    this.imgElem = document.createElement("img");
    this.imgElem.src = "hatter.jpg";
    this.imgElem.alt = "kártya";

    this.divElem.appendChild(this.imgElem);
    szuloElem.appendChild(this.divElem);

    this.divElem.addEventListener("click", () => {
      if (!this.blokkolt && !this.allapot) {
        this.kattintasTrigger();
      }
    });
  }

  setAllapot() {
    this.allapot = !this.allapot;
    this.setLap();
  }

  getFajlnev() {
    return this.fajlnev;
  }

  setLap() {
    if (this.allapot) {
      this.imgElem.src = this.fajlnev;
    } else {
      this.imgElem.src = "hatter.jpg";
    }
  }

  kattintasTrigger() {
    const esemeny = new CustomEvent("fordit", {
      detail: { id: this.id, kartya: this },
    });
    window.dispatchEvent(esemeny);
  }

  
}
