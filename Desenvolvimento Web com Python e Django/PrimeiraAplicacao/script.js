//alert("Tudo bem Gabriel?")
var hora = new Date().getHours()
var saudacao
if (hora < 12) {
    saudacao = "Bom dia"
}else if (hora < 18) {
    saudacao = "Boa tarde"
} else {
    saudacao = "Boa tarde"
}

document.getElementById("mensagem").innerHTML = saudacao