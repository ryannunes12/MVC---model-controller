let produtos = [];

// CRUD - CREATE, READ, UPDATE, DELETE

// CREATE
function adicionar(nome, preco, categoria, estoque, ativo){

    const produto = {
        id: produtos.lenght + 1,
        nome,
        preco,
        categoria,
        estoque,
        ativo
    }
    produtos.push(produto);
    return produto
}

//adicionar("pro01", 100, "cat01", 50, true)
// console.log(produtos)

function listar(){
    return produtos;
}
//console.log(listar())



module.exports = {
    adicionar,
    listar
}
