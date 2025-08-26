
document.getElementById('coefficientForm').addEventListener('submit', function(event) {
    event.preventDefault();//POUR GARDER LES RESULTATS EN VISUEL OU POUR LES GARDER TRUE
    var a = parseFloat(document.getElementById('coefficientA').value);
    var b = parseFloat(document.getElementById('coefficientB').value);
    var c = parseFloat(document.getElementById('coefficientC').value);
    var discriminant = b * b - 4 * a * c;

    if (discriminant > 0) {
        var x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        var x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        document.getElementById('resultat').innerHTML = 'Le discriminant vaut: ' + discriminant;
        document.getElementById('result').innerHTML = 'Donc, l\'équation admet deux solutions réelles X\' = ' + x1 + ' et X\'\' = ' + x2;
    } else if (discriminant === 0) {
        var x = -b / (2 * a);
        document.getElementById('resultat').innerHTML = 'Le discriminant vaut: ' + discriminant;
        document.getElementById('result').innerHTML = 'Donc, l\'équation a une solution réelle double : X = ' + x;
    } else {
        document.getElementById('resultat').innerHTML = 'Le discriminant vaut: ' + discriminant;
        document.getElementById('result').innerHTML = 'Donc, l\'équation n\'a pas de solution réelle.';
    }
});
