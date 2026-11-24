import * as szolgaltatas from "../services/kutya.service.js";

export function listaz(req, res) {
    console.log("       controller: listaz")
    res.json(szolgaltatas.osszesKutya());
}

export function egy(req, res) {
    console.log("       controller: egy")
    const id = Number(req.params.id);
    const kutya = szolgaltatas.kutyaAzonositoval(id);
    if (!kutya) {
    return res.status(404).json({ hiba: "Nincs ilyen kutya." });
    }
    res.json(kutya);
}

export function letrehoz(req, res) {
    console.log("       controller: letrehoz")
    const { nev, fajta, kor } = req.body;
    const kutya = szolgaltatas.ujKutya(nev, fajta, kor);
    res.status(201).json(kutya);
}