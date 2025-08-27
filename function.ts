interface AddProps {
  a: number;
  b: number;
}

const add = ({ a, b }: AddProps): number => {
  // yazdığımız number çıktının tipi
  return a + b;
}; // number yazan yerde void yazsaydı return dönemez çünkü void döndürme demek

//? rest parametreleri

const addd = (a: number, ...arr: number[]): number[] => {
  return arr;
};
console.log(addd(1, 2, 3, 4, 6));
