// Steg 1 · Härledd data: lista ut resultatet av filtret varje gång, lagra det inte.
import type { Filter, Pryl } from '../types.ts'

// Ett filter som inte filtrerar bort något. Används som startvärde och vid "Rensa filter".
export const tomtFilter: Filter = {
  sok: '',
  kategori: 'Alla',
  baraLediga: false,
  maxPris: null
}

// UPPGIFT: Returnera de prylar som matchar ALLA delar av filtret (tips: prylar.filter(...)):
//   - namn: innehåller söktexten, oavsett stor/liten bokstav (tips: toLowerCase och includes). Tom text matchar allt.
//   - kategori: "Alla" matchar alla, annars måste kategorin vara samma
//   - baraLediga: om true, visa bara prylar där ledig är true
//   - maxPris: null = ingen gräns, annars prisPerDag <= maxPris
export function filtreraPrylar(prylar: Pryl[], filter: Filter): Pryl[] {
  //void filter;
  return prylar.filter((pryl) => {
    const sokMatch = pryl.namn
      .toLowerCase()
      .includes(filter.sok.toLowerCase().trim())
    const kategoriMatch =
      filter.kategori === 'Alla' || pryl.kategori === filter.kategori
    const ledigMatch = !filter.baraLediga || pryl.ledig
    const prisMatch =
      filter.maxPris === null || pryl.prisPerDag <= filter.maxPris
    return sokMatch && kategoriMatch && ledigMatch && prisMatch
  })
}
