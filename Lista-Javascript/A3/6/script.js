var pessoa = {}
pessoa.Nome="Pedro"
pessoa.idade= 20
function descricaoPessoa(x){
    console.log(x.Nome, "tem", x.idade, "anos")
}
descricaoPessoa(pessoa)