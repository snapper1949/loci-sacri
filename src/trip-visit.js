/**
 * Visiting information for the places on "Our trip": entry and tickets, booking, and arriving by van
 * (a passenger van of up to nine seats, which counts as a car in Italy). Checked December 2026
 * against the official sites listed in refs. Prices and hours change.
 */
export const tripVisit = {
 "checked": "December 2026",
 "cities": {
  "rome": {
   "title": "Rome by van",
   "paras": [
    "A passenger van with up to nine seats counts as a car in Rome, so car rules apply. The historic centre is a limited-traffic zone (ZTL Centro Storico), closed to cars without a permit from 6:30 to 18:00 Monday to Friday and from 14:00 to 18:00 on Saturdays, except public holidays, and again from 23:00 to 3:00 on Friday and Saturday nights. Trastevere and the Tridente (around Piazza del Popolo and the Spanish Steps) have their own ZTL hours. Cameras record every plate, and fines run from about €80 to €335.",
    "The whole city inside the Fascia Verde (green belt) is closed from Monday to Saturday to petrol cars up to Euro 2 and diesel up to Euro 3. A rental van will normally be newer than that, but on high-pollution days diesel bans can widen, so check if you are driving a diesel.",
    "The simplest plan is to stay at a hotel with parking outside the ZTL, or to park at an ATAC park-and-ride car park beside a metro station, and to reach the centre by metro, bus, taxi or on foot. Many garages have a height limit of about 2 metres, and a 9-seat van is often taller, so ask your hotel or garage before you arrive. Some garages also charge vans a higher rate.",
    "From the weekend of 19 September 2026 the first stretch of the Via Appia Antica (from Porta San Sebastiano to Via Appia Pignatelli) and part of Via Ardeatina became a traffic-limited zone on Saturdays and Sundays from 7:00 to 19:00. Drivers going to a place inside it, such as the catacombs, may enter but must leave by the same gate the same day. Through traffic is not allowed, and fines begin once the trial ends. On weekdays the road is open."
   ],
   "refs": [
    [
     "Roma Servizi per la Mobilità (official)",
     "https://romamobilita.it/"
    ],
    [
     "ATAC park-and-ride car parks (official)",
     "https://atac.roma.it/en/utility/atac-parking/park-ride-car-parks"
    ],
    [
     "SicurAuto: ZTL Roma, orari 2026",
     "https://www.sicurauto.it/news/attualita-e-curiosita/ztl-roma-orari-mappa-e-permessi/"
    ],
    [
     "Finestre sull'Arte: Appia Antica ZTLT trial from 19 September",
     "https://www.finestresullarte.info/en/news/appia-antica-low-traffic-zone-ztlt-trial-of-electronic-checkpoints-begins-on-september-19"
    ]
   ]
  }
 },
 "places": {
  "st-peter": {
   "entry": "Basilica free. Dome about €17 by stairs (551 steps) or €22 with the lift (320 steps); Necropolis (Scavi) by booking only.",
   "book": "No booking for the basilica; expect security queues. Dome, guided tours and the Necropolis are booked on the basilica's official site.",
   "van": "rome-centre",
   "refs": [
    [
     "St. Peter's Basilica: opening hours (official)",
     "https://www.basilicasanpietro.va/en/opening-hours"
    ],
    [
     "St. Peter's Basilica: tickets and bookings (official)",
     "https://www.basilicasanpietro.va/en/products"
    ],
    [
     "ArtVisitGuide: St. Peter's Dome prices 2026",
     "https://www.artvisitguide.com/st-peters-dome-rome-guide/"
    ]
   ]
  },
  "st-paul": {
   "entry": "Basilica free. Cloister €4 (reduced €3).",
   "book": "No booking needed.",
   "van": "rome-south",
   "refs": [
    [
     "Basilica of St. Paul: timetable (official)",
     "https://basilicasanpaolo.org/en/timetable"
    ]
   ]
  },
  "lateran": {
   "entry": "Basilica free. The cloister, museum and baptistery have their own hours; ask at the desk for the cloister ticket.",
   "book": "No booking needed.",
   "van": "rome-centre",
   "refs": [
    [
     "Archbasilica of St. John Lateran: info and hours (official)",
     "https://www.basilicasangiovanni.va/en/info-e-orari.html"
    ]
   ]
  },
  "scala-santa": {
   "entry": "Holy Stairs free, no reservation. Sancta Sanctorum €3.50.",
   "book": "Groups of more than eight should book.",
   "van": "rome-centre",
   "refs": [
    [
     "Pontifical Sanctuary of the Holy Stairs (official)",
     "https://www.scala-santa.com/homepage/"
    ]
   ]
  },
  "santa-croce": {
   "entry": "Basilica and Chapel of the Relics free.",
   "book": "No booking needed.",
   "van": "rome-centre",
   "refs": [
    [
     "Turismo Roma: Santa Croce in Gerusalemme",
     "https://turismoroma.it/en/places/basilica-santa-croce-gerusalemme"
    ]
   ]
  },
  "maggiore": {
   "entry": "Basilica free. Museum, Loggia of the Blessings with the medieval façade mosaics, Hall of the Popes, Bernini staircase and excavations by ticket from the desk under the portico.",
   "book": "Museum and Loggia visits can be booked by email (visitemuseo.smm@basilica.va). Museum open Monday to Saturday 9:30–18:00, last entry 17:30.",
   "van": "rome-centre",
   "refs": [
    [
     "Turismo Roma: Polo Museale Liberiano",
     "https://www.turismoroma.it/it/luoghi/polo-museale-liberiano"
    ],
    [
     "Basilica of St. Mary Major (official)",
     "https://www.basilicasantamariamaggiore.va/it.html"
    ]
   ]
  },
  "chains": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "cecilia": {
   "entry": "Basilica free. The excavations below and Cavallini's Last Judgment fresco each have a small fee.",
   "book": "Fresco open weekdays 10:30–12:30 only (holidays 11:30–12:30); excavations Monday to Saturday 10:00–12:30 and 16:00–18:00.",
   "van": "rome-trastevere",
   "refs": [
    [
     "Turismo Roma: Santa Cecilia in Trastevere",
     "https://www.turismoroma.it/en/places/basilica-santa-cecilia-trastevere"
    ]
   ]
  },
  "agnese": {
   "entry": "Basilica free. The catacombs are seen only on a guided tour with a ticket.",
   "book": "Check times and tour booking with the basilica (tel. +39 06 86205456).",
   "van": "rome-outer",
   "vanNote": "On Via Nomentana, outside the walls and the ZTL.",
   "refs": [
    [
     "Turismo Roma: Sant'Agnese fuori le mura and Santa Costanza",
     "https://turismoroma.it/en/node/1097"
    ]
   ]
  },
  "lorenzo": {
   "entry": "Free.",
   "van": "rome-outer",
   "vanNote": "Beside the Verano cemetery, outside the ZTL.",
   "refs": [
    [
     "Basilica of San Lorenzo fuori le mura (official)",
     "https://www.basilicasanlorenzofuorilemura.it/"
    ]
   ]
  },
  "callixtus": {
   "entry": "€10 (reduced €7), guided tour only, about 40 minutes.",
   "book": "Tours leave every half hour; online tickets through Opera Romana Pellegrinaggi. Closed Wednesdays, and every year for some weeks in winter: in 2027, 13 January to 10 February, and 11–18 August.",
   "van": "rome-appia",
   "refs": [
    [
     "Catacombs of St. Callixtus: tickets (official)",
     "https://www.catacombesancallisto.it/en/biglietti.php"
    ],
    [
     "Catacombs of St. Callixtus: hours (official)",
     "https://www.catacombesancallisto.it/en/orari.php"
    ]
   ]
  },
  "sebastian": {
   "entry": "Basilica free. Catacombs €10 (reduced €7), only with an internal guide.",
   "book": "Booking recommended. Catacombs open Tuesday to Sunday 9:15–17:15, closed Mondays, and closed 7–27 December 2026.",
   "van": "rome-appia",
   "refs": [
    [
     "Catacombs of San Sebastiano: info (official)",
     "https://www.catacombe.org/info"
    ]
   ]
  },
  "domitilla": {
   "entry": "Ticketed guided tour only.",
   "book": "Groups under 10 need no reservation. Open 9:00–12:00 and 14:00–17:00, closed Tuesdays.",
   "van": "rome-appia",
   "vanNote": "On Via delle Sette Chiese; the part of Via Ardeatina next to it is in the weekend ZTL.",
   "refs": [
    [
     "Catacombs of Domitilla: visit (official)",
     "https://catacombedomitilla.it/en/reserve"
    ],
    [
     "Turismo Roma: Catacombs of Domitilla",
     "https://turismoroma.it/en/places/catacombs-domitilla"
    ]
   ]
  },
  "priscilla": {
   "entry": "€10 (reduced €7), guided tour only, about 45 minutes; €2 extra per ticket when paid online.",
   "book": "Online booking required (free). Tuesday to Saturday 9:30–13:00 and 14:00–17:00, Sunday afternoon; closed Mondays and 11 January to 1 February 2027.",
   "van": "rome-outer",
   "vanNote": "Via Salaria 430, by Villa Ada, outside the ZTL.",
   "refs": [
    [
     "Catacombs of Priscilla: info and reservations (official)",
     "https://catacombepriscilla.com/en/informazioni-en/"
    ]
   ]
  },
  "quo-vadis": {
   "entry": "Free.",
   "van": "rome-appia"
  },
  "tre-fontane": {
   "entry": "Free. The complex is open from 6:45 to 20:45; each of its three churches keeps its own hours.",
   "van": "rome-south",
   "vanNote": "On Via Acque Salvie, south of St. Paul's, outside the ZTL.",
   "refs": [
    [
     "Turismo Roma: Abbazia delle Tre Fontane",
     "https://turismoroma.it/en/places/abbazia-delle-tre-fontane"
    ]
   ]
  },
  "san-clemente": {
   "entry": "Upper church free. Excavations €10 (reduced €7).",
   "book": "Online booking is required for the excavations, with limited places each day. Last entry 12:00 and 17:30.",
   "van": "rome-centre",
   "refs": [
    [
     "Basilica of San Clemente: hours and info (official)",
     "https://basilicasanclemente.com/eng/opening-hours-and-info/"
    ]
   ]
  },
  "mamertine": {
   "entry": "€10 (reduced €5).",
   "book": "Booking optional. Open daily 9:00–17:00.",
   "van": "rome-centre",
   "refs": [
    [
     "Ministry of Culture: Carcere Mamertino",
     "https://cultura.gov.it/luogo/carcere-mamertino-carcer-tullianum"
    ]
   ]
  },
  "pantheon": {
   "entry": "€7 since 1 July 2026 (EU citizens aged 18–25 €2; under 18 free). Free for Mass: Saturday 17:00, Sunday and holidays 10:30.",
   "book": "Tickets by time slot on the Musei Italiani site or app, or at the ticket office. Open daily 9:00–19:00.",
   "van": "rome-centre",
   "refs": [
    [
     "Direzione Musei Roma: Pantheon (official)",
     "https://direzionemuseiroma.cultura.gov.it/en/pantheon"
    ]
   ]
  },
  "grottaferrata": {
   "entry": "Abbey church free. Museum €5 (reduced €2).",
   "book": "Museum open Friday and Saturday 10:00–17:00 and the first and third Sunday morning of the month.",
   "van": "free-town",
   "vanNote": "Outside Rome in the Alban Hills, so no Rome ZTL; park in town.",
   "refs": [
    [
     "Ministry of Culture: Abbazia Greca di San Nilo",
     "https://cultura.gov.it/luogo/abbazia-greca-di-san-nilo"
    ]
   ]
  },
  "gesu": {
   "entry": "Free.",
   "van": "rome-centre",
   "refs": [
    [
     "Turismo Roma: Chiesa del Gesù",
     "https://www.turismoroma.it/it/luoghi/chiesa-del-gesu"
    ]
   ]
  },
  "philip-neri": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "catherine-rome": {
   "entry": "Free. Ask in the sacristy about the Room of St. Catherine.",
   "van": "rome-centre"
  },
  "bartolomeo": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "aloysius": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "monica": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "frances-rome": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "camillus": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "calasanz": {
   "entry": "Free. Ask the Piarist fathers about the saint's rooms.",
   "van": "rome-centre"
  },
  "paul-cross": {
   "entry": "Church free. The Roman houses beneath (Case Romane del Celio) have their own entrance on the Clivus Scauri and their own hours.",
   "van": "rome-centre"
  },
  "labre": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "prassede": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "lucina-gridiron": {
   "entry": "Free. The excavations beneath open only at set times.",
   "van": "rome-centre"
  },
  "cosmedin-valentine": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "bridget": {
   "entry": "Free. Ask ahead to see the rooms of the saints.",
   "van": "rome-centre"
  },
  "popolo": {
   "entry": "Free.",
   "van": "rome-centre",
   "vanNote": "Piazza del Popolo is inside the Tridente ZTL."
  },
  "santa-sabina": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "angeli-martiri": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "trastevere": {
   "entry": "Free.",
   "van": "rome-trastevere"
  },
  "stefano-rotondo": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "santi-apostoli": {
   "entry": "Free.",
   "van": "rome-centre"
  },
  "pudenziana": {
   "entry": "Free. Under renovation until 2027, so parts may be closed.",
   "van": "rome-centre"
  },
  "andrea-fratte": {
   "entry": "Free.",
   "van": "rome-centre"
  }
 },
 "vanZones": {
  "rome-centre": "Inside or beside the ZTL Centro Storico. Don't drive in: park outside the zone and come by metro, bus, taxi or on foot.",
  "rome-trastevere": "In the Trastevere ZTL (closed to cars every morning 6:30–10:00, and on weekend nights). Park outside it and walk in.",
  "rome-appia": "On the old Appian Way. On weekdays you can drive there. On Saturdays and Sundays 7:00–19:00 the road is a ZTL: you may drive in to visit, but must leave by the same gate the same day.",
  "rome-outer": "Outside the walls and the ZTL, so you can drive close. Street parking is tight; a van is easier early in the day.",
  "rome-south": "Outside the walls and the ZTL, so you can drive close.",
  "free-town": "No ZTL issue at the site itself."
 }
};
