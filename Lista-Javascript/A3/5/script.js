var Numeros = [1,2,3,4,5,6,7,8,9,10]
function Media(x){
    var y = 0, z = 0;
    for(i in x){
        y += Numeros[i]
    }
    z = y / Numeros.length
    console.log(z)
}
Media(Numeros)