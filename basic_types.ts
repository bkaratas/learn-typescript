//! basic types - string, number, boolean, undifined, object

let val = "test";
let num:number = 10;
let isDone:boolean = false
let und:undefined = undefined
let arrs:[] = []
let val2 = null; // Object
let val3 = {}

console.log(typeof val)  // String
console.log(typeof arrs)  // Object

// any - unknown

let test: any = "test" // (unsecured)

test = 10
test = false

//? unknown is safer and provides type safety in situations like synchronization.

//! union types

let unio: string | number = 10

//! literal types

let lite: "test2" | "test3" | "test4" = "test2" // It must take one of the values we give statically, it cannot take any other value.

//! array

let arrss: Array<number> // number:[]
arrss = [1,2,3] 


