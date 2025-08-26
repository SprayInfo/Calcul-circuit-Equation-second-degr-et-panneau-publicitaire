function calculIntensite(){
    document.getElementById("noeud").innerHTML = "Loi des noeuds: ";
    document.getElementById("loiNoeud").innerHTML = "I1 = I2 + I3 et I1 = I4";
    document.getElementById("mailles").innerHTML = "Loi des mailles:";
    document.getElementById("maille1").innerHTML = "Maille 1: (R1 + R4).I1 + R2.I2 = E (1)";
    document.getElementById("maille2").innerHTML = "Maille 2: (R1 + R4).I1 + R3.I3 = E (2)";
    document.getElementById("conversion").innerHTML = "Or d'après la loi des noeuds, on a : I1 = I2 + I3 <=> I2 = I1 - I3";
    document.getElementById("changement").innerHTML = "Donc, en changeant I2 dans (1) par (I1 - I3), on obtient (R1 + R2 + R4).I1 - R2.I3 = E (1)";
    document.getElementById("equation").innerHTML = "On a alors un sytème de deux équations à deux inconnus: ";
    document.getElementById("equation1").innerHTML = "(R1 + R2 + R4).I1 - R2.I3 = E (1)";
    document.getElementById("equation2").innerHTML = "(R1 + R4).I1 + R3.I3 = E (2)";
    document.getElementById("methode").innerHTML = "En utilisant la méthode de CRAMER, on a:";
    document.getElementById("determinant").innerHTML = "Le déterminant vaut : D = R1.R3 + R2.R3 + R3.R4 + R1.R2 + R2.R4";
    document.getElementById("determinant1").innerHTML = "Le déterminant de I1 est: D(I1) = E.(R2 + R3)";
    document.getElementById("val1").innerHTML = "Donc I1 = D(I1) / D";
    document.getElementById("valeur1").innerHTML = "Soit I1 = [E.(R2 + R3)] / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)"; 
    document.getElementById("determinant2").innerHTML = "Le déterminant de I3 est: D(I3) = - E.R2";
    document.getElementById("val2").innerHTML = "Donc I3 = D(I3) / D";
    document.getElementById("valeur2").innerHTML = "Soit I3 = (- E.R2) / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loi1").innerHTML = "Revenons alors à la loi d'Ohm: I1 = I2 + I3 <=> I2 = I1 - I3";
    document.getElementById("loi2").innerHTML = "D'où I2 = [ E.(R2 + R3) - E.R2 ] / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loi3").innerHTML = "Soit I2 = E.R3 / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loisdohm").innerHTML = "Lois d'Ohm:";
    document.getElementById("loisdohm1").innerHTML = "Dans AB: U(AB) = R1 x I1 <=> U(AB) = [E.(R1.R2 + R1.R3)] / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loisdohm2").innerHTML = "Dans BC: U(BC) = R2 x I2 <=> U(BC) = (E.R1.R3) / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loisdohm3").innerHTML = "Et/ou U(BC) = R3 x I3 <=> U(BC) = (- E.R1.R2) / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4)";
    document.getElementById("loisdohm4").innerHTML = "Dans CD: U(CD) = R4 x I1 <=> U(CD) = [E.(R4.R2 + R4.R3)] / (R1.R2 + R1.R3 + R2.R4 + R2.R3 + R3.R4) car I1 = I4";

}



