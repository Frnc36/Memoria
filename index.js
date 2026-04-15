import { kepekLista } from "./kepekLista.js";
import JatekTer from "./JatekTer.js";

document.addEventListener("DOMContentLoaded", () => {
  const jatek = new JatekTer(kepekLista);
  console.log("Memória játék elindult!");
});
