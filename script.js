// Définir une fonction addition(a, b)
//     Retourner a + b
// Fin de la fonction

// Appeler la fonction addition avec les arguments 5 et 3
// Afficher le résultat

function addition(a, b) {
    return a + b
};
let somme = addition(5, 3);
console.log(somme);


// Définir une fonction soustraction(c, d)
//     Retourner c - d
// Fin de la fonction

// Appeler la fonction soustraction avec les arguments 10 et 4
// Afficher le résultat

function soustraction(c, d) {
    return c - d
}
let difference = soustraction(10, 4)
console.log(difference);

// Définir une fonction multiplication(e, f)
//     Retourner e * f
// Fin de la fonction

// Appeler la fonction multiplication avec les arguments 7 et 6
// Afficher le résultat

function multiplication(e, f) {
    return e * f
}
let produit = multiplication(7, 6)
console.log(produit);

// Définir une fonction division(g, h)
//     Si h est égal à 0
//         Afficher "Erreur : Division par zéro"
//     Sinon
//         Retourner g / h
//     Fin de la condition
// Fin de la fonction

// Appeler la fonction division avec les arguments 20 et 4
// Afficher le résultat

function division(g, h) {
    if (h===0) {
        console.log("Erreur : Division par zéro");        
    } else {
        return g / h
    }
}
let quotient = division(20, 4)
console.log(quotient);

// Définir une fonction calculer(x, y, operation)
//     Si operation est "addition"
//         Retourner x + y
//     Sinon si operation est "soustraction"
//         Retourner x - y
//     Sinon si operation est "multiplication"
//         Retourner x * y
//     Sinon si operation est "division"
//         Si y est égal à 0
//             Afficher "Erreur : Division par zéro"
//         Sinon
//             Retourner x / y
//         Fin de la condition
//     Fin de la condition
// Fin de la fonction

// Appeler la fonction calculer avec les arguments 15, 3 et "multiplication"
// Afficher le résultat

function calculer(x, y, operation) {
    if (operation === "addition") {
        return x + y
    } else if (operation === "soustraction"){
        return x - y
    } else if (operation === "multiplication"){
        return x * y
    } else {
        if (y===0) {
            console.log("Erreur : Division par zéro");        
        } else {
            return x / y
        } 
    }        
    }

let opération = calculer(15, 3, "addition")
console.log(opération);


opération = calculer(15, 3, "soustraction")
console.log(opération);

opération = calculer(15, 3, "multiplication")
console.log(opération);

opération = calculer(15, 3, "division")
console.log(opération);
