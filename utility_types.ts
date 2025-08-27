//! utility types

interface User {
    name:string
    age:number
}

const obj5: Partial<User> = { // Partial ile sardığımız da hepsini opsiyonel konuma (?) getirir
    name:"Test"
}

//? Required<User> hepsini zorunlu hale getirir opsiyonel olanları dahi

//? Readonly<User> ise bunlar sadece okunabilir değeri değiştirilemez

//? Pick<User, "name"> burada da diyorum ki user ın içinden sadece name i al

//? Omit de pick in tam tersi yazdığımız kısmı kullanmak istemediğimizi söylüyoruz