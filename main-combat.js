let combattant1 = {
  nom: "Goliath",
  vie: 120,
  attaque: 10,
  precision: 0.6,
};

let combattant2 = {
  nom: "David",
  vie: 100,
  attaque: 15,
  precision: 0.9,
};

function attaque(attaquant, adversaire) {
  if (Math.random() < attaquant.precision ) {
    adversaire.vie -= attaquant.attaque;
    console.log(
      `${attaquant.nom} a touché ${adversaire.nom} ! Sa vie s'abaisse à ${adversaire.vie} % de vie.`);
  } else {
    console.log(`${attaquant.nom} a raté son attaque !`);
  }
}

function lancerCombat() {
  while (combattant1.vie > 0 && combattant2.vie > 0) {
    attaque(combattant1, combattant2);
    if (combattant2.vie <= 0) {
      console.log(`${combattant2.nom} est KO ! ${combattant1.nom} est le vainqueur du combat !`);
      break;
    }

    attaque(combattant2, combattant1);
    if (combattant1.vie <= 0) {
      console.log(`${combattant1.nom} est KO ! ${combattant2.nom} est le vainqueur du combat !`);
      break;
    }
  }
}

lancerCombat();
