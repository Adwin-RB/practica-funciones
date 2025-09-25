//9. Usa una función normal con sort() para ordenar un array de strings alfabéticamente.
function ordenar(array: any[]) {
    return array.sort();
}
 console.log(ordenar(["z", "b" ,"a"]));


 
//10. Escribe una función flecha que use reverse() para invertir el orden de un array. 
function revertir(reverse: string): string {
    return reverse.split("").reverse().join("");
}
console.log(revertir("hola"));

//11.Crea una función normal que use slice() para obtener los primeros 5 elementos de un array. 
function elementos(array: number[])
{
    return array.slice (0,6);
}
console.log(elementos([1,2,3,4,5,6,7,8,9,10]));

//12. Usa una función flecha con splice() para eliminar el segundo elemento de un array.
 const eliminararray = (array: number[]) =>array.splice(2,1)
console.log(eliminararray([1,2,3,4,5,6,7,8,9,10]));

//13. Escribe una función normal que use concat() para unir dos arrays.
function sumaarr(arr: number[], ry: number[]) {
    return arr.concat(ry);
}
console.log(sumaarr([1, 2, 3], [4, 5, 6]));

//16. Escribe una función flecha que use fill() para llenar un array de longitud 5 con ceros. 
const rellenar=()=>Array(2).fill(27);
console.log(rellenar());

//17.Crea una función normal que use indexOf() para encontrar la posición de un elemento.
function indexOf(array: number[], elemento: number): number {
    return array.indexOf(elemento);
}
console.log ([1, 2, 3, 4, 5], 3);












