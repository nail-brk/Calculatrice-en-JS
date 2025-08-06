function calculer() {
  const a = parseFloat(document.getElementById("nombre1").value);
  const b = parseFloat(document.getElementById("nombre2").value); //j'utilise parseFloat pour permettre les décimales
  const op = document.getElementById("operation").value;
  //j'utilise getElementById pour récupérer les valeurs des champs de saisie

  let res; //je déclare une variable pour stocker le résultat

  if (isNaN(a) || isNaN(b)) {
    //j'utilise isNaN pour vérifier si les entrées sont des nombres valides
    res = "Entrez deux nombres valides.";
  } else {
    switch (
      op //j'utilise switch pour choisir l'opération à effectuer
    ) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = b === 0 ? "Impossible de diviser par 0" : a / b; //j'empeche la division par zéro
        break;
      default:
        res = "Opération inconnue";
    }
  }

  document.getElementById("resultat").textContent = res; //j'affiche le résultat dans l'élément avec l'id "resultat"
}
