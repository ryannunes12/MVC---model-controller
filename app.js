const produtoController = require('./produtoController');

//CREATE
produtoController.adicionar("Mouse", 50, "Informática", 10, true)
produtoController.adicionar("Teclado", 120, "Informática", 5, true)



//READ
console.log(produtoController.listar())

