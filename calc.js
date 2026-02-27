function selectIndex() {
    document.getElementById("select").selectedIndex = "0";
}

function positive() {
    var g = parseFloat(document.getElementById("gauche").value)

    if (g >= 0) {
        calc(this);
        alert('Result: ' + document.getElementById('result').innerHTML);
        console.log('Result: ' + document.getElementById('result').innerHTML);
    } else {
        alert("Error :(");
    }
}

function calc() {

var D = "0";
var A = document.getElementById("gauche").value;
var B = document.getElementById("select").value;
var C = document.getElementById("droite").value;

if (B === "+")
{
D = parseInt(A)+parseInt(C); 
}
else if(B === "-")
{
D = parseInt(A)-parseInt(C);
}
else if(B === "*")
{
D = parseInt(A)*parseInt(C);
}
else if (B === "/")
{
D = parseInt(A)/parseInt(C);
}
else if (B === "%") {
    if (C === "0") {
        alert("It's over 9000!");
        console.log("It's over 9000!");
    } else {
        D = parseInt(A)%parseInt(C);
    }
}
document.getElementById("result").innerHTML = D;
return false;
}


setInterval(function() {alert("Please, use me...")}, 30000);
