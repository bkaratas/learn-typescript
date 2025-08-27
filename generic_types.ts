//! generic types

type ArrType <T> = {
    name:T
}

let arr4: ArrType<string>[] = [
    {
        name:"test" // string
    }
]

let arr5: ArrType<number>[] = [
    {
        name:5 // number
    }
]

// aynı type ı kullanarak farklı tipler verdik