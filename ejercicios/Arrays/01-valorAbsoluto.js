/**
 * Crear una funcion que reciba un Array
 * y devuelva sus valores absolutos.
 */
 
 function paraAbsoluto(arr){

   return arr.map(n=>Math.abs(n));
   
  //En la instruccion anterior se aplica una FLAT FUNCTION ARROW, en la cual
  /** al implementar el metodo MAP, pide una function arrow, la cual primero
   * se pone una variable de refencia que es "n", posterior los operadores =>, 
   * se abre llave si es que se usara mas de una linea sino, se puede omitir, 
   * en las llaves debe de ir el bloque de codigo a ejecutar por cada elemento 
   * del array, ya que se uso el metodo MAP.
    * 
   let arr2 = [];
   for (let id in arr){
     if (arr[id]>0){
        arr2[id]=arr[id];
     } else {
       arr2[id]= arr[id]*-1;
     }
   }
   return arr2;
   */
   
 }
 const ns = [-2,3,5,-15];
 const absolutos = paraAbsoluto(ns);
 console.log(absolutos, ns);