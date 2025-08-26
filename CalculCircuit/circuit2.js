document.getElementById('valeurs').addEventListener('submit', function(event) {
    event.preventDefault();//POUR GARDER LES RESULTATS EN VUE OU POUR LES GARDER TRUE
    var a = parseFloat(document.getElementById('R1').value);
    var b = parseFloat(document.getElementById('R2').value);
    var c = parseFloat(document.getElementById('R3').value);
    var d = parseFloat(document.getElementById('R4').value);
    var e = parseFloat(document.getElementById('E').value);
    var I1 = [e*(b + c)] / (a*b + a*c + b*d + b*c + c*d);
    var I2 = e*c / (a*b + a*c + b*d + b*c + c*d);
    var I3 = (e*b) / (a*b + a*c + b*d + b*c + c*d);
    

    document.getElementById('validation').innerHTML= " I1 vaut " + I1 + "A";
    document.getElementById('validation1').innerHTML= " I2 vaut " + I2 + "A";
    document.getElementById('validation2').innerHTML= " I3 vaut " + I3 + "A";
    document.getElementById('validation3').innerHTML= " I4 vaut " + I1 + "A";
    var U1 = a * I1;
    var U2 = b * I2;
    var U3 = d * I1;
    document.getElementById('validation4').innerHTML= " U1 vaut " + U1 + "V";
    document.getElementById('validation5').innerHTML= " U2 vaut " + U2 + "V";
    document.getElementById('validation6').innerHTML= " U3 vaut " + U3 + "V";

});