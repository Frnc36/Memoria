// JatekTer osztály - a játéktér működését valósítja meg
import Kartya from "./Kartya.js";

export default class JatekTer {
  constructor(kartyaLista) {
    this.kartyaLista = kartyaLista;
    this.kivalasztottKartyaLista = [];
    this.kartyak = [];
    this.jatekTerElem = document.getElementById("jatekTer");
    this.init();
  }

  init() {
    this.jatekTerElem.innerHTML = "";
    this.kivalasztottKartyaLista = [];
    this.kartyak = [];

    this.kever();

    for (let i = 0; i < this.kartyaLista.length; i++) {
      const kartya = new Kartya(i, this.kartyaLista[i], this.jatekTerElem);
      this.kartyak.push(kartya);
    }

    window.addEventListener("fordit", (e) => {
      this.kartyaKattintas(e.detail.kartya);
    });

    window.addEventListener("gameBlocked", () => {
      this.kartyak.forEach((k) => (k.blokkolt = true));
    });

    window.addEventListener("gameUnBlocked", () => {
      this.kartyak.forEach((k) => (k.blokkolt = false));
    });
  }

  kever() {
    for (let i = this.kartyaLista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.kartyaLista[i], this.kartyaLista[j]] = [
        this.kartyaLista[j],
        this.kartyaLista[i],
      ];
    }
  }

  kartyaKattintas(kartya) {
    if (this.kivalasztottKartyaLista.length >= 2) {
      return;
    }

    this.kivalasztottKartyaLista.push(kartya);
    kartya.setAllapot();

    if (this.kivalasztottKartyaLista.length === 2) {
      this.ellenorzes();
    }
  }

  ellenorzes() {
    const kartya1 = this.kivalasztottKartyaLista[0];
    const kartya2 = this.kivalasztottKartyaLista[1];

    if (kartya1.getFajlnev() === kartya2.getFajlnev()) {
      this.kivalasztottKartyaLista = [];
    } else {
      this.TriggerBlocked();

      setTimeout(() => {
        kartya1.setAllapot();
        kartya2.setAllapot();
        this.kivalasztottKartyaLista = [];
        this.TriggerUnBlocked();
      }, 1000);
    }
  }

  TriggerBlocked() {
    const esemeny = new CustomEvent("gameBlocked");
    window.dispatchEvent(esemeny);
  }

  TriggerUnBlocked() {
    const esemeny = new CustomEvent("gameUnBlocked");
    window.dispatchEvent(esemeny);
  }

  
}
