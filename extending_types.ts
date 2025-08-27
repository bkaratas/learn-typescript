//! extending types

interface Properties1 {
    id?: number,
    name?: string,
    bio?: string
}

interface Properties2 extends Properties1 { // iki interface yi birleştirkik properties2 = pro1 + pro2
    color: string
}

let obj8: Properties2 = { // tam hali 4 tane
    id:1,
    name:"test2",
    bio:"test2",
    color:"red",
}