//! key of

type Test = {
    a:string,
    b:string,
    c:string
}

type Test2 = keyof Test; // => = "a","b","c"