export function nemTalalhato(req, res) {
    console.log("   middleware: nem-talalhato")
    res.status(404).json({ hiba: "Nincs ilyen végpont." });
}