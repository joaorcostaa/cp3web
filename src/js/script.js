const motos = [

    {
        nome: "Voltz EV1",
        preco: 15000,
        imagem: "./src/img/voltz ev1.webp"
    },

    {
        nome: "Aima M3ZU",
        preco: 10000,
        imagem: "./src/img/moto2.webp"
    },

    {
        nome: "Muuv Custom L",
        preco: 12500,
        imagem: "./src/img/moto3.webp"
    },

    {
        nome: "Voltz EVS",
        preco: 20000,
        imagem: "./src/img/moto4.webp"
    },

    {
        nome: "Shineray SE1",
        preco: 11000,
        imagem: "./src/img/moto5.webp"
    }

]

const divProdutos =
document.getElementById("produtos")

const listaCarrinho =
document.getElementById("listaCarrinho")

const total =
document.getElementById("total")

let carrinho = []


if(divProdutos){

    motos.forEach((moto, indice) => {

        divProdutos.innerHTML += `

            <div class="card">

                <img src="${moto.imagem}">

                <h2>${moto.nome}</h2>

                <p>R$ ${moto.preco}</p>

                <button onclick="comprar(${indice})">
                    Comprar
                </button>

            </div>

        `
    })

}


function comprar(indice){

    carrinho.push(motos[indice])

    atualizarCarrinho()

}


function atualizarCarrinho(){

    listaCarrinho.innerHTML = ""

    carrinho.forEach((item) => {

        listaCarrinho.innerHTML += `

            <li>
                ${item.nome} - R$ ${item.preco}
            </li>

        `

    })

    const totalCompra = carrinho.reduce((acumulador, item) => {

        return acumulador + item.preco

    }, 0)

    total.innerHTML = "R$ " + totalCompra

}


function aplicarDesconto(){

    const totalCompra = carrinho.reduce((acumulador, item) => {

        return acumulador + item.preco

    }, 0)

    const desconto = totalCompra * 0.9

    total.innerHTML =
    "R$ " + desconto

}