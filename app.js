const readlinesync = require('readline-sync') 

const bdProduto = []
let contadorId = 1

class Produto{
    constructor(id, nome, preco, categoria, qtd){
        this.id = id,
        this.nome = nome,
        this.preco = preco,
        this.categoria = categoria,
        this.qtd = qtd
    }

    addEstoque(quantidade){

       this.qtd += quantidade

    }

    //addestoque
    //removerestoque
}


const cadastrarProduto = () => {
    const id = Number(1)
    const nome = readlinesync.question("Digite o nome do produto: ")
    const preco = Number(readlinesync.question(`Digite o preco do ${nome}: `))
    const categoria = Number(readlinesync.question(`Digite a categoria do ${nome}: `))
    const qtd = Number(readlinesync.question(`Digite o estoque do ${nome}: `))

    const novoProduto = new Produto(id, nome, preco, categoria, qtd)
     bdProduto.push(novoProduto)

}

const removerProduto = (indice) =>{
    const posicao = console.log(bdProduto.findIndex(produto => produto.id === indice))
    if(posicao !== indice){
        bdProduto.splice(posicao, 1)
        console.log("removido")
    }
}

const addEstoqueBD = (id, qtd) => {
    const produtoAlterado = bdProduto.find(produto => produto.id === id)
    if(!produtoAlterado){
        console.log('produto n encontrado')
    }
    produtoAlterado.addEstoque(qtd)
}




(function main(){
    cadastrarProduto()
    console.log(bdProduto)
    const name = bdProduto.map((produto) => {
    return produto.nome
    })
    console.log(name)

    
      
}())
let opcao
do{

}while(opcao != 4 )