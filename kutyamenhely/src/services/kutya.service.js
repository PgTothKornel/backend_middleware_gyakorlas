import { adatok } from "../adatok.js";

export function osszesKutya() {
    console.log(" service: osszesKutya")
    return adatok.kutyak;
}

export function kutyaAzonositoval(id) {
    console.log(" service: kutyaAzonositoval")
    return adatok.kutyak.find((x) => x.id === id)
}

export function ujKutya(nev, fajta, kor) {
    console.log(" service: ujKutya, " + nev + ", " + fajta + ", " + kor)
    const kutya = {id: adatok.kovetkezoId, nev, fajta, kor}
    adatok.kutyak.push(kutya)
    adatok.kovetkezoId++;
    return kutya;
}