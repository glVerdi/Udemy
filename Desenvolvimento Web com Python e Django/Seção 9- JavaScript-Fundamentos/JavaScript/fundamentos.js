//instrução de algo que sera executado
console.log("Quebre 3 ovos")
console.log("Mistura com farinha")
console.log("Leve ao forno")

//Bloco de códigos
{
    console.log("Coma 1 pedaço de pizza")
}

{
    console.log("teste")
    {
        console.log("teste")
        console.log("teste")
    }
}

/* Utiliza variáveis para armazenar valores dentro da aplicaçao, pode haver um valor que é constante (não irá mudar) e pode ter um valor que irá mudar
Variáveis são áreas de memória associadas a um nome, que pode armazenar valores de um determinado tipo. Definindo variáveis: let = "gabriel" (mutável), const PI = 3.14 (imutável), aponta para o local da memória
 Como nomear variáveis
1) não iniciadas com números, apenas letras ou _
2) Não utilizar caracteres especiais como: ç ` ~
3) Não pode ser iguais as palavras reservadas
*/

let altura = 1.70 // 1.70 é atribuido a variável altura
let peso = 70
let resultado = peso / (altura * altura)
const pi = 3.14
let resultadoPi = pi * 2
console.log(resultado)
console.log(resultadoPi)

let nome = "Gabriel" // tipo string
let nome2 = 'Gabriel' // tipo string
let numero = 1200 // tipo inteiro
let decimal = 1200.25 // tipo decimal
let negativo = -1200 // tipo inteiro, mas ele é negativo
let vancarProximoEpisodio = true // tipo booleano

/* Operadores aritméticos
* Somar (+)
* Subtrair (-)
* Multiplicar (*)
* Dividir (/)
*/

/* Precedência de ezecução
0) Parênteses
1) Multiplicação e divisão e começa a executar da esquerda para a direita
2) Adição e subtração e começa a executar da esquerda para a direita 
*/