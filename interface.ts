//! interface - type

//? interface

interface IProps {
    name:string,
    age?:number // soru işareti koyduğumuz da şu demek oluyor o değer optional yani yoksa hata yaratmaz
}

let obj : IProps = {
    name:"test",
    age:20
}

//? type

type IProps2 = {
    name2 : string,
    age2: number
}

let obj2 : IProps2 = {
    name2:"test",
    age2:20
}


// tek farkı type da yazarken arada eşittir koymak

let arr2 : IProps[] = [ // IProps yerine object[] yazmak yanlış olur çünkü tip kontrolü yapmamış oluruz.
    {
        name:"test",
    },
    {
        name:"test2",
        age:70
    }
]