var cores = [];
cores.push("Azul", "Verde", "Vermelho");
console.log(cores);
cores[3] = "Amarelo"
console.log(cores)
cores[1] = "roxo"
console.log(cores)
for(var i in cores){
    console.log(cores[i])
}