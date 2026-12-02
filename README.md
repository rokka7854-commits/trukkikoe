# Trukkikorttikoe

Suomenkielinen, puhelimella ja tabletilla käytettävä sovellus trukkikokeiden vastaanottamiseen. Opiskelijan useat suoritukset kootaan samaan PDF-raporttiin. Ei kirjautumista eikä palvelimelle tallennettavia opiskelijatietoja.

## Käyttö

1. Avaa sovellus verkkoyhteydessä. Odota yläreunan **Offline-valmis**-ilmoitusta.
2. Asenna selaimen valikosta kotinäytölle (Android: *Asenna sovellus / Lisää aloitusnäyttöön*, iPhone/iPad: Safari → *Jaa → Lisää Koti-valikkoon*).
3. Täytä opiskelijan ja vastaanottajan tiedot. Valitse yksi tai kaksi konetta, koeaika ja lavamäärä. Kahdella koneella on yhteinen ajanotto, lavalaskurit ja tulos; ajoonlähtötarkastukset arvioidaan koneittain. Käyttövoiman ja varusteet voi valita kummallekin koneelle erikseen.
4. Arvioi ajoonlähtötarkastukset ja käyttöönotto. Käynnistä ajanotto erikseen.
5. Kirjaa lavojen poistot ja hyllytykset erillisillä laskureilla. Virheet on ryhmitelty otsikoittain.
6. **Muu virhe · oma pistemäärä** -kohdassa kuvaus ja kokonaisluku 0–1000 ovat pakollisia. Merkinnän voi poistaa tapahtumaluettelosta ennen vahvistusta.
7. Päätä koe, tarkasta kirjaukset ja vahvista tulos. Vahvistettu suoritus lukitaan.
8. Palaa kokeen valintaan seuraavaa koetta varten tai lataa/jaa yhteinen PDF.

## Pisteytys 2.0 · 2.12.2026

Pisteytys noudattaa kouluttajien tarkistamaa luetteloa ja sen tekstimuotoisia täydennyksiä. Kaikki nykyiset kohdat ja pistevalinnat on lueteltu [pisteytystaulukossa](PISTEYTYS.md). Uusi luettelo korvaa vanhan ajovirheluettelon uusissa kokeissa; ajoonlähtötarkastuksen sisältö ja hyväksytty/hylätty-arviointi on säilytetty.

Pystypylväs: 25 / 50 / hylkäys. Vaakapalkki: 10 / 30 / hylkäys. Alavaakatuki ja diagonaali: 10 / 20 / 50. Muiden hyllystön osien ja törmäyssuojien lievät kosketukset: 5–20 p; vakavat: 20–50 p, viiden pisteen välein. Yhdestä osumasta kirjataan yksi vakavuustaso. Hylsy tarkoittaa suoraa hylkäystä.

Oletukset: 25 minuuttia ja 4 lavaa. Tasan 100 pistettä hyväksytään; vasta yli 100 pistettä hylkää. Tasan 25:00 ei ylitä aikarajaa. Hylätty tarkastuskohta lisää 10 p; koko kokeen hylkäys tarkastuksen perusteella on valittavissa asetuksissa. Tarkastuksessa arvioidaan opiskelijan toimintaa; havaittu ja oikein käsitelty laitevika ei sellaisenaan tarkoita opiskelijan hylkäämistä.

Haarukoiden maakosketuksessa valittavana ovat 10 tai 20 pistettä. Kouluttajien kommentissa oleva tarkka ajomatkaraja on vielä avoin eikä sovellus määrää sitä. Vakavassa kosketuksessa muuhun hyllystön osaan oletuksena on sallitun välin alin arvo 20 p; kouluttaja valitsee tilanteen mukaiset pisteet.

Tauko ei kuluta koeaikaa. Puuttuvat lavasiirrot hylkäävät oletuksena. Asetukset kopioidaan kuhunkin kokeeseen. Jo aloitettujen tai vahvistettujen kokeiden pisteitä, rajoja ja alkuperäistä pisteytysversiota ei muuteta. Vanhoja varmuuskopioita voi palauttaa. Versioon 2 siirtyessä tulevien kokeiden vanha oletuslavamäärä 5 vaihtuu 4:ään; erikseen muutetut muut lavamäärät säilyvät. Lavansiirtovaunun meno- ja paluusiirtotehtävä sovitaan kouluttajan kanssa ennen koetta.

## Tiedot ja offline

Tiedot tallentuvat tämän selaimen localStorageen. Sovellus ei lähetä koetietoja GitHubiin tai muulle palvelimelle. PDF muodostetaan laitteella; jakaminen tapahtuu vain käyttäjän valitsemalla tavalla. GitHub Pages vastaanottaa normaalit sivupyynnöt.

Selaimen tietojen tyhjennys tai laitteen vaihto voi poistaa paikalliset tiedot. Tallenna tarvittaessa JSON-varmuuskopio. JSON voidaan palauttaa tähän sovellukseen; PDF on luettava raportti. Varmuuskopiot ja raportit sisältävät opiskelijan tiedot, eikä niitä pidä lisätä tähän julkiseen koodivarastoon.

Ensimmäinen avaus vaatii verkkoyhteyden. Sen jälkeen sovelluksen käyttö ja PDF:n muodostus toimivat välimuistista. Viestin lähettäminen esimerkiksi sähköpostilla voi vaatia verkkoyhteyden. Päivitys aktivoituu, kun kaikki sovelluksen ikkunat suljetaan ja sovellus avataan uudelleen. Versiosta 2 alkaen saatavilla oleva päivitys näkyy myös **Päivitä sovellus** -painikkeena. Painike tallentaa koetiedot ja pyytää vahvistuksen ennen uudelleenavausta; käynnissä oleva ajanotto on ensin pysäytettävä. Vanhemmasta versiosta siirtyessä avaa sovellus verkossa, sulje kaikki sen selainvälilehdet ja sovellusikkunat ja avaa uudelleen. Tarkista yläreunasta **Versio 2.0**. Selain- tai sovellustietoja ei tarvitse tyhjentää.

## Kehitys ja julkaisu

Tavallinen HTML/CSS/JavaScript, ei ulkoisia CDN-riippuvuuksia eikä asennettavia npm-paketteja.

- `node test.cjs` – pisteytyksen ja validoinnin tarkistukset.
- `node build.mjs` – luo vastaavan sivuston `dist/`-hakemistoon paikallista esikatselua varten.
- GitHub Pages: **Deploy from a branch → main → / (root)**.
- Päivityksessä muuta `sw.js`-tiedoston välimuistiversiota, jotta uusi sovellusversio voidaan asentaa.

`src/core.js` sisältää pisteytyksen, `src/app.js` käyttöliittymän, `src/pdf.js` raportin ja `src/pwa.js` offline-/asennustilan. PDF-libin ja Nimbus Sans -fonttien lisenssit ovat mukana tiedostoissa ja THIRD_PARTY_NOTICES.md:ssä.

## Varmistus

Versio 1.0: pisteytyksen automaattiset tarkistukset, selaimessa kokeen aloitus, tarkastukset, lavalaskurit, oman virheen syötevalidointi, vahvistaminen ja PDF-lataus. PDF:n teksti ja ulkoasu tarkastettu. Sovellus avautui ja aiemmat kokeet säilyivät myös esikatselupalvelimen pysäyttämisen jälkeen. Varsinainen Samsung A55/A15- ja tablettilaitetestaus tehdään käytössä.

Versio 2.0: automaattiset tarkistukset kaikille kouluttajien pistearvoille ja valintaväleille, 100/105 pisteen rajoille, kahden koneen asetuksille ja varmuuskopioille sekä vanhojen suoritusten säilymiselle. Selaimessa kokeiltu kahden koneen tarkastukset, 35 ja 15 pisteen erilliset kirjaukset, diagonaalin 50 pisteen osuma, hyväksytty 100 pisteen tulos ja PDF-lataus. PDF:stä tarkastettu koneiden nimet, konekohtaiset tarkastukset, valitut pisteet, sivutus ja rajan sanamuoto.

Versio 2.0.1: hyllyosumat ja muiden hyllyosien säädettävät pisteet näytetään myös pelkän lavansiirtovaunun kokeessa. Vain varsinainen hyllystötyöskentely piilotetaan koneelta, jolla ei tehdä hyllytyksiä.
