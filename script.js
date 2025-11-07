/*
Exercice 1 : Les Variables
    1. Déclarez les variables suivantes :
*/

/* Un nombre entier avec la valeur 10. */
let nombre = 10

/* Une chaîne de caractères avec le texte "Bonjour". */
let chaineCaractere = "Bonjour"

/* Une variable booléenne avec la valeur true. */
let booleenne = true

/* Un tableau contenant les nombres 1, 2, 3, 4 et 5. */
let tableau = [1, 2, 3, 4, 5]

/* Un objet représentant une personne avec les propriétés nom (avec
votre nom), âge (avec votre âge) et ville (avec votre ville). */
personne = {
    nom: "Arbi",
    age: 30,
    ville: "Tantan"
}

/* Affichez chaque variable dans la console avec un message descriptif. */
console.log(nombre)
console.log(chaineCaractere)
console.log(booleenne)
console.log(tableau)
console.log(personne)

/* Modifier les variables :
Changez la valeur de la chaîne de caractères pour "Bonsoir". */
chaineCaractere = "Bonsoir"
console.log(chaineCaractere)

/* Modifiez la valeur du premier élément du tableau pour 10. */
tableau[0] = 10
console.log(tableau)

/* Ajoutez une nouvelle propriété à l'objet représentant une personne
pour indiquer son métier */
personne.metier = "Etudiant"
console.log(personne)

/* Concaténation et opérateurs :
Créez une nouvelle variable en concaténant la chaîne de caractères
"Il fait beau à" avec la ville de la personne. */
let chaineCaracteres = "Il fait beau à "
let concat = chaineCaracteres + personne.ville
console.log(concat)

/* Créez une variable booléenne indiquant si la longueur de la chaîne
de caractères "Bonsoir" est supérieure à 5. */
let varBooleen = "Bonsoir"
if(varBooleen.length > 5){
    console.log('La Chaine de cararctere ' + varBooleen + ' est supérieure à 5.')
}

/* Affichage final :
Affichez toutes les variables modifiées ou créées dans la console avec
des messages descriptifs. */
console.log('Le nombre entier avec la valeur 10 : ' + nombre)
console.log('Changement de la valeur de la chaîne de caractères par "Bonsoir" : ' + chaineCaractere)
console.log('La variable booléenne avec la valeur true : ' + booleenne)
console.log('tableau contenant les nombres 10, 2, 3, 4 et 5. : ')
console.log(tableau)
console.log('Un objet représentant une personne avec les propriétés nom (avec votre nom), âge (avec votre âge) et ville (avec votre ville) et metier (avec votre metier) : ')
console.log(personne)

/* Exercice 2 : Les Conditions */
/*  Écrivez un programme qui prend un nombre en entrée et affiche "Le
nombre est pair" s'il est pair, sinon affiche "Le nombre est impair" */
let nombreSaisi = document.getElementById('nombre');
let validation = document.getElementById('valider');
let resultat = document.getElementById('resultat');

validation.addEventListener('click', (e) => {
    e.preventDefault();
    //console.log(nombreSaisi)
    let message = " "
    if(nombreSaisi.value % 2 == 0){
        let message = "Le nombre " + nombreSaisi.value +  " est pair"
        resultat.innerHTML = message
        //console.log(message)
    }else{
        let message = "Le nombre " + nombreSaisi.value +  " est impair"
        resultat.innerHTML = message
        //console.log(message)
    }
})

/* Écrivez un programme qui prend un jour de la semaine en entrée (sous
forme de nombre, où 1 correspond à "Lundi", 2 correspond à "Mardi",
etc.) et affiche le nom du jour de la semaine correspondant. */
let valeurSaisi = document.getElementById("nombreChoisi");
let boutonValider = document.getElementById('validerNombreChoisi');
let resultatJour = document.getElementById('jour');

boutonValider.addEventListener('click', (e) => {
    e.preventDefault();
    let val = " "
    switch (valeurSaisi.value){
        case "1":
            val = 'Lundi';
            break;
        case "2":
            val = 'Mardi';
            break;
        case "3":
            val = 'Mercredi';
            break;
        case "4":
            val = 'Jeudi';
            break;
        case "5":
            val = 'Vendredi';
            break;
        case "6":
            val = 'Samedi';
            break;
        default:
            val = 'Dimanche';
    }

    resultatJour.innerHTML = val

})

/* Écrivez un programme qui prend un nombre en entrée et affiche "Positif"
si le nombre est positif, "Négatif" s'il est négatif et "Zéro" s'il est égal à
zéro */
let nombreTapez = document.getElementById('nombreTapez');
let validerNombreTapez = document.getElementById('validerNombreTapez');
let typeNombre = document.getElementById('typeNombre');

validerNombreTapez.addEventListener('click', (e) => {
    e.preventDefault();
    let typeOfNumber = " "

    if(nombreTapez.value > 0){
        typeOfNumber = 'le nombre est positif'
    }else if (nombreTapez.value==0) {
        typeOfNumber = 'le nombre egale à zéro'
    }else{
        typeOfNumber = 'le nombre est négatif'
    }

    typeNombre.innerHTML = typeOfNumber

})

/* Exercice 3 : Les Boucles */
/* Écrivez un programme qui affiche les nombres de 1 à 5 à l'aide d'une
boucle for. */
let afficheNombres = document.getElementById('afficheNombre');
let EcranAfficheNombre = document.getElementById('EcranAfficheNombre')
let affiche = []

afficheNombres.addEventListener('click', (e) => {
    e.preventDefault()
for (let i=1; i<=5; i++){
    affiche[i] = i;
    EcranAfficheNombre.innerHTML = affiche
}
})

/* Écrivez un programme qui affiche les nombres pairs de 2 à 10 à l'aide
d'une boucle while. */
let afficheNombresPaire = document.getElementById('afficheNombrePaire');
let EcranAfficheNombrePaire = document.getElementById('EcranAfficheNombrePaire');
let afficheNombreP = [];
let i = 1;
afficheNombrePaire.addEventListener('click', (e) => {
    e.preventDefault()
while(i<=10){
    if(i % 2 == 0){
        console.log(i);
        afficheNombreP[i] = i;
    }
    i = i + 1;
}
EcranAfficheNombrePaire.innerHTML = afficheNombreP
})

/* Écrivez un programme qui parcourt un tableau de nombres et affiche
chaque élément du tableau. */
let afficheTableau = document.getElementById("afficheTableau");
let EcranAfficheTableau = document.getElementById("EcranAfficheTableau");

afficheTableau.addEventListener('click', (e) => {
    e.preventDefault();
    /*tab.forEach(element => {
        //console.log(element)
        EcranAfficheTableau.innerHTML = element[]

    });*/
    let tab = [1, 2, 3, 4, 5, 6]
    for(let a= 0; a <= tab.length; a++){
        console.log(tab[a]);
        EcranAfficheTableau.innerHTML = tab;
    }
})


/* Écrivez un programme qui recherche un nombre spécifique dans un
tableau et affiche "Nombre trouvé" s'il est trouvé, sinon affiche "Nombre
non trouvé". */
let nombreRecherche = document.getElementById('nombreRecherche');
let afficheRecherche = document.getElementById('afficheRecherche');
let EcranAfficheRecherche = document.getElementById('EcranAfficheRecherche');
let tab3 = ["1", "2", "3", "4", "5", "6"]
let tab2 = [1, 2, 3, 4, 5, 6]

afficheRecherche.addEventListener('click', (e) => {
    e.preventDefault();
 
    for(let b = 0; b <= tab2.length; b++){
        if(nombreRecherche.value == tab2[b]){
            console.log(nombreRecherche.value)
            console.log(tab2[b])
            console.log('Nombre trouvé');
            break;
        }else{
            console.log('Nombre non trouvé');
            break;
        }
    }
})

let tab = [1, 2, 'TTT'];
tab.shift = 'Bonjour';

console.log(tab);
