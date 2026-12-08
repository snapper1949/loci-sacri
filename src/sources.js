import { placeCatholicRefs, catholicFirst } from "./catholic-refs.js";
/**
 * Photo and reference data for each place, keyed by place id.
 *
 * Each entry: [Commons file, photographer, license, Italian Wikipedia title, English Wikipedia title, official website]
 * Photos are the lead image of the place's Wikipedia article (or its Wikidata image), all freely licensed on
 * Wikimedia Commons. Gathered 6 December 2026. Empty strings mean none was found.
 */
export const media = {
  // Trip stops (Dec 2026)
  "todi-fortunato": ["Todi - S.Fortunato.jpg", "gaspa", "CC BY 2.0", "Chiesa di San Fortunato (Todi)", "San Fortunato, Todi", ""],
  "collevalenza": ["Todi - Santuario dell'Amore Misericordioso - 2024-09-30 15-22-06 001.jpg", "Louis Gino Borsella", "CC BY-SA 4.0", "Santuario dell'Amore Misericordioso", "", "http://www.collevalenza.it/"],
  "monte-berico": ["Veneto Vicenza2 Madonna Monte Berico tango7174.jpg", "Tango7174", "CC BY-SA 4.0", "Santuario della Madonna di Monte Berico", "Monte Berico", "http://www.monteberico.it"],
  "bolzano-duomo": ["Duomo di bolzano, 01.JPG", "sailko", "CC BY-SA 3.0", "Duomo di Bolzano", "Bolzano Cathedral", ""],
  "pietralba": ["Maria Weissenstein.jpg", "Rehro", "CC BY-SA 3.0", "Santuario di Pietralba", "", "http://www.pietralba.it"],
  "madonna-corona": ["Santuario Madonna della Corona-ingresso chiesa.JPG", "Llorenzi", "CC BY-SA 3.0", "Santuario della Madonna della Corona", "Sanctuary of Our Lady of the Crown", "http://www.madonnadellacorona.it/"],
  "fidenza-duomo": ["Duomo (Fidenza) - facciata 1 2022-07-18.jpg", "Parma1983", "CC BY-SA 4.0", "Duomo di Fidenza", "Fidenza Cathedral", ""],
  "sarzana-duomo": ["Concathédrale Santa Maria Assunta - Sarzana (IT42) - 2022-08-28 - 6.jpg", "Chabe01", "CC BY-SA 4.0", "Concattedrale di Santa Maria Assunta (Sarzana)", "Sarzana Cathedral", "http://www.cattedraledisarzana.it"],
  "st-peter": ["Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg", "Alvesgaspar", "CC BY-SA 4.0", "Basilica di San Pietro in Vaticano", "St. Peter's Basilica", "https://www.basilicasanpietro.va/"],
  "st-paul": ["StPaul.jpg", "", "CC BY 4.0", "Basilica di San Paolo fuori le mura", "Basilica of Saint Paul Outside the Walls", "http://www.vatican.va/various/basiliche/san_paolo/index_en.html"],
  "lateran": ["San_Giovanni_in_Laterano_2021.jpg", "NikonZ7II", "CC BY-SA 4.0", "Basilica di San Giovanni in Laterano", "Archbasilica of Saint John Lateran", "https://www.basilicasangiovanni.va/"],
  "santa-croce": ["Santa_croce_di_gerusalemme_at_Night.jpg", "Livioandronico2013", "CC BY-SA 4.0", "Basilica di Santa Croce in Gerusalemme", "Santa Croce in Gerusalemme", "http://www.santacroceroma.it/"],
  "maggiore": ["Basilica_di_Santa_Maria_Maggiore_-_Roma.jpg", "NikonZ7II", "CC BY-SA 4.0", "Basilica di Santa Maria Maggiore", "Santa Maria Maggiore", "https://www.basilicasantamariamaggiore.va/it.html"],
  "chains": ["San_Pietro_in_Vincoli_-_esterno.jpg", "", "CC BY 4.0", "Basilica di San Pietro in Vincoli", "San Pietro in Vincoli", "http://www.lateranensi.org/sanpietroinvincoli/"],
  "scala-santa": ["Scala_Santa_(Rome)_01.jpg", "Antoine Taveneaux", "CC BY-SA 3.0", "Scala Santa", "Scala Sancta", "http://www.scala-santa.com/"],
  "cecilia": ["Santa_Cecilia_in_Trastevere_Facade.jpg", "NateBergin", "CC BY 4.0", "Basilica di Santa Cecilia in Trastevere", "Santa Cecilia in Trastevere", "http://www.vicariatusurbis.org/?page_id=188&ID=860"],
  "agnese": ["Sant'Agnese_fuori_le_mura_-_esterno.jpg", "", "CC BY 4.0", "Basilica di Sant'Agnese fuori le mura", "Sant'Agnese fuori le mura", "http://www.santagnese.org/onoriana.htm"],
  "lorenzo": ["Basilica_of_Saint_Lawrence_outside_the_Walls.jpg", "Livioandronico2013", "CC BY-SA 4.0", "Basilica di San Lorenzo fuori le mura", "San Lorenzo fuori le mura", "https://www.basilicasanlorenzofuorilemura.it/"],
  "callixtus": ["Catacombe.jpg", "GerardM", "CC BY-SA 3.0", "Catacombe di San Callisto", "Catacomb of Callixtus", ""],
  "san-clemente": ["Basilica_di_San_Clemente_al_Laterano_-_esterno.jpg", "Labicanense", "CC BY-SA 4.0", "Basilica di San Clemente al Laterano", "San Clemente, Rome", "http://www.basilicasanclemente.com/"],
  "gesu": ["Jesus_Church.jpg", "", "CC BY 4.0", "Chiesa del Gesù", "Church of the Gesù", "http://www.chiesadelgesu.org/"],
  "philip-neri": ["Santa_Maria_in_Vallicella_Facade_a_Roma.jpg", "Wolfgang Moroder", "CC BY-SA 3.0", "Chiesa Nuova (Roma)", "Santa Maria in Vallicella", "http://www.vallicella.org/"],
  "catherine-rome": ["Santa_Maria_sopra_Minerva.jpg", "Merulana", "CC BY-SA 4.0", "Basilica di Santa Maria sopra Minerva", "Santa Maria sopra Minerva", "https://www.santamariasopraminerva.it"],
  "francis": ["Sacro_Convento_(Assisi)_-_Remote_view.jpg", "Stifone", "CC BY-SA 4.0", "Basilica di San Francesco", "Basilica of Saint Francis of Assisi", "http://www.sanfrancescoassisi.org"],
  "clare": ["Santa_Chiara_(Assisi)_01.JPG", "Superchilum", "CC BY-SA 3.0", "Basilica di Santa Chiara", "Basilica di Santa Chiara", "http://www.assisisantachiara.it"],
  "porziuncola": ["Santa_Maria_degli_Angeli_(Porcjunkula).JPG", "Ludmiła Pilecka", "CC BY 3.0", "Porziuncola", "Portiuncula", ""],
  "la-verna": ["Via_Ghibellina,_Chiusi_della_Verna,_Santuario_della_Verna_07.jpg", "Mongolo1984", "CC BY-SA 4.0", "Santuario della Verna", "", "http://www.santuariolaverna.org"],
  "anthony": ["Basilica_of_St._Anthony_in_Padua.jpg", "G41rn8", "CC BY-SA 4.0", "Basilica di Sant'Antonio di Padova", "Basilica of Saint Anthony of Padua", "http://www.basilicadelsanto.org/ita/home.asp"],
  "dominic": ["Bologna_-_Piazza_San_Domenico_(DSCN0004-01-01).jpg", "Maretta Angelini", "CC BY-SA 4.0", "Basilica patriarcale di San Domenico", "San Domenico, Bologna", "https://sandomenicobologna.it"],
  "catherine-siena": ["Siena_-_Basilica_di_San_Domenico.jpg", "Luca Aless", "CC BY-SA 3.0", "Basilica di San Domenico (Siena)", "Basilica of San Domenico, Siena", "http://www.basilicacateriniana.com/"],
  "rita": ["399CasciaSRita.jpg", "Geobia", "CC BY-SA 3.0", "Basilica di Santa Rita da Cascia", "Basilica of Santa Rita of Cascia", "http://www.santaritadacascia.org"],
  "nicholas": ["Bari_BW_2016-10-19_13-35-11_stitch.jpg", "Berthold Werner", "CC BY-SA 3.0", "Basilica di San Nicola", "Basilica of Saint Nicholas, Bari", "http://www.basilicasannicola.it/"],
  "andrew": ["Amalfi_-_Duomo_di_Sant'Andrea.jpg", "Luca Aless", "CC BY-SA 3.0", "Duomo di Amalfi", "Amalfi Cathedral", ""],
  "mark": ["Venezia_Basilica_di_San_Marco_Fassade_2.jpg", "Zairon", "Public domain", "Basilica di San Marco", "St Mark's Basilica", "http://www.basilicasanmarco.it/"],
  "lucy": ["San_Geremia_(Venezia).jpg", "Didier Descouens", "CC BY-SA 4.0", "Chiesa di San Geremia", "San Geremia", "https://www.santuariodilucia.it/"],
  "januarius": ["Naples_Cathedral_-_Duomo_di_Napoli,_Façade_(5315-Pan).jpg", "Marco Ober", "CC BY-SA 4.0", "Duomo di Napoli", "Naples Cathedral", "http://www.duomodinapoli.it/"],
  "milan": ["Milan_Cathedral_from_Piazza_del_Duomo.jpg", "Jiuguang Wang", "CC BY-SA 3.0", "Duomo di Milano", "Milan Cathedral", "https://www.duomomilano.it/it/"],
  "shroud": ["DuomoTorino.jpg", "Eccekevin", "CC BY-SA 4.0", "Duomo di Torino", "Turin Cathedral", ""],
  "monza": ["MB-Monza-Duomo-abside-06.jpg", "Albertomos", "CC BY-SA 3.0", "Basilica di San Giovanni Battista (Monza)", "", ""],
  "loreto": ["Loreto,_Basilica_della_Santa_Casa_06.jpg", "Parsifall", "CC BY 4.0", "Basilica della Santa Casa", "Basilica della Santa Casa", "https://www.santuarioloreto.va/"],
  "orvieto": ["Orvieto-cattedrale02.jpg", "jeffschwartz", "CC BY 2.0", "Duomo di Orvieto", "Orvieto Cathedral", "http://www.opsm.it/"],
  "lanciano": ["1_miracolo.jpg", "AFC photo", "CC BY-SA 3.0", "Miracolo eucaristico di Lanciano", "Eucharistic miracle of Lanciano", "https://www.miracoloeucaristico.eu/"],
  "michael": ["Monte_Sant'Angelo-Basilika01.jpg", "Nikater", "CC BY-SA 3.0", "Santuario di San Michele Arcangelo", "Sanctuary of Monte Sant'Angelo", "http://www.santuariosanmichele.it/"],
  "padre-pio": ["Chiesa_San_Pio_da_Pietrelcina.JPG", "Nikzia", "Public domain", "Santuario di San Pio da Pietrelcina", "Sanctuary of Saint Pio of Pietrelcina", "http://www.conventosantuariopadrepio.it/"],
  "sacro-speco": ["Subiaco_-_Il_Sacro_Speco_di_San_Benedetto.jpg", "Simone Frignani", "CC BY-SA 4.0", "Monastero di San Benedetto (Subiaco)", "", "http://monasterosanbenedettosubiaco.it/"],
  "montecassino": ["MonteCassino_Abbey.jpg", "Monticiano", "CC BY-SA 4.0", "Abbazia di Montecassino", "Abbey of Monte Cassino", "https://abbaziamontecassino.it/"],
  "norcia": ["Basilica_di_San_Benedetto_Norcia_3.jpg", "Silvio Sorcini", "CC BY-SA 4.0", "Basilica di San Benedetto", "Norcia Abbey", "https://it.nursia.org/?lang=it"],
  "zenobius": ["Firenze_-_Cattedrale_di_Santa_Maria_del_Fiore_-_2023-09-21_20-43-59_001.jpg", "FrancescoSchiraldi85", "CC BY-SA 4.0", "Cattedrale di Santa Maria del Fiore", "Florence Cathedral", "https://www.duomofirenze.it/"],
  "volto-santo": ["Lucca_-_Cattedrale_di_San_Martino_01.JPG", "Mongolo1984", "CC BY-SA 4.0", "Cattedrale di San Martino (Lucca)", "Lucca Cathedral", "http://www.museocattedralelucca.it/cattedrale.htm"],
  "apollinare": ["Basilica_di_Sant'Apollinare_in_Classe_-_Ravenna_-.jpg", "Vanni Lazzari", "CC BY-SA 4.0", "Basilica di Sant'Apollinare in Classe", "Basilica of Sant'Apollinare in Classe", "http://www.polomusealeemiliaromagna.beniculturali.it/musei/sant-apollinare-in-classe"],
  "monreale": ["Monreale_Cathedral_exterior_BW_2012-10-09_10-23-10.jpg", "Berthold Werner", "CC BY-SA 3.0", "Duomo di Monreale", "Monreale Cathedral", "http://www.diocesimonreale.it/diocesi/basilica-cattedrale/"],
  "rosalia": ["Cattedrale_di_Palermo._-_panoramio.jpg", "Carlo Pelagalli", "CC BY-SA 3.0", "Cattedrale di Palermo", "Palermo Cathedral", "http://www.cattedrale.palermo.it/"],
  "pellegrino": ["Santuario_Santa_Rosalia_(Palermo).JPG", "Giuseppe ME", "CC BY-SA 4.0", "Santuario di Santa Rosalia", "Santuario di Santa Rosalia, Palermo", "https://santuariosantarosalia.it/"],
  "aquileia": ["Basilica_Patriarcale_(Aquileia)_-_Exterior.jpg", "ThePhotografer", "CC BY-SA 4.0", "Basilica di Santa Maria Assunta (Aquileia)", "Basilica di Santa Maria Assunta, Aquileia", "https://www.basilicadiaquileia.it/it/basilica"],
  "ambrose": ["Milan_Sant'Ambrogio_016_4923.jpg", "Ludvig14", "CC BY-SA 4.0", "Basilica di Sant'Ambrogio", "Basilica of Sant'Ambrogio", "http://www.basilicasantambrogio.it/"],
  "augustine-pavia": ["0311_-_Pavia_-_S._Pietro_-_Facciata_-_Foto_Giovanni_Dall'Orto,_Oct_17_2009.jpg", "Giovanni Dall'Orto", "Attribution", "Basilica di San Pietro in Ciel d'Oro", "San Pietro in Ciel d'Oro", "https://www.basilicasanpietroincieldoro.com"],
  "luke-padua": ["Padova_-_Basilica_di_Santa_Giustina_di_Padova_-_2023-09-25_09-29-18_001.jpg", "Bramfab", "CC BY-SA 4.0", "Basilica di Santa Giustina", "Abbey of Santa Giustina", "https://www.abbaziasantagiustina.org"],
  "matthew-salerno": ["Salerno_2013-05-17_09-37-10.jpg", "Berthold Werner", "CC BY-SA 3.0", "Cattedrale di Salerno", "Salerno Cathedral", "http://www.cattedraledisalerno.it/"],
  "thomas-ortona": ["Basilica_san_tommaso.JPG", "John Talenti", "Public domain", "Basilica di San Tommaso Apostolo", "Basilica of San Tommaso Apostolo, Ortona", "http://www.tommasoapostolo.it"],
  "genoa-baptist": ["Cattedrale_di_San_Lorenzo_in_Genoa.jpg", "Jensens", "CC0", "Cattedrale di San Lorenzo (Genova)", "Genoa Cathedral", ""],
  "bartolomeo": ["Basilica_di_San_Bartolomeo_all'Isola.jpg", "Jose Antonio", "Public domain", "Basilica di San Bartolomeo all'Isola", "San Bartolomeo all'Isola", "http://www.sanbartolomeo.org/"],
  "mantua-blood": ["Mantoue_basilique_saint_andre_bis.jpg", "Velvet", "CC BY-SA 4.0", "Basilica di Sant'Andrea (Mantova)", "Basilica of Sant'Andrea, Mantua", "http://www.santandreainmantova.it/"],
  "prato-girdle": ["Duomo_Prato_01.jpg", "Massimilianogalardi", "CC BY-SA 3.0", "Duomo di Prato", "Prato Cathedral", "https://duomoprato.altervista.org/"],
  "agatha-catania": ["Catania_-_Cattedrale_di_Sant'Agata_02.jpg", "Luca Aless", "CC BY-SA 4.0", "Cattedrale di Sant'Agata", "Catania Cathedral", "http://www.cattedralecatania.it/"],
  "aloysius": ["Church_of_Sant'Ignazio_di_Loyola.jpg", "Fiat 500e", "CC BY 4.0", "Chiesa di Sant'Ignazio di Loyola in Campo Marzio", "Sant'Ignazio, Rome", "http://santignazio.gesuiti.it/"],
  "monica": ["Sant'_Agostino_-_esterno.jpg", "Labicanense", "CC BY 4.0", "Basilica di Sant'Agostino in Campo Marzio", "Sant'Agostino, Rome", "https://www.agostiniani.it/comunita-agostiniane-provincia/basilica-s-agostino-roma/"],
  "frances-rome": ["Santa_Francesca_Romana_Forum_Romanum_Rome.jpg", "Jebulon", "CC0", "Basilica di Santa Francesca Romana", "Santa Francesca Romana", "http://www.sfromana.it/"],
  "camillus": ["Chiesa_di_Santa_Maria_Maddalena_Roma.jpg", "Wilfredo Rodríguez", "CC0", "Chiesa di Santa Maria Maddalena (Roma)", "Santa Maria Maddalena", "https://www.camilliani.org/chiesa-di-santa-maria-maddalena-cenni-storici/"],
  "calasanz": ["Parione_-_S._Pantaleo.JPG", "Croberto68", "Public domain", "Chiesa di San Pantaleo (Roma)", "San Pantaleo, Rome", "https://www.turismoroma.it/it/luoghi/chiesa-di-san-pantaleo"],
  "paul-cross": ["S_John_and_PAul.jpg", "Tyrhénienne", "CC BY 4.0", "Basilica dei Santi Giovanni e Paolo (Roma)", "Santi Giovanni e Paolo al Celio", "https://www.basilicassgiovanniepaolo.it/"],
  "labre": ["Santa_Maria_ai_Monti_-_Esterno.jpg", "Fiat 500e", "CC BY 4.0", "Chiesa di Santa Maria ai Monti", "Santa Maria ai Monti", ""],
  "sebastian": ["San_Sebastiano_fuori_le_mura_(Rome).jpg", "NikonZ7II", "CC BY-SA 4.0", "Basilica di San Sebastiano fuori le mura", "San Sebastiano fuori le mura", "http://www.sansebastianofuorilemura.org/"],
  "prassede": ["Santa_Prassede_Façade.jpg", "Mari27454", "CC BY-SA 3.0", "Basilica di Santa Prassede", "Santa Prassede", "https://santaprassede.wordpress.com/"],
  "lucina-gridiron": ["San_Lorenzo_in_Lucina_-_esterno.jpg", "DellaGherardesca", "CC BY 4.0", "Basilica di San Lorenzo in Lucina", "San Lorenzo in Lucina", "http://www.sanlorenzoinlucina.it/"],
  "cosmedin-valentine": ["Roma,_basilica_di_Santa_Maria_in_Cosmedin_-_Facciata.jpg", "Felix Koenig", "CC BY 4.0", "Basilica di Santa Maria in Cosmedin", "Santa Maria in Cosmedin", "http://www.vicariatusurbis.org/?page_id=188&ID=889"],
  "quo-vadis": ["Domine_quo_vadis_(Santa_Maria_in_Palmis)_-_esterno.jpg", "SonyGM", "CC BY 4.0", "Chiesa del Domine quo vadis", "Santa Maria in Palmis", "http://www.vicariatusurbis.org/Ente.asp?ID=881"],
  "tre-fontane": ["Tre_Fontane_01776.JPG", "Lalupa", "CC BY-SA 3.0", "Abbazia delle Tre Fontane", "Tre Fontane Abbey", "http://www.abbaziatrefontane.it"],
  "mamertine": ["San_Giuseppe_dei_Falegnami_(Roma)_-_Facciata_(Mamertinum).jpg", "ThePhotografer", "CC BY-SA 4.0", "Carcere Mamertino", "Mamertine Prison", "http://musei.beniculturali.it/musei?mid=857&nome=carcere-mamertino"],
  "pantheon": ["Pantheon_(Rome)_-_Right_side_and_front.jpg", "NikonZ7II", "CC BY-SA 4.0", "Pantheon (Roma)", "Pantheon, Rome", "http://www.polomusealelazio.beniculturali.it/index.php?it/232/pantheon"],
  "bridget": ["Regola_-_S._Brigida.JPG", "Croberto68", "Public domain", "Chiesa di Santa Brigida (Roma)", "Santa Brigida, Rome", "http://www.brigidine.org"],
  "grottaferrata": ["GrottaferrataSNiloChiesaEsterno.jpg", "MM", "CC BY-SA 3.0", "Abbazia di Santa Maria di Grottaferrata", "", "https://www.abbaziasannilo.org"],
  "fossanova": ["Abbazia_di_Fossanova_(2026).jpg", "Esniom", "CC BY-SA 4.0", "Abbazia di Fossanova", "Fossanova Abbey", "http://www.abbaziadifossanova.it"],
  "rose-viterbo": ["Chiesa_di_Santa_Rosa_(Viterbo)_-_Esterno.jpg", "ThePhotografer", "CC BY-SA 4.0", "Chiesa di Santa Rosa (Viterbo)", "", ""],
  "goretti-nettuno": ["Nettuno_-_Santuario_di_Santa_Maria_Goretti_07.jpg", "Pietro", "CC BY-SA 4.0", "Santuario di Nostra Signora delle Grazie e di Santa Maria Goretti", "", "http://www.santuarionettuno.it/"],
  "goretti-ferriere": ["Maria_Goretti.jpg", "Giuseppe Brovelli-Soffredini", "Public domain", "Maria Goretti", "Maria Goretti", ""],
  "anagni": ["Cattedrale_di_Santa_Maria_(Anagni)_con_campanile.JPG", "Livioandronico2013", "CC BY-SA 3.0", "Cattedrale di Santa Maria (Anagni)", "Anagni Cathedral", "http://www.cattedraledianagni.it"],
  "domitilla": ["Catacombs_of_Domitila_-_Rome_2016.jpg", "José Luiz", "CC BY-SA 4.0", "Catacombe di Domitilla", "Catacombs of Domitilla", "http://www.domitilla.info/idx.htm?var1=docs/fr01.htm"],
  "priscilla": ["Good_shepherd_01_small.jpg", "Unknown author", "Public domain", "Catacombe di Priscilla", "Catacomb of Priscilla", ""],
  "greccio": ["Sanctuary_of_Greccio.jpg", "Fiat 500e", "CC BY 4.0", "Santuario di Greccio", "Sanctuary of Greccio", ""],
  "san-damiano": ["SanDamianoAssisiDec132023_02.jpg", "Hagai Agmon-Snir", "CC BY-SA 4.0", "Chiesa di San Damiano (Assisi)", "San Damiano, Assisi", "https://www.santuariosandamiano.org/"],
  "san-rufino": ["San_rufino_2023.jpg", "Messer Amanuense Perusino", "CC BY-SA 4.0", "Cattedrale di San Rufino", "Assisi Cathedral", "http://www.diocesiassisi.it/"],
  "eremo-carceri": ["EREMO_DELLE_CARCERI-ASSISI_03.JPG", "Lisa1963", "CC BY-SA 3.0", "Eremo delle Carceri", "Eremo delle Carceri", "https://www.santuarioeremodellecarceri.org"],
  "rivotorto": ["Santuario_del_Sacro_Tugurio_di_Rivotorto.jpg", "Andreas Manessinger", "CC BY-SA 2.0", "Santuario di Rivotorto", "", ""],
  "poggio-bustone": ["Santuario_di_Poggio_Bustone_-_Panoramica.jpg", "LeonardoCiace", "CC BY-SA 4.0", "Santuario di Poggio Bustone", "", ""],
  "ubald": ["187GubbioSUbaldo.jpg", "Geobia", "CC BY-SA 3.0", "Basilica di Sant'Ubaldo", "Basilica of Sant'Ubaldo, Gubbio", "http://www.basilicasantubaldo.net/"],
  "margaret-cortona": ["Cortona,_basilica_di_santa_margherita,_esterno_01.jpg", "Sailko", "CC BY-SA 4.0", "Basilica di Santa Margherita (Cortona)", "Santa Margherita, Cortona", "https://santamargheritadacortona.com"],
  "montefalco": ["Montefalco_-_Chiesa_di_Santa_Chiara.jpg", "Luca Aless", "CC BY-SA 4.0", "Chiesa di Santa Chiara da Montefalco", "", ""],
  "angela-foligno": ["Angela_of_Foligno_1.jpg", "17th-century print", "Public domain", "Angela da Foligno", "Angela of Foligno", ""],
  "valentine-terni": ["Saint-Valentine_Terni.jpg", "supergab", "CC BY-SA 3.0", "Basilica di San Valentino", "", "http://www.sanvalentinoternibasilica.it"],
  "pazzi": ["Careggi,_monastero_di_Santa_Maria_Maddalena_dei_Pazzi_(villa_il_pino),_00.jpg", "Sailko", "CC BY-SA 4.0", "Monastero di Santa Maria Maddalena dei Pazzi", "", ""],
  "antoninus": ["Firenze,_san_marco,_facciata_02.jpg", "Sailko", "CC BY 3.0", "Basilica di San Marco (Firenze)", "", ""],
  "zita": ["Basilica_di_San_Frediano_Lucca.jpg", "Myrabella", "Public domain", "Basilica di San Frediano", "Basilica of San Frediano", "https://www.sanfredianolucca.com/"],
  "gemma": ["Lucca,_monastero-santuario_di_Gemma_Galgani_02.JPG", "Sailko", "CC BY 2.5", "Monastero-santuario di Santa Gemma Galgani", "Sanctuary of Santa Gemma, Lucca", ""],
  "agnes-montepulciano": ["Montepulciano,_sant'agnese,_esterno_02.jpg", "Sailko", "CC BY 3.0", "Chiesa di Sant'Agnese (Montepulciano)", "", ""],
  "catherine-ricci": ["San_Vincenzo_di_notte.jpg", "Massimilianogalardi", "CC BY-SA 3.0", "Basilica dei Santi Vincenzo e Caterina de' Ricci", "Santi Vicenzo e Caterina de' Ricci, Prato", ""],
  "galgano": ["Rotonda_di_Montesiepi_02.JPG", "Sailko", "CC BY 3.0", "Cappella di San Galgano a Montesiepi", "", ""],
  "siena-hosts": ["SienaSanFrancesco.JPG", "Gabbg82", "Public domain", "Basilica di San Francesco (Siena)", "Basilica of San Francesco, Siena", ""],
  "casa-caterina": ["Santuario_di_santa_caterina,_portico_dei_Comuni_d'Italia,_1941-47.jpg", "Sailko", "CC BY 3.0", "Santuario di Santa Caterina (Siena)", "", ""],
  "bolsena": ["Bolsena_-_Chiesa_di_Santa_Cristina_-_Agosto_2015.jpg", "Sidvics", "CC BY-SA 3.0", "Basilica di Santa Cristina", "Basilica of Santa Cristina, Bolsena", "http://www.basilicasantacristina.it"],
  "zeno-verona": ["San_Zeno_Maggiore_1_(14370710737).jpg", "Tony Hisgett", "CC BY 2.0", "Basilica di San Zeno", "Basilica of San Zeno, Verona", "https://www.chieseverona.it/en/our-churches/the-basilica-of-san-zeno"],
  "zaccaria": ["Chiesa_di_San_Zaccaria_Venezia.jpg", "Didier Descouens", "CC BY-SA 4.0", "Chiesa di San Zaccaria", "San Zaccaria, Venice", ""],
  "san-rocco-venice": ["Venezia_(201710)_jm55390.jpg", "joergens.mi", "CC BY-SA 3.0", "Chiesa di San Rocco (Venezia, San Polo)", "San Rocco, Venice", "http://www.scuolagrandesanrocco.it/it/edifici/chiesa/edificio-e-storia/cenno-storico.html"],
  "catherine-bologna": ["Paolo_Monti_-_Servizio_fotografico_(Bologna,_1969)_-_BEIC_6357442.jpg", "Paolo Monti", "CC BY-SA 4.0", "Monastero del Corpus Domini (Bologna)", "Corpus Domini, Bologna", "http://www.santuariocorpusdomini.it"],
  "santo-stefano": ["Bologna_-_Basilica_di_Santo_Stefano_-_2025-09-03_07-56-55_001.jpg", "Vanni Lazzari", "CC BY-SA 4.0", "Basilica di Santo Stefano (Bologna)", "Santo Stefano, Bologna", ""],
  "madonna-san-luca": ["Bologna,_santuario_della_Madonna_di_San_Luca_(04).jpg", "Gianni Careddu", "CC BY-SA 4.0", "Santuario della Madonna di San Luca", "Madonna di San Luca, Bologna", "https://www.santuariodisanluca.it/"],
  "san-vitale": ["Basilica_of_San_Vitale.jpg", "Commonists", "CC BY-SA 4.0", "Basilica di San Vitale (Ravenna)", "Basilica of San Vitale", "https://www.ravennamosaici.it/basilica-di-san-vitale/"],
  "don-bosco": ["Facciata_delle_chiesa_di_Santa_Maria_Ausiliatrice_-_Torino.jpg", "TorinoDoc", "CC BY 4.0", "Santuario di Maria Ausiliatrice", "Basilica of Our Lady Help of Christians, Turin", "https://basilicamariaausiliatrice.it/home-3/?lang=en"],
  "colle-don-bosco": ["Casetta_di_don_Bosco.jpg", "Angros47", "CC BY-SA 4.0", "Colle Don Bosco", "", ""],
  "oropa": ["Santuario_di_Oropa-chiesa_nuova-complesso1.jpg", "Davide Papalini", "CC BY-SA 3.0", "Santuario di Oropa", "Sanctuary of Oropa", "https://www.santuariodioropa.it/"],
  "sacra-michele": ["Sacra_di_San_Michele_luminosa_all'alba.jpg", "Elio Pallard", "CC BY-SA 4.0", "Sacra di San Michele", "Sacra di San Michele", "https://www.sacradisanmichele.com"],
  "varallo": ["Sacro_Monte_(Varallo_Sesia)_20.jpg", "Carlo Dell'Orto", "CC BY-SA 4.0", "Sacro Monte di Varallo", "Sacro Monte di Varallo", "http://www.sacromontedivarallo.org"],
  "cottolengo": ["Piccola_Casa_della_Divina_Provvidenza_Torino.JPG", "Franco56", "Public domain", "Piccola casa della Divina Provvidenza", "", ""],
  "consolata": ["Santuario_della_Consolata_(Turin).JPG", "Georgius LXXXIX", "Public domain", "Santuario della Consolata", "Santuario della Consolata", "http://www.laconsolata.org/"],
  "caravaggio-shrine": ["Caravaggio_Santuario.jpg", "Artemisi", "CC BY-SA 3.0", "Santuario di Santa Maria del Fonte presso Caravaggio", "", "http://www.santuariodicaravaggio.it"],
  "angela-merici": ["Chiesa_di_Sant'Angela_Merici_da_via_Moretto_Brescia.jpg", "Wolfgang Moroder", "CC BY-SA 3.0", "Chiesa di Sant'Angela Merici (Brescia)", "Sant'Angela Merici, Brescia", ""],
  "santa-giulia": ["Museo_di_Santa_Giulia_chiese_Santa_Giulia_San_Salvatore_Brescia.jpg", "Wolfgang Moroder", "CC BY-SA 3.0", "Monastero di Santa Giulia", "", "http://www.bresciamusei.com/"],
  "homobonus": ["Cremona_-_Duomo_di_Cremona_-_2024-09-25_17-25-29_011.JPG", "Parsifall", "CC BY-SA 4.0", "Duomo di Cremona", "Cremona Cathedral", "http://www.cattedraledicremona.it/"],
  "abbondio": ["Basilica_vista_frontale.jpg", "Maurizio Moro5153", "CC BY-SA 4.0", "Basilica di Sant'Abbondio", "Basilica of Sant'Abbondio", "http://www.santabbondio.eu"],
  "certosa-pavia": ["Certosa_di_Pavia_29_(cropped).jpg", "FrDr", "CC BY-SA 4.0", "Certosa di Pavia", "Certosa di Pavia", "https://museilombardia.cultura.gov.it/musei/museo-della-certosa-di-pavia/"],
  "trent-council": ["Chiesa_di_Santa_Maria_Maggiore_(Trento).jpg", "Matteo Ianeselli", "CC BY-SA 3.0", "Chiesa di Santa Maria Maggiore (Trento)", "Santa Maria Maggiore, Trento", "https://www.comune.trento.it/Aree-tematiche/Turismo/Visitare/Chiese/Basilica-di-Santa-Maria-Maggiore"],
  "grado": ["Basilika_Eufemia_Grado.jpg", "British", "CC BY-SA 3.0", "Basilica di Sant'Eufemia (Grado)", "Basilica of Sant'Eufemia, Grado", ""],
  "aosta-orso": ["Aosta_Sant_Orso.jpg", "Laurom", "CC BY-SA 4.0", "Collegiata di Sant'Orso", "Collegiate church of Saint Ursus", ""],
  "passignano": ["Badiaapassignano_panorama.jpg", "Vignaccia76", "CC BY-SA 3.0", "Abbazia di San Michele Arcangelo a Passignano", "Badia di Passignano", "https://www.badiapassignano.com/"],
  "vallombrosa": ["Reggello_-_Chiesa_di_Santa_Maria_Assunta_-_2024-09-01_22-20-50_001.jpg", "Anna.Massini", "CC BY-SA 4.0", "Abbazia di Vallombrosa", "Vallombrosa Abbey", "http://www.vallombrosa.it/"],
  "guardia": ["Nostra_signora_della_guardia2.jpg", "Racchets", "CC BY-SA 3.0", "Santuario di Nostra Signora della Guardia", "Shrine of Nostra Signora della Guardia", "http://www.santuarioguardia.it/"],
  "savona-mercy": ["Savona_Santuario_di_Nostra_Signora_della_Misericordia_001.JPG", "Mattana", "CC BY-SA 3.0", "Santuario di Nostra Signora della Misericordia (Savona)", "Sanctuary of Nostra Signora della Misericordia", "https://www.santuariosavona.eu/"],
  "castiglione": ["Aloysius_Gonzaga_child.jpg", "Unknown author", "Public domain", "Luigi Gonzaga", "Aloysius Gonzaga", ""],
  "moscati": ["Chiesa_del_Gesu_Nuovo.jpg", "Vitold Muratov", "CC BY-SA 4.0", "Chiesa del Gesù Nuovo", "Gesù Nuovo", ""],
  "catacombs-gennaro": ["Catacombe_di_San_Gennaro_023.jpg", "Dominik Matus", "CC BY-SA 4.0", "Catacombe di San Gennaro", "Catacombs of San Gennaro", "https://www.catacombedinapoli.it/it"],
  "alphonsus": ["Pagani-basi.jpg", "Bocachete", "Public domain", "Basilica di Sant'Alfonso Maria de' Liguori", "", ""],
  "gerard-majella": ["Basilica_San_Gerardo_Materdomini_Caposele_Avellino,_Italy.jpg", "Gerrusson", "CC BY-SA 3.0", "Santuario di San Gerardo Maiella", "Sanctuary of San Gerardo Maiella", "http://www.sangerardo.eu"],
  "montevergine": ["Montevergine_1.jpg", "Mentnafunangann", "CC BY-SA 3.0", "Santuario di Montevergine", "Sanctuary of Montevergine", "http://www.santuariodimontevergine.com/"],
  "pompeii-rosary": ["Sanctuarium_Beatae_Mariae_Virginis_Pompeianum.jpg", "Leandro Neumann Ciuffo", "CC BY 2.0", "Santuario della Beata Vergine del Rosario di Pompei", "Shrine of the Virgin of the Rosary of Pompei", "http://www.santuario.it/"],
  "pietrelcina": ["Pietrelcina_-_Centro_Storico_-_Veduta_del_\"Morgione\".jpg", "Urpcomunepietrelcina", "CC BY-SA 4.0", "Pietrelcina", "Pietrelcina", "http://www.pietrelcina.com"],
  "paola": ["SantuarioPaolaFacciata.jpg", "Villese92", "Public domain", "Santuario di San Francesco da Paola (Paola)", "", "http://www.santuariopaola.it/nuovo/"],
  "serra-bruno": ["Certosa_Serra_San_Bruno_-_Interno.jpg", "GJo", "CC BY-SA 3.0", "Certosa di Serra San Bruno", "", "http://www.certosini.info/"],
  "otranto": ["Otranto_BW_2016-10-18_16-31-00.jpg", "Berthold Werner", "CC BY-SA 3.0", "Cattedrale di Otranto", "Otranto Cathedral", ""],
  "celestine": ["Facciata_della_Basilica_di_Santa_Maria_di_Collemaggio.jpg", "Verdenex84", "CC BY-SA 4.0", "Basilica di Santa Maria di Collemaggio", "Santa Maria di Collemaggio", "http://www.santamariadicollemaggio.it/"],
  "bernardine-aquila": ["Basilica_di_San_Bernardino_(facciata).jpg", "Lasacrasillaba", "CC BY-SA 4.0", "Basilica di San Bernardino", "Basilica of San Bernardino", "http://www.basilicasanbernardino.it/"],
  "gabriel-sorrowful": ["Santuario_San_Gabriele_dell'Addolorata_Abruzzo_12.JPG", "freegiampi", "CC BY-SA 2.5", "Santuario di San Gabriele dell'Addolorata", "St. Gabriel's shrine", "http://www.sangabriele.org/"],
  "manoppello": ["Manoppello_volto_santo_01.jpg", "Ra Boe", "CC BY-SA 2.5", "Basilica del Volto Santo", "", "https://www.voltosanto.it"],
  "tolentino": ["Basilica_di_S._Nicola_Tolentino.jpg", "Alberto.gina", "CC BY-SA 4.0", "Basilica di San Nicola da Tolentino", "Basilica of Saint Nicholas of Tolentino", "http://www.sannicoladatolentino.it/"],
  "ciriaco": ["Cattedrale_di_San_Ciriaco_(Ancona).JPG", "Austroungarika", "CC BY 3.0", "Duomo di Ancona", "Ancona Cathedral", ""],
  "lucia-sepolcro": ["S.Lucia_al_sepolcro2.JPG", "Davide Mauro", "CC BY-SA 2.5", "Santuario di Santa Lucia al Sepolcro", "", "http://www.basilicasantalucia.com/"],
  "syracuse-duomo": ["SiracusaCathedral-pjt1.jpg", "pjt56", "CC BY-SA 3.0", "Duomo di Siracusa", "Cathedral of Syracuse", ""],
  "syracuse-tears": ["Basilica_Santuario_Madonna_delle_Lacrime_di_Siracusa_(cropped).jpg", "Simone Tinella", "CC BY-SA 4.0", "Basilica santuario Madonna delle Lacrime", "Madonna delle Lacrime, Siracusa", "http://www.madonnadellelacrime.it"],
  "tindari": ["Patti_-_santuario_nuovo_di_Tindari_-_2026-09-06_15-35-14_002.jpg", "Matthias Süßen", "CC BY-SA 4.0", "Santuario di Tindari", "", ""],
  "trapani-madonna": ["Trapani_BW_2012-10-10_11-31-55_1.JPG", "Berthold Werner", "CC BY-SA 3.0", "Basilica santuario di Maria Santissima Annunziata", "Madonna of Trapani", "http://www.madonnaditrapani.org"],
  "palatine": ["Cappella_Palatina,_Palermo._Vista_dell'interno_e_abside.jpg", "Gennadii Saus i Segura", "CC BY-SA 4.0", "Cappella Palatina (Palermo)", "Cappella Palatina", "http://www.cappellapalatinapalermo.it"],
  "cefalu": ["Cefalu_Cathedral_exterior_BW_2012-10-11_12-13-18.jpg", "Berthold Werner", "CC BY-SA 3.0", "Duomo di Cefalù", "Cefalù Cathedral", "https://duomocefalu.it"],
  "bonaria": ["Basilica_di_Bonaria.JPG", "Angelo", "CC BY-SA 4.0", "Santuario di Nostra Signora di Bonaria", "Shrine of Our Lady of Bonaria", "https://www.bonaria.eu/"],
  "cagliari-martyrs": ["Cagliari_kathedrale_fassade01.jpg", "", "CC BY-SA 3.0", "Cattedrale di Santa Maria (Cagliari)", "Cagliari Cathedral", "http://www.duomodicagliari.it/"],
  "efisio": ["SEfisioCA.jpg", "Giova81", "CC BY-SA 3.0", "Chiesa di Sant'Efisio (Cagliari)", "", "http://www.arcisantefisio.it/cagliari.html"],
  "san-gavino": ["Basilica_Di_San_Gavino_01.jpg", "Mihael Grmek", "CC BY-SA 3.0", "Basilica di San Gavino, San Proto e San Gianuario", "Basilica of San Gavino", ""],
  "antioco": ["Basilica_di_Sant'Antioco_Martire.jpg", "grego1402", "CC BY 2.0", "Basilica di Sant'Antioco Martire", "", ""],
  "matera": ["\"1993_wurden_die_Sassi_di_Matera_als_einzigartiges_Zeugnis_der_Grottenkultur_zum_Weltkulturerbe_erklärt\"_08.jpg", "Holger Uwe Schmitt", "CC BY-SA 4.0", "Sassi di Matera", "Sassi di Matera", "http://www.sassidimatera.it"],
  "acutis": ["316AssisiSMariaMaggiore.jpg", "Geobia", "CC BY-SA 3.0", "Chiesa di Santa Maria Maggiore (Assisi)", "Santa Maria Maggiore, Assisi", "http://www.assisisantuariospogliazione.com/"],
  "frassati": ["PierGiorgioFrassati-Présentation.jpg", "Luciana Frassati", "Public domain", "Pier Giorgio Frassati", "Pier Giorgio Frassati", ""],
  "leopold-mandic": ["Santuario_di_San_Leopoldo_Mandic_1.JPG", "Janezdrilc", "CC0", "Santuario di San Leopoldo Mandic", "Sanctuary of Leopold Mandic", "http://www.leopoldomandic.it/"],
  "castelpetroso": ["Basilica_minore_dell'Addolorata_(Castelpetroso)03.jpg", "Asia", "CC BY-SA 4.0", "Basilica santuario di Maria Santissima Addolorata", "Basilica of Our Lady of Sorrows, Castelpetroso", "http://www.santuarioaddolorata.it/"],
  "catherine-genoa": ["Genova_Chiesa_Annunziata_Portoria.jpg", "Bbruno", "CC BY-SA 3.0", "Chiesa della Santissima Annunziata di Portoria", "", ""],
  "sotto-il-monte": ["Sotto_il_Monte_panorama.jpg", "Luigi Chiesa", "CC BY 3.0", "Sotto il Monte Giovanni XXIII", "Sotto il Monte Giovanni XXIII", "https://www.comune.sottoilmontegiovannixxiii.bg.it/"],
  "gianna-molla": ["GiannaBerettaMolla.jpg", "Unknown author", "Public domain", "Gianna Beretta Molla", "Gianna Beretta Molla", ""],
  "bakhita": ["Chiesa_della_Sacra_Famiglia_2.jpg", "Belllissimo", "CC BY-SA 4.0", "Chiesa della Sacra Famiglia (Schio)", "", ""],
  // Cathedrals and major basilicas (basilicas.js)
  "popolo": ["Church_St_Maria_del_popolo_1.jpg", "Karelj", "Public domain", "Basilica di Santa Maria del Popolo", "Santa Maria del Popolo", "https://santamariadelpopoloroma.it/"],
  "santa-sabina": ["Santa_Sabina_(Rome)_-_Esterno.jpg", "Fiat 500e", "CC BY-SA 4.0", "Basilica di Santa Sabina", "Santa Sabina", "https://basilicasantasabina.it/"],
  "angeli-martiri": ["Basilica_di_Santa_Maria_degli_Angeli_e_dei_Martiri_-_22-11-2019.jpg", "Gustavo La Pizza", "CC BY-SA 4.0", "Basilica di Santa Maria degli Angeli e dei Martiri", "Santa Maria degli Angeli e dei Martiri", "http://www.santamariadegliangeliroma.it"],
  "trastevere": ["01_Santa_Maria_in_Trastevere_Facade.jpg", "NateBergin", "CC BY 4.0", "Basilica di Santa Maria in Trastevere", "Santa Maria in Trastevere", ""],
  "stefano-rotondo": ["RomaSStefanoRotIngresso.JPG", "MM", "Public domain", "Basilica di Santo Stefano Rotondo al Celio", "Santo Stefano al Monte Celio", ""],
  "santi-apostoli": ["Roma,_santi_apostoli,_facciata_00.jpg", "Sailko", "CC BY 3.0", "Basilica dei Santi XII Apostoli", "Santi Apostoli, Rome", "https://santiapostoli.it"],
  "pudenziana": ["Santa_Pudenziana_-_esterno.jpg", "Rione I Monti", "CC BY 4.0", "Basilica di Santa Pudenziana", "Santa Pudenziana", "http://www.stpudenziana.org/"],
  "andrea-fratte": ["Facciata_esterna_Chiesa.jpg", "GiulioTivoli", "CC BY-SA 4.0", "Basilica di Sant'Andrea delle Fratte", "Sant'Andrea delle Fratte", "https://www.madonnadelmiracolo.it/"],
  "santa-croce-florence": ["ITA_Firenze_Basilica_di_Santa_Croce_2.jpg", "Grueslayer", "CC BY-SA 4.0", "Basilica di Santa Croce", "Santa Croce, Florence", "https://www.santacroceopera.it"],
  "santa-maria-novella": ["Florencia_-_Firenze_-_Basilica_de_Santa_Maria_Novella_-_Exterior_-_01.jpg", "Xosema", "CC BY-SA 4.0", "Basilica di Santa Maria Novella", "Santa Maria Novella", "https://www.smn.it"],
  "san-lorenzo-florence": ["Florencia,_Italia_-_panoramio_(2).jpg", "Nelson Pérez", "CC BY-SA 3.0", "Basilica di San Lorenzo (Firenze)", "Basilica of San Lorenzo, Florence", "http://www.sanlorenzofirenze.it"],
  "san-miniato": ["Sanminiato.jpg", "", "Public domain", "Basilica di San Miniato al Monte", "San Miniato al Monte", "http://www.sanminiatoalmonte.it/"],
  "carmine-florence": ["Piazza_del_Carmine,_veduta_sulla_chiesa_del_carmine.jpg", "Francesco Bini", "CC BY-SA 4.0", "Basilica di Santa Maria del Carmine (Firenze)", "Santa Maria del Carmine, Florence", "https://bigliettimusei.comune.fi.it/4_cappella-brancacci/#info"],
  "salute": ["Santa_Maria_della_Salute_from_Hotel_Monaco.jpg", "Wolfgang Moroder", "CC BY-SA 3.0", "Basilica di Santa Maria della Salute", "Santa Maria della Salute", "https://basilicasalutevenezia.it/"],
  "zanipolo": ["Basilica_dei_Santi_Giovanni_e_Paolo.jpg", "kallerna", "CC BY-SA 4.0", "Basilica dei Santi Giovanni e Paolo (Venezia)", "Santi Giovanni e Paolo, Venice", "https://santigiovanniepaolo.it/"],
  "san-giorgio-maggiore": ["Basilica_di_San_Giorgio_Maggiore_(Venice).jpg", "Didier Descouens", "CC BY-SA 4.0", "Basilica di San Giorgio Maggiore", "San Giorgio Maggiore (church), Venice", "https://www.abbaziasangiorgio.it"],
  "torcello": ["Torcello.jpg", "", "Public domain", "Basilica di Santa Maria Assunta (Torcello)", "Torcello Cathedral", ""],
  "grazie-milan": ["3048_-_Milano_-_S._Maria_delle_Grazie_-_Facciata_-_Foto_Giovanni_Dall'Orto_-_6-Mar-2008.jpg", "Giovanni Dall'Orto", "Attribution", "Chiesa di Santa Maria delle Grazie (Milano)", "Santa Maria delle Grazie, Milan", "https://legraziemilano.it/"],
  "eustorgio": ["7172MilanoSEustorgio.JPG", "Geobia", "CC BY-SA 3.0", "Basilica di Sant'Eustorgio", "Basilica of Sant'Eustorgio", "http://www.santeustorgio.it/"],
  "modena": ["Duomo_di_Modena_20.JPG", "Mongolo1984", "CC BY-SA 4.0", "Duomo di Modena", "Modena Cathedral", "http://www.duomodimodena.it/"],
  "ferrara": ["Ferrara_02.jpg", "Herbert Ortner", "CC BY 2.5", "Cattedrale di San Giorgio (Ferrara)", "Ferrara Cathedral", "https://cattedralediferrara.it/"],
  "parma": ["Parma_-_Italy_-_July_7th_2013_-_07.jpg", "Norbert Nagel", "CC BY-SA 3.0", "Duomo di Parma", "Parma Cathedral", "https://www.piazzaduomoparma.com/la-piazza/cattedrale/"],
  "padua-duomo": ["Duomo_(Padua)_-_Facade.jpg", "Didier Descouens", "CC BY-SA 4.0", "Duomo di Padova", "Padua Cathedral", ""],
  "verona-duomo": ["Italy_-_Verona_-_Cathedral.jpg", "Arne Müseler", "CC BY-SA 3.0 de", "Duomo di Verona", "Verona Cathedral", "http://www.cattedralediverona.it"],
  "como-duomo": ["Duomo_di_Como_-_panoramio_(2).jpg", "Mister No", "CC BY 3.0", "Duomo di Como", "Como Cathedral", "https://www.cattedraledicomo.it/"],
  "bergamo-duomo": ["Bergamo_katedra_03.jpg", "Andrzej Otrębski", "CC BY-SA 3.0", "Duomo di Bergamo", "Bergamo Cathedral", "http://cattedraledibergamo.it/"],
  "san-giusto": ["Triest_Kathedrale_-_Fassade_1_Campanile.jpg", "Wolfgang Sauber", "CC BY-SA 3.0", "Cattedrale di San Giusto (Trieste)", "Trieste Cathedral", "http://www.sangiustomartire.it"],
  "udine-duomo": ["UdineDuomoLatosx.jpg", "Sebi1", "Public domain", "Cattedrale di Udine", "Udine Cathedral", "http://www.cattedraleudine.it"],
  "aosta-duomo": ["Aosta_-_Cattedrale_di_Aosta_(17_August_2025).jpeg", "Olgierd Rudak", "CC BY-SA 4.0", "Cattedrale di Aosta", "Aosta Cathedral", "http://www.cattedraleaosta.it"],
  "mantua-duomo": ["20110720_Mantua_Cathedral_3545.jpg", "Jakub Hałun", "CC BY-SA 4.0", "Duomo di Mantova", "Mantua Cathedral", ""],
  "san-petronio": ["Bologna_italy_basilica_di_San_Petronio.jpg", "Rnt20", "Public domain", "Basilica di San Petronio", "San Petronio, Bologna", "http://www.basilicadisanpetronio.org"],
  "piacenza-duomo": ["Duomo_(Piacenza),_facciata_03.jpg", "Mongolo1984", "CC BY-SA 4.0", "Duomo di Piacenza", "Piacenza Cathedral", "https://cattedralepiacenza.it/"],
  "siena-duomo": ["Duomo_di_Siena-9635.jpg", "Raimond Spekking", "CC BY-SA 4.0", "Duomo di Siena", "Siena Cathedral", "http://www.operaduomo.siena.it"],
  "pisa-duomo": ["Duomo_of_the_Archdiocese_of_Pisa.jpeg", "Saffron Blaze", "CC BY-SA 3.0", "Duomo di Pisa", "Pisa Cathedral", "http://www.opapisa.it/en/square-of-miracles/cathedral"],
  "perugia-duomo": ["Catedral_de_perugia.jpg", "Tetraktys", "CC BY 3.0", "Cattedrale di San Lorenzo (Perugia)", "Perugia Cathedral", "https://www.cattedrale.perugia.it/"],
  "spoleto-duomo": ["Duomo_(Spoleto)_-_Facade.jpg", "Fiat 500e", "CC BY 4.0", "Duomo di Spoleto", "Spoleto Cathedral", "https://www.duomospoleto.it/"],
  "arezzo-duomo": ["Arezzo-cattedrale05.jpg", "phil tazzini", "CC BY-SA 2.0", "Cattedrale dei Santi Pietro e Donato", "Arezzo Cathedral", ""],
  "pistoia-duomo": ["Pistoia_-Duomo,_esterno-.JPG", "Etienne (Li)", "CC BY-SA 3.0", "Cattedrale di San Zeno", "Pistoia Cathedral", ""],
  "viterbo-duomo": ["Kathedrale_San_Lorenzo_(Viterbo)_Juli_2023.jpg", "Kasa Fue", "CC BY-SA 4.0", "Duomo di Viterbo", "Viterbo Cathedral", ""],
  "urbino-duomo": ["Dom_von_Urbino.jpg", "Ulrichulrich", "CC BY 3.0", "Duomo di Urbino", "Urbino Cathedral", ""],
  "tempio-malatestiano": ["Tempio_malatestiano,_esterno_04.JPG", "Sailko", "CC BY-SA 3.0", "Tempio malatestiano", "Tempio Malatestiano", ""],
  "bari-duomo": ["Bari_BW_2016-10-19_13-57-32.jpg", "Berthold Werner", "CC BY-SA 3.0", "Cattedrale di San Sabino", "Bari Cathedral", ""],
  "trani": ["2024_Cathedral_Trani_(06).jpg", "Chris06", "CC BY-SA 4.0", "Cattedrale di Trani", "Trani Cathedral", "http://www.cattedraletrani.it/IT/"],
  "lecce-duomo": ["Puglia_Lecce2_tango7174.jpg", "Tango7174", "CC BY-SA 4.0", "Duomo di Lecce", "Lecce Cathedral", "http://www.cattedraledilecce.it"],
  "santa-croce-lecce": ["Puglia_Lecce3_tango7174.jpg", "Tango7174", "CC BY-SA 4.0", "Basilica di Santa Croce (Lecce)", "Basilica of Santa Croce, Lecce", "https://basilicasantacrocelecce.it/"],
  "taranto-duomo": ["Cattedrale_San_Cataldo_(esterno)_-_Taranto.jpg", "ParisTaras", "CC BY-SA 4.0", "Cattedrale di San Cataldo", "Taranto Cathedral", "http://www.cattedraletaranto.com/"],
  "messina-duomo": ["Messina_duomo_2.JPG", "Abxbay", "Public domain", "Duomo di Messina", "Messina Cathedral", ""],
  "agrigento-duomo": ["Agrigento_Duomo.jpg", "Pitichinaccio", "Public domain", "Cattedrale di San Gerlando", "Agrigento Cathedral", ""],
  "noto-duomo": ["Noto_Cathedral_BW_2025-04-26_11-10-58.jpg", "Berthold Werner", "CC BY-SA 4.0", "Cattedrale di Noto", "Noto Cathedral", ""],
  "sassari-duomo": ["Sassari_cathedralulybug186321_o.jpg", "ulybug", "CC BY 2.0", "Cattedrale di San Nicola (Sassari)", "Sassari Cathedral", ""],
  "alghero-duomo": ["Alghero_Cathedral_Catalan_Gothic.jpg", "proteusbcn", "CC BY 2.0", "Cattedrale di Santa Maria (Alghero)", "Alghero Cathedral", ""],
  "cosenza-duomo": ["Cosenza,_duomo,_esterno,_facciata_del_xiii_secolo,_01.jpg", "Sailko", "CC BY-SA 4.0", "Duomo di Cosenza", "", ""],
  "potenza-duomo": ["PiazzaDuomoPZ.jpg", "Carmar89", "Public domain", "Cattedrale di San Gerardo", "Potenza Cathedral", ""],
  "benevento-duomo": ["Duomo_(Benevento)_01.jpg", "Bernard Gagnon", "CC0", "Duomo di Benevento", "Benevento Cathedral", ""],
  "san-domenico-naples": ["SanDomenicoMaggioreNaples.jpg", "IlSistemone", "CC BY-SA 3.0", "Basilica di San Domenico Maggiore", "San Domenico Maggiore", ""],
  "sulmona-duomo": ["Sulmona_-_Cattedrale_di_San_Panfilo.JPG", "Luca Aless", "CC BY-SA 4.0", "Cattedrale di San Panfilo", "Sulmona Cathedral", "https://cattedraledisanpanfilo.it/"],
};

/** Further sources checked for specific facts, beyond the encyclopedia and the shrine's own site. */
export const extraRefs = {
  "bonaventure-bagnoregio": [
    ["Wikipedia (English): Bonaventure", "https://en.wikipedia.org/wiki/Bonaventure"],
    ["Wikipedia (English): Civita di Bagnoregio", "https://en.wikipedia.org/wiki/Civita_di_Bagnoregio"],
    ["Wikipedia (English): Bagnoregio", "https://en.wikipedia.org/wiki/Bagnoregio"],
  ],
  "veronica-giuliani": [
    ["Wikipedia (English): Veronica Giuliani", "https://en.wikipedia.org/wiki/Veronica_Giuliani"],
  ],
  "todi-fortunato": [
    ["Wikipedia (English): Jacopone da Todi", "https://en.wikipedia.org/wiki/Jacopone_da_Todi"],
  ],
  "collevalenza": [
    ["Wikipedia (English): Maria Josefa Alhama y Valera", "https://en.wikipedia.org/wiki/Maria_Josefa_Alhama_y_Valera"],
    ["Avvenire: the pools of Collevalenza", "https://www.avvenire.it/chiesa/chiesa-italiana/riaperte-le-piscine-della-piccola-lourdes-ma-perche-ci-si-immerge_74606"],
    ["Vatican: John Paul II’s homily at Collevalenza, 22 November 1981", "https://www.vatican.va/content/john-paul-ii/it/homilies/1981/documents/hf_jp-ii_hom_19811122_collevalenza.html"],
    ["Umbria Tourism: Sanctuary of Merciful and Eucharistic Love", "https://www.umbriatourism.it/en/w/the-sanctuary-of-merciful-and-eucharistic-love"],
  ],
  "pietralba": [
    ["South Tyrol: Pietralba Sanctuary", "https://www.sudtirol.com/en/history-monuments/churches/pietralba-sanctuary.htm"],
    ["Vatican: John Paul II’s homily at Pietralba, 17 July 1988", "https://www.vatican.va/content/john-paul-ii/it/homilies/1988/documents/hf_jp-ii_hom_19880717_pietralba.html"],
  ],
  "madonna-corona": [
    ["Garda Tourism: Sanctuary Madonna della Corona", "https://gardatourism.it/en/?p=17597"],
  ],
  "fidenza-duomo": [
    ["Wikipedia (English): Domninus of Fidenza", "https://en.wikipedia.org/wiki/Domninus_of_Fidenza"],
  ],
  "pazzi": [
    ["Toscana Oggi: Maria Maddalena de’ Pazzi", "https://www.toscanaoggi.it/Cultura-Societa/Maria-Maddalena-de-Pazzi-sofferenza-e-amore"],
  ],
  "pompeii-rosary": [
    ["Vatican News: canonization Mass, 19 October 2025", "https://www.vaticannews.va/en/pope/news/2025-10/pope-leo-xiv-canonization-mass-to-rot-maloyan-longo.print.html"],
  ],
  "shroud": [
    ["Wikipedia (English): Shroud of Turin", "https://en.wikipedia.org/wiki/Shroud_of_Turin"],
    ["Wikipedia (English): Chapel of the Holy Shroud", "https://en.wikipedia.org/wiki/Chapel_of_the_Holy_Shroud"],
    ["Wikipedia (English): Radiocarbon dating of the Shroud of Turin", "https://en.wikipedia.org/wiki/Radiocarbon_dating_of_the_Shroud_of_Turin"],
    ["Turismo Torino: Chapel of the Holy Shroud", "https://turismotorino.org/en/visit/things-to-do-and-things-to-see/museums-and-heritage/cappella-della-sindone"],
  ],
  "trent-council": [
    ["Wikipedia: Trento Cathedral", "https://en.wikipedia.org/wiki/Trento_cathedral"],
  ],
  "norcia": [
    ["Avvenire: the basilica of San Benedetto lives again", "https://www.avvenire.it/attualita/a-norcia-e-tornata-a-vivere-la-basilica-di-san-benedetto_100302"],
  ],
  "acutis": [
    ["National Catholic Register: In the footsteps of saints", "https://www.ncregister.com/features/in-the-footsteps-of-saints"],
  ],
  "frassati": [
    ["National Catholic Register: In the footsteps of saints", "https://www.ncregister.com/features/in-the-footsteps-of-saints"],
  ],
  "gemma": [
    ["Wikipedia: Gemma Galgani", "https://en.wikipedia.org/wiki/Gemma_Galgani"],
  ],
  // Sources used to check the written page sections (Dec 2026)
  "st-peter": [
    ["Wikipedia (English): Saint Peter", "https://en.wikipedia.org/wiki/Saint_Peter"],
    ["Wikipedia (English): Saint Peter's tomb", "https://en.wikipedia.org/wiki/Saint_Peter's_tomb"],
    ["Wikipedia (English): Old St. Peter's Basilica", "https://en.wikipedia.org/wiki/Old_St._Peter's_Basilica"],
  ],
  "st-paul": [
    ["Wikipedia (English): Paul the Apostle", "https://en.wikipedia.org/wiki/Paul_the_Apostle"],
  ],
  "lateran": [
    ["Wikipedia (English): Lateran Palace", "https://en.wikipedia.org/wiki/Lateran_Palace"],
  ],
  "santa-croce": [
    ["Wikipedia (English): Helena, mother of Constantine I", "https://en.wikipedia.org/wiki/Helena,_mother_of_Constantine_I"],
    ["Wikipedia (English): Titulus Crucis", "https://en.wikipedia.org/wiki/Titulus_Crucis"],
  ],
  "maggiore": [
    ["Wikipedia (English): Salus Populi Romani", "https://en.wikipedia.org/wiki/Salus_Populi_Romani"],
  ],
  "chains": [
    ["Wikipedia (English): Moses (Michelangelo)", "https://en.wikipedia.org/wiki/Moses_(Michelangelo)"],
  ],
  "scala-santa": [
    ["Wikipedia (English): Sancta Sanctorum (Lateran, Rome)", "https://en.wikipedia.org/wiki/Sancta_Sanctorum_(Lateran,_Rome)"],
  ],
  "cecilia": [
    ["Wikipedia (English): Saint Cecilia", "https://en.wikipedia.org/wiki/Saint_Cecilia"],
    ["Wikipedia (English): Saint Cecilia (Stefano Maderno)", "https://en.wikipedia.org/wiki/Saint_Cecilia_(Stefano_Maderno)"],
  ],
  "lorenzo": [
    ["Wikipedia (English): Saint Lawrence", "https://en.wikipedia.org/wiki/Saint_Lawrence"],
  ],
  "san-clemente": [
    ["Wikipedia (English): Pope Clement I", "https://en.wikipedia.org/wiki/Pope_Clement_I"],
    ["Wikipedia (English): Saints Cyril and Methodius", "https://en.wikipedia.org/wiki/Saints_Cyril_and_Methodius"],
    ["Wikipedia (English): Masolino da Panicale", "https://en.wikipedia.org/wiki/Masolino_da_Panicale"],
  ],
  "gesu": [
    ["Wikipedia (English): Ignatius of Loyola", "https://en.wikipedia.org/wiki/Ignatius_of_Loyola"],
    ["Wikipedia (English): Francis Xavier", "https://en.wikipedia.org/wiki/Francis_Xavier"],
    ["Wikipedia (English): Triumph of the Name of Jesus", "https://en.wikipedia.org/wiki/Triumph_of_the_Name_of_Jesus"],
    ["Wikipedia (English): Pedro Arrupe", "https://en.wikipedia.org/wiki/Pedro_Arrupe"],
  ],
  "catherine-rome": [
    ["Wikipedia (English): Catherine of Siena", "https://en.wikipedia.org/wiki/Catherine_of_Siena"],
    ["Wikipedia (English): Fra Angelico", "https://en.wikipedia.org/wiki/Fra_Angelico"],
    ["Wikipedia (English): Elephant and Obelisk", "https://en.wikipedia.org/wiki/Elephant_and_Obelisk"],
  ],
  "francis": [
    ["Wikipedia (English): Francis of Assisi", "https://en.wikipedia.org/wiki/Francis_of_Assisi"],
    ["Wikipedia (English): 1997 Umbria and Marche earthquake", "https://en.wikipedia.org/wiki/1997_Umbria_and_Marche_earthquake"],
  ],
  "anthony": [
    ["Wikipedia (English): Anthony of Padua", "https://en.wikipedia.org/wiki/Anthony_of_Padua"],
    ["Wikipedia (English): Equestrian statue of Gattamelata", "https://en.wikipedia.org/wiki/Equestrian_statue_of_Gattamelata"],
    ["Wikipedia (English): Scuola del Santo", "https://en.wikipedia.org/wiki/Scuola_del_Santo"],
  ],
  "nicholas": [
    ["Wikipedia (English): Saint Nicholas", "https://en.wikipedia.org/wiki/Saint_Nicholas"],
    ["Wikipedia (English): Council of Bari", "https://en.wikipedia.org/wiki/Council_of_Bari"],
    ["St. Nicholas Center: The Bari sailors, 1087", "https://www.stnicholascenter.org/who-is-st-nicholas/saint-in-bari/bari-sailors-1087"],
    ["St. Nicholas Center: Basilica di San Nicola", "https://www.stnicholascenter.org/gazetteer/265"],
  ],
  "mark": [
    ["Wikipedia (English): Mark the Evangelist", "https://en.wikipedia.org/wiki/Mark_the_Evangelist"],
    ["Wikipedia (English): Pala d'Oro", "https://en.wikipedia.org/wiki/Pala_d'Oro"],
    ["Wikipedia (English): Horses of Saint Mark", "https://en.wikipedia.org/wiki/Horses_of_Saint_Mark"],
    ["Wikipedia (English): Nicopeia", "https://en.wikipedia.org/wiki/Nicopeia"],
  ],
  "januarius": [
    ["Wikipedia (English): Januarius", "https://en.wikipedia.org/wiki/Januarius"],
    ["Wikipedia (English): Santa Restituta", "https://en.wikipedia.org/wiki/Santa_Restituta"],
    ["Ancient History Sites: Naples Cathedral", "https://www.ancient-history-sites.com/sites/naples-cathedral/"],
    ["Religion Unplugged: The Treasure of San Gennaro (2023)", "https://religionunplugged.com/news/2023/5/24/inside-the-treasure-of-san-gennaro-unveiling-the-secrets-of-naples-religious-relics"],
  ],
  "milan": [
    ["Wikipedia (English): Charles Borromeo", "https://en.wikipedia.org/wiki/Charles_Borromeo"],
    ["Wikipedia (English): Holy Nail", "https://en.wikipedia.org/wiki/Holy_Nail"],
    ["Wikipedia (English): Madonnina (statue)", "https://en.wikipedia.org/wiki/Madonnina_(statue)"],
  ],
  "orvieto": [
    ["Wikipedia (English): Miracle of Bolsena", "https://en.wikipedia.org/wiki/Miracle_of_Bolsena"],
    ["Wikipedia (English): Feast of Corpus Christi", "https://en.wikipedia.org/wiki/Feast_of_Corpus_Christi"],
    ["Wikipedia (English): Luca Signorelli", "https://en.wikipedia.org/wiki/Luca_Signorelli"],
  ],
  "zenobius": [
    ["Wikipedia (English): Zenobius of Florence", "https://en.wikipedia.org/wiki/Zenobius_of_Florence"],
    ["Wikipedia (English): Brunelleschi's Dome", "https://en.wikipedia.org/wiki/Brunelleschi's_Dome"],
    ["Wikipedia (English): Scoppio del carro", "https://en.wikipedia.org/wiki/Scoppio_del_carro"],
    ["Wikipedia (English): Santa Reparata, Florence", "https://en.wikipedia.org/wiki/Santa_Reparata,_Florence"],
  ],
  "apollinare": [
    ["Wikipedia (English): Apollinaris of Ravenna", "https://en.wikipedia.org/wiki/Apollinaris_of_Ravenna"],
  ],
  "monreale": [
    ["Wikipedia (English): William II of Sicily", "https://en.wikipedia.org/wiki/William_II_of_Sicily"],
    ["Wikipedia (English): Louis IX of France", "https://en.wikipedia.org/wiki/Louis_IX_of_France"],
    ["Monreale Cathedral, Bluffton University image archive", "https://homepages.bluffton.edu/~Sullivanm/monreale/cathedral.html"],
  ],
  "rosalia": [
    ["Wikipedia (English): Saint Rosalia", "https://en.wikipedia.org/wiki/Saint_Rosalia"],
    ["Wikipedia (English): Feast of Saint Rosalia", "https://en.wikipedia.org/wiki/Feast_of_Saint_Rosalia"],
    ["Wikipedia (English): Walter Ophamil", "https://en.wikipedia.org/wiki/Walter_Ophamil"],
  ],
  "aloysius": [
    ["Wikipedia (English): Aloysius Gonzaga", "https://en.wikipedia.org/wiki/Aloysius_Gonzaga"],
    ["Wikipedia (English): John Berchmans", "https://en.wikipedia.org/wiki/John_Berchmans"],
    ["Wikipedia (English): Robert Bellarmine", "https://en.wikipedia.org/wiki/Robert_Bellarmine"],
    ["Wikipedia (English): Andrea Pozzo", "https://en.wikipedia.org/wiki/Andrea_Pozzo"],
  ],
  "sebastian": [
    ["Wikipedia (English): Saint Sebastian", "https://en.wikipedia.org/wiki/Saint_Sebastian"],
    ["Wikipedia (English): Catacombs of San Sebastiano", "https://en.wikipedia.org/wiki/Catacombs_of_San_Sebastiano"],
  ],
  "cosmedin-valentine": [
    ["Wikipedia (English): Bocca della Verità", "https://en.wikipedia.org/wiki/Bocca_della_Verit%C3%A0"],
    ["Wikipedia (English): Saint Valentine", "https://en.wikipedia.org/wiki/Saint_Valentine"],
  ],
  "zaccaria": [
    ["Wikipedia (English): San Zaccaria Altarpiece", "https://en.wikipedia.org/wiki/San_Zaccaria_Altarpiece"],
  ],
  "san-vitale": [
    ["Wikipedia (English): Vitalis of Milan", "https://en.wikipedia.org/wiki/Vitalis_of_Milan"],
    ["Wikipedia (English): Mausoleum of Galla Placidia", "https://en.wikipedia.org/wiki/Mausoleum_of_Galla_Placidia"],
  ],
  "certosa-pavia": [
    ["Wikipedia (English): Gian Galeazzo Visconti", "https://en.wikipedia.org/wiki/Gian_Galeazzo_Visconti"],
    ["Wikipedia (English): Giovanni Antonio Amadeo", "https://en.wikipedia.org/wiki/Giovanni_Antonio_Amadeo"],
  ],
  "pietrelcina": [
    ["Wikipedia (English): Padre Pio", "https://en.wikipedia.org/wiki/Padre_Pio"],
  ],
  "palatine": [
    ["Wikipedia (English): Roger II of Sicily", "https://en.wikipedia.org/wiki/Roger_II_of_Sicily"],
    ["Wikipedia (English): Arab-Norman Palermo and the Cathedral Churches of Cefalù and Monreale", "https://en.wikipedia.org/wiki/Arab-Norman_Palermo_and_the_Cathedral_Churches_of_Cefal%C3%B9_and_Monreale"],
  ],
  "cefalu": [
    ["Wikipedia (English): Roger II of Sicily", "https://en.wikipedia.org/wiki/Roger_II_of_Sicily"],
  ],
  "sotto-il-monte": [
    ["Wikipedia (English): Pope John XXIII", "https://en.wikipedia.org/wiki/Pope_John_XXIII"],
    ["Wikipedia (English): Loris Francesco Capovilla", "https://en.wikipedia.org/wiki/Loris_Francesco_Capovilla"],
  ],
  "popolo": [
    ["Wikipedia (English): Cerasi Chapel", "https://en.wikipedia.org/wiki/Cerasi_Chapel"],
    ["Wikipedia (English): Chigi Chapel", "https://en.wikipedia.org/wiki/Chigi_Chapel"],
    ["Wikipedia (English): Madonna del Popolo", "https://en.wikipedia.org/wiki/Madonna_del_Popolo"],
  ],
  "santa-sabina": [
    ["Wikipedia (English): Sabina (saint)", "https://en.wikipedia.org/wiki/Sabina_(saint)"],
    ["Wikipedia (English): Saint Dominic", "https://en.wikipedia.org/wiki/Saint_Dominic"],
  ],
  "angeli-martiri": [
    ["Wikipedia (English): Baths of Diocletian", "https://en.wikipedia.org/wiki/Baths_of_Diocletian"],
  ],
  "trastevere": [
    ["Wikipedia (English): Pope Callixtus I", "https://en.wikipedia.org/wiki/Pope_Callixtus_I"],
  ],
  "santa-croce-florence": [
    ["Wikipedia (English): Bardi Chapel", "https://en.wikipedia.org/wiki/Bardi_Chapel"],
    ["Wikipedia (English): Pazzi Chapel", "https://en.wikipedia.org/wiki/Pazzi_Chapel"],
    ["Wikipedia (English): Crucifix (Cimabue, Santa Croce)", "https://en.wikipedia.org/wiki/Crucifix_(Cimabue,_Santa_Croce)"],
  ],
  "santa-maria-novella": [
    ["Wikipedia (English): Holy Trinity (Masaccio)", "https://en.wikipedia.org/wiki/Holy_Trinity_(Masaccio)"],
    ["Wikipedia (English): Council of Florence", "https://en.wikipedia.org/wiki/Council_of_Florence"],
    ["Wikipedia (English): Tornabuoni Chapel", "https://en.wikipedia.org/wiki/Tornabuoni_Chapel"],
    ["Wikipedia (English): Tommaso Caccini", "https://en.wikipedia.org/wiki/Tommaso_Caccini"],
  ],
  "san-lorenzo-florence": [
    ["Wikipedia (English): Laurentian Library", "https://en.wikipedia.org/wiki/Laurentian_Library"],
    ["Wikipedia (English): Medici Chapel", "https://en.wikipedia.org/wiki/Medici_Chapel"],
    ["Wikipedia (English): Saint Lawrence", "https://en.wikipedia.org/wiki/Saint_Lawrence"],
  ],
  "san-miniato": [
    ["Wikipedia (English): Minias of Florence", "https://en.wikipedia.org/wiki/Minias_of_Florence"],
  ],
  "salute": [
    ["Wikipedia (English): Baldassare Longhena", "https://en.wikipedia.org/wiki/Baldassare_Longhena"],
    ["Wikipedia (English): Festa della Salute", "https://en.wikipedia.org/wiki/Festa_della_Salute"],
    ["Wikipedia (English): Panagia Mesopantitisa", "https://en.wikipedia.org/wiki/Panagia_Mesopantitisa"],
  ],
  "zanipolo": [
    ["Wikipedia (English): Marco Antonio Bragadin", "https://en.wikipedia.org/wiki/Marco_Antonio_Bragadin"],
    ["Wikipedia (English): Equestrian statue of Bartolomeo Colleoni", "https://en.wikipedia.org/wiki/Equestrian_statue_of_Bartolomeo_Colleoni"],
    ["Wikipedia (English): Scuola Grande di San Marco", "https://en.wikipedia.org/wiki/Scuola_Grande_di_San_Marco"],
    ["Wikipedia (English): Jacopo Tiepolo", "https://en.wikipedia.org/wiki/Jacopo_Tiepolo"],
  ],
  "san-giorgio-maggiore": [
    ["Wikipedia (English): The Last Supper (Tintoretto)", "https://en.wikipedia.org/wiki/The_Last_Supper_(Tintoretto)"],
    ["Wikipedia (English): The Wedding at Cana (Veronese)", "https://en.wikipedia.org/wiki/The_Wedding_at_Cana_(Veronese)"],
    ["Wikipedia (English): Giorgio Cini Foundation", "https://en.wikipedia.org/wiki/Giorgio_Cini_Foundation"],
    ["Wikipedia (English): 1799–1800 papal conclave", "https://en.wikipedia.org/wiki/1799%E2%80%931800_papal_conclave"],
  ],
  "grazie-milan": [
    ["Wikipedia (English): The Last Supper (Leonardo)", "https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo)"],
    ["Wikipedia (English): Ludovico Sforza", "https://en.wikipedia.org/wiki/Ludovico_Sforza"],
    ["Wikipedia (English): Beatrice d'Este", "https://en.wikipedia.org/wiki/Beatrice_d'Este"],
  ],
  "modena": [
    ["Wikipedia (English): Geminianus", "https://en.wikipedia.org/wiki/Geminianus"],
    ["Wikipedia (English): Wiligelmo", "https://en.wikipedia.org/wiki/Wiligelmo"],
    ["Wikipedia (English): Ghirlandina", "https://en.wikipedia.org/wiki/Ghirlandina"],
  ],
  "siena-duomo": [
    ["Wikipedia (English): Siena Cathedral Pulpit", "https://en.wikipedia.org/wiki/Siena_Cathedral_Pulpit"],
    ["Wikipedia (English): Piccolomini Library", "https://en.wikipedia.org/wiki/Piccolomini_Library"],
    ["Wikipedia (English): Maestà (Duccio)", "https://en.wikipedia.org/wiki/Maest%C3%A0_(Duccio)"],
    ["Wikipedia (English): Battle of Montaperti", "https://en.wikipedia.org/wiki/Battle_of_Montaperti"],
    ["Wikipedia (English): John the Baptist", "https://en.wikipedia.org/wiki/John_the_Baptist"],
  ],
  "pisa-duomo": [
    ["Wikipedia (English): Rainerius", "https://en.wikipedia.org/wiki/Rainerius"],
    ["Wikipedia (English): Buscheto", "https://en.wikipedia.org/wiki/Buscheto"],
  ],
};

const licenseLinks = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 2.5": "https://creativecommons.org/licenses/by/2.5/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 2.5": "https://creativecommons.org/licenses/by-sa/2.5/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 3.0 de": "https://creativecommons.org/licenses/by-sa/3.0/de/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
};

const wiki = (lang, title) => `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;

/** Photo for a place, or null. */
export function photoFor(id) {
  return commonsPhoto(media[id]);
}

/** Photo from a [Commons file, author, license] entry, or null. */
export function commonsPhoto(m, width = 960) {
  if (!m) return null;
  const [file, by, license] = m;
  const page = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;
  return {
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`,
    page,
    by: by || "Wikimedia Commons contributor",
    license,
    licenseUrl: licenseLinks[license] || page,
  };
}

/** References for a place, as [label, url] pairs. */
export function referencesFor(id) {
  const m = media[id];
  const refs = [];
  const site = m?.[5];
  if (m) {
    const [, , , itTitle, enTitle] = m;
    if (site) refs.push(["Official website", site]);
    if (enTitle) refs.push([`Wikipedia (English): ${enTitle}`, wiki("en", enTitle)]);
    if (itTitle) refs.push([`Wikipedia (Italian): ${itTitle}`, wiki("it", itTitle)]);
  }
  for (const ref of extraRefs[id] || []) refs.push(ref);
  return catholicFirst([...(site ? [refs.shift()] : []), ...(placeCatholicRefs[id] || []), ...refs]);
}
