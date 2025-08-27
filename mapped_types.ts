//! mapped types

type Properties = "a" | "b" | "c"

type newType = {
    [P in Properties]: number
}

// newType ve NewType ın ikisi de aynı şeyi gösterir

type NewType = {
    a: number,
    b: number,
    c: number
}