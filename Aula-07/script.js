var produto1 = {
    nome : "Coca Cola",
    categoria: "Bebida",
    tamanhos: ["200ml", "Lata", "600ml", "2L"],
    quantidade: 7,
    descricao: function(){
        console.log("O produto ", this.nome, " é da categoria ", this.categoria)
    }
}