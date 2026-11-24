import * as szolgaltatas from "./src/services/kutya.service.js"

console.log(szolgaltatas.osszesKutya().length);
console.log(szolgaltatas.kutyaAzonositoval(2));
console.log(szolgaltatas.kutyaAzonositoval(99));
console.log(szolgaltatas.ujKutya("Pötyi", "tacskó", 2));
console.log(szolgaltatas.osszesKutya().length);
