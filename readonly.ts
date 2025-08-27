//! readonly

interface IPropsD {
    readonly name: string, // name değeri sadece okunabilir değeri değiştirilemez.
    agee: number
}

let objjj: IPropsD = {
    name:"test",
    agee:20
}

// objjj.name = "test2"