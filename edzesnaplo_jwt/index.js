import express from 'express'
import jwt from 'jsonwebtoken'

const app = new express();
const port = 3001;

const adatok = {
kovetkezoId: 7,
felhasznalok: [
{ id: 1, nev: "Kiss Anna", email: "anna@pelda.hu", jelszo: "futas123" },
{ id: 2, nev: "Nagy Béla", email: "bela@pelda.hu", jelszo: "uszas123" },
],
edzesek: [
{ id: 1, felhasznaloId: 1, datum: "2026-12-01", tipus: "futás", perc: 30 },
{ id: 2, felhasznaloId: 2, datum: "2026-12-01", tipus: "úszás", perc: 45 },
{ id: 3, felhasznaloId: 1, datum: "2026-12-03", tipus: "fóka", perc: 60 },
{ id: 4, felhasznaloId: 2, datum: "2026-12-04", tipus: "kerékpár", perc: 90 },
{ id: 5, felhasznaloId: 1, datum: "2026-12-05", tipus: "futás", perc: 40 },
{ id: 6, felhasznaloId: 2, datum: "2026-12-06", tipus: "úszás", perc: 50 },
],
};

function naplozo(req,res, next) {
    const ido = new Date().toLocaleString("hu-HU")
    console.log(req.method + " " + req.originalUrl +  " " + ido)

    next()
}

function nemTalalhato(req,res,next) {
    res.status(404).json({hiba:"Nincs ilyen végpont!"})
}

app.use(express.json())
app.use(naplozo)

app.get("/api/edzesek", (req,res) => {
    res.status(200).json(adatok.edzesek)
})




app.use(nemTalalhato)

app.listen(port, (hiba) => {
    if (hiba) throw hiba;
    console.log("Megy a szerver: " + port)
})