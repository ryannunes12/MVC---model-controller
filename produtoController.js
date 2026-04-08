const produtoModel = require('./produtoModel')

//CREATE
function adicionar(nome, preco, categoria, estoque, ativo){
    return produtoModel.adicionar(nome, preco, categoria, estoque, ativo);
}

//LISTAR
function listar(){
    return produtoModel.listar();
}



module.exports = {
    adicionar,
    listar
}