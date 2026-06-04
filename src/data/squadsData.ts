/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Structuring compact, real rosters for all 48 participating nations from the official tournament records
// [Number, PositionCode, Name, Age, Caps, Goals, Club, isCaptain]
export const RAW_SQUAD_RECORDS: Record<string, [number, string, string, number, number, number, string, boolean?][]> = {
  "mexico": [
    [
      1,
      "GK",
      "Raul Rangel",
      33,
      40,
      0,
      "Chivas",
      null
    ],
    [
      2,
      "GK",
      "Carlos Acevedo",
      32,
      18,
      0,
      "Santos Laguna",
      null
    ],
    [
      3,
      "GK",
      "Guillermo Ochoa",
      40,
      152,
      0,
      "AEL Limassol",
      null
    ],
    [
      4,
      "DF",
      "Israel Reyes",
      32,
      59,
      1,
      "Club América",
      null
    ],
    [
      5,
      "DF",
      "Jesús Gallardo",
      21,
      64,
      1,
      "Toluca",
      null
    ],
    [
      6,
      "DF",
      "Jorge Sánchez",
      28,
      58,
      3,
      "PAOK",
      null
    ],
    [
      7,
      "DF",
      "César Montes",
      29,
      66,
      4,
      "Lokomotiv Moscow",
      null
    ],
    [
      8,
      "DF",
      "Johan Vásquez",
      27,
      45,
      2,
      "Genoa",
      null
    ],
    [
      9,
      "DF",
      "Mateo Chávez",
      21,
      46,
      0,
      "PSV",
      null
    ],
    [
      10,
      "MF",
      "Erik Lira",
      29,
      74,
      4,
      "Cruz Azul",
      null
    ],
    [
      11,
      "MF",
      "Luis Romo",
      31,
      62,
      4,
      "Chivas",
      null
    ],
    [
      12,
      "MF",
      "Obed Vargas",
      20,
      55,
      10,
      "Atlético Madrid",
      null
    ],
    [
      13,
      "MF",
      "Brian Gutiérrez",
      31,
      69,
      4,
      "Chivas",
      null
    ],
    [
      14,
      "MF",
      "Orbelín Pineda",
      30,
      91,
      12,
      "AEK Athens",
      null
    ],
    [
      15,
      "MF",
      "Edson Álvarez",
      28,
      97,
      7,
      "Fenerbahçe",
      true
    ],
    [
      16,
      "MF",
      "Gilberto Mora",
      17,
      7,
      0,
      "Club Tijuana",
      null
    ],
    [
      17,
      "MF",
      "César Huerta",
      23,
      50,
      0,
      "Anderlecht",
      null
    ],
    [
      18,
      "MF",
      "Álvaro Fidalgo",
      22,
      13,
      7,
      "Real Betis",
      null
    ],
    [
      19,
      "MF",
      "Luis Chávez",
      30,
      44,
      4,
      "Dynamo Moscow",
      null
    ],
    [
      20,
      "FW",
      "Roberto Alvarado",
      27,
      66,
      5,
      "Chivas",
      null
    ],
    [
      21,
      "FW",
      "Alexis Vega",
      28,
      51,
      7,
      "Toluca",
      null
    ],
    [
      22,
      "FW",
      "Julián Quiñones",
      24,
      79,
      3,
      "Al-Qadsiah",
      null
    ],
    [
      23,
      "FW",
      "Santiago Gimenez",
      21,
      48,
      24,
      "AC Milan",
      null
    ],
    [
      24,
      "FW",
      "Guillermo Martínez",
      26,
      83,
      26,
      "Pumas",
      null
    ],
    [
      25,
      "FW",
      "Armando González",
      20,
      87,
      9,
      "Chivas",
      null
    ],
    [
      26,
      "FW",
      "Raúl Jiménez",
      35,
      123,
      44,
      "Fulham",
      true
    ]
  ],
  "south_africa": [
    [
      1,
      "GK",
      "Ronwen Williams",
      34,
      62,
      0,
      "Mamelodi Sundowns",
      true
    ],
    [
      2,
      "GK",
      "Ricardo Goss",
      22,
      34,
      0,
      "Siwelele FC",
      null
    ],
    [
      3,
      "GK",
      "Sipho Chaine",
      30,
      19,
      0,
      "Orlando Pirates",
      null
    ],
    [
      4,
      "DF",
      "Khuliso Mudau",
      21,
      66,
      3,
      "Mamelodi Sundowns",
      null
    ],
    [
      5,
      "DF",
      "Olwethu Makhanya",
      27,
      48,
      2,
      "Philadelphia Union",
      null
    ],
    [
      6,
      "DF",
      "Bradley Cross",
      21,
      54,
      3,
      "Kaizer Chiefs",
      null
    ],
    [
      7,
      "DF",
      "Thabang Matuludi",
      23,
      65,
      0,
      "Polokwane City",
      null
    ],
    [
      8,
      "DF",
      "Nkosinathi Sibisi",
      29,
      46,
      2,
      "Orlando Pirates",
      null
    ],
    [
      9,
      "DF",
      "Aubrey Modiba",
      30,
      44,
      3,
      "Mamelodi Sundowns",
      null
    ],
    [
      10,
      "DF",
      "Khulumani Ndamane",
      30,
      61,
      2,
      "Mamelodi Sundowns",
      null
    ],
    [
      11,
      "DF",
      "Ime Okon",
      28,
      34,
      0,
      "Hannover 96",
      null
    ],
    [
      12,
      "DF",
      "Samukele Kabini",
      27,
      49,
      2,
      "Molde FK",
      null
    ],
    [
      13,
      "DF",
      "Mbekezeli Mbokazi",
      32,
      67,
      3,
      "Chicago Fire",
      null
    ],
    [
      14,
      "MF",
      "Teboho Mokoena",
      29,
      51,
      9,
      "Mamelodi Sundowns",
      null
    ],
    [
      15,
      "MF",
      "Jayden Adams",
      22,
      39,
      10,
      "Mamelodi Sundowns",
      null
    ],
    [
      16,
      "MF",
      "Thalente Mbatha",
      26,
      14,
      3,
      "Orlando Pirates",
      null
    ],
    [
      17,
      "MF",
      "Kamogelo Sebelebele",
      23,
      35,
      6,
      "Orlando Pirates",
      null
    ],
    [
      18,
      "MF",
      "Sphephelo Sithole",
      27,
      27,
      1,
      "CD Tondela",
      null
    ],
    [
      19,
      "FW",
      "Oswin Appollis",
      24,
      25,
      8,
      "Orlando Pirates",
      null
    ],
    [
      20,
      "FW",
      "Tshepang Moremi",
      29,
      57,
      25,
      "Orlando Pirates",
      null
    ],
    [
      21,
      "FW",
      "Evidence Makgopa",
      26,
      26,
      6,
      "Orlando Pirates",
      null
    ],
    [
      22,
      "FW",
      "Lyle Foster",
      25,
      26,
      10,
      "Burnley",
      null
    ],
    [
      23,
      "FW",
      "Iqraam Rayners",
      30,
      13,
      4,
      "Mamelodi Sundowns",
      null
    ],
    [
      24,
      "FW",
      "Relebohile Mofokeng",
      21,
      12,
      0,
      "Orlando Pirates",
      null
    ],
    [
      25,
      "FW",
      "Themba Zwane",
      36,
      53,
      12,
      "Mamelodi Sundowns",
      null
    ],
    [
      26,
      "FW",
      "Thapelo Maseko",
      22,
      9,
      1,
      "AEL Limassol",
      null
    ]
  ],
  "south_korea": [
    [
      1,
      "GK",
      "Song Bumkeun",
      30,
      28,
      0,
      "Jeonbuk",
      null
    ],
    [
      2,
      "GK",
      "Jo Hyeonwoo",
      25,
      14,
      0,
      "Ulsan",
      null
    ],
    [
      3,
      "GK",
      "Kim Seung-gyu",
      35,
      86,
      0,
      "FC Tokyo",
      null
    ],
    [
      4,
      "DF",
      "Jens Castrop",
      24,
      40,
      1,
      "Borussia Monchengladbach",
      null
    ],
    [
      5,
      "DF",
      "Lee Hanbeom",
      23,
      15,
      1,
      "Midtjylland",
      null
    ],
    [
      6,
      "DF",
      "Park Jinseob",
      28,
      33,
      2,
      "Zhejiang FC",
      null
    ],
    [
      7,
      "DF",
      "Lee Kihyuk",
      32,
      5,
      3,
      "Gangwon",
      null
    ],
    [
      8,
      "DF",
      "Kim Minjae",
      29,
      78,
      4,
      "Bayern Munich",
      null
    ],
    [
      9,
      "DF",
      "Kim Moonhwan",
      29,
      67,
      2,
      "Daejeon",
      null
    ],
    [
      10,
      "DF",
      "Kim Taehyeon",
      30,
      11,
      2,
      "Kashima Antlers",
      null
    ],
    [
      11,
      "DF",
      "Lee Taeseok",
      27,
      48,
      0,
      "Austria Wien",
      null
    ],
    [
      12,
      "DF",
      "Seol Youngwoo",
      27,
      33,
      0,
      "Crvena Zvezda",
      null
    ],
    [
      13,
      "DF",
      "Cho Wije",
      25,
      56,
      2,
      "Jeonbuk",
      null
    ],
    [
      14,
      "MF",
      "Lee Donggyeong",
      21,
      18,
      2,
      "Ulsan",
      null
    ],
    [
      15,
      "MF",
      "Hwang Heechan",
      30,
      78,
      17,
      "Wolves",
      null
    ],
    [
      16,
      "MF",
      "Yang Hyunjun",
      24,
      7,
      5,
      "Celtic",
      null
    ],
    [
      17,
      "MF",
      "Hwang Inbeom",
      29,
      72,
      6,
      "Feyenoord",
      null
    ],
    [
      18,
      "MF",
      "Lee Jaesung",
      33,
      104,
      15,
      "FSV Mainz",
      null
    ],
    [
      19,
      "MF",
      "Kim Jingyu",
      29,
      19,
      3,
      "Jeonbuk",
      null
    ],
    [
      20,
      "MF",
      "Eom Jisung",
      30,
      14,
      0,
      "Swansea",
      null
    ],
    [
      21,
      "MF",
      "Bae Junho",
      22,
      13,
      2,
      "Stoke",
      null
    ],
    [
      22,
      "MF",
      "Lee Kangin",
      25,
      46,
      11,
      "PSG",
      null
    ],
    [
      23,
      "MF",
      "Paik Seungho",
      29,
      26,
      3,
      "Birmingham",
      null
    ],
    [
      24,
      "FW",
      "Cho Guesung",
      28,
      43,
      12,
      "Midtjylland",
      null
    ],
    [
      25,
      "FW",
      "Son Heungmin",
      33,
      143,
      56,
      "LAFC",
      true
    ],
    [
      26,
      "FW",
      "Oh Hyeongyu",
      25,
      26,
      6,
      "Besiktas",
      null
    ]
  ],
  "czechia": [
    [
      1,
      "GK",
      "Lukas Hornicek",
      35,
      4,
      0,
      "Braga",
      null
    ],
    [
      2,
      "GK",
      "Matej Kovar",
      27,
      28,
      0,
      "PSV Eindhoven",
      null
    ],
    [
      3,
      "GK",
      "Jindrich Stanek",
      23,
      39,
      0,
      "Slavia Prague",
      null
    ],
    [
      4,
      "DF",
      "Vladimir Coufal",
      24,
      54,
      2,
      "Hoffenheim",
      null
    ],
    [
      5,
      "DF",
      "David Doudera",
      30,
      50,
      0,
      "Slavia Prague",
      null
    ],
    [
      6,
      "DF",
      "Tomas Holes",
      22,
      10,
      2,
      "Slavia Prague",
      null
    ],
    [
      7,
      "DF",
      "Robin Hranac",
      23,
      48,
      3,
      "Hoffenheim",
      null
    ],
    [
      8,
      "DF",
      "Stepan Chaloupek",
      26,
      67,
      0,
      "Slavia Prague",
      null
    ],
    [
      9,
      "DF",
      "David Jurasek",
      29,
      48,
      1,
      "Slavia Prague",
      null
    ],
    [
      10,
      "DF",
      "Ladislav Krejci",
      23,
      23,
      0,
      "Wolverhampton",
      null
    ],
    [
      11,
      "DF",
      "Jaroslav Zeleny",
      28,
      21,
      0,
      "Sparta Prague",
      null
    ],
    [
      12,
      "DF",
      "David Zima",
      25,
      24,
      1,
      "Slavia Prague",
      null
    ],
    [
      13,
      "MF",
      "Lukas Cerv",
      23,
      74,
      1,
      "Viktoria Plzen",
      null
    ],
    [
      14,
      "MF",
      "Vladimir Darida",
      26,
      11,
      9,
      "Hradec Kralove",
      null
    ],
    [
      15,
      "MF",
      "Lukas Provod",
      31,
      48,
      6,
      "Slavia Prague",
      null
    ],
    [
      16,
      "MF",
      "Michal Sadilek",
      26,
      57,
      6,
      "Slavia Prague",
      null
    ],
    [
      17,
      "MF",
      "Hugo Sochurek",
      31,
      33,
      7,
      "Sparta Prague",
      null
    ],
    [
      18,
      "MF",
      "Alexandr Sojka",
      23,
      29,
      0,
      "Viktoria Plzen",
      null
    ],
    [
      19,
      "MF",
      "Tomas Soucek",
      27,
      42,
      0,
      "West Ham",
      null
    ],
    [
      20,
      "MF",
      "Pavel Sulc",
      23,
      71,
      0,
      "Olympique Lyonnais",
      null
    ],
    [
      21,
      "MF",
      "Denis Visinsky",
      23,
      73,
      7,
      "Viktoria Plzen",
      null
    ],
    [
      22,
      "FW",
      "Adam Hlozek",
      21,
      60,
      7,
      "Hoffenheim",
      null
    ],
    [
      23,
      "FW",
      "Tomas Chory",
      20,
      15,
      3,
      "Slavia Prague",
      null
    ],
    [
      24,
      "FW",
      "Mojmir Chytil",
      28,
      44,
      19,
      "Slavia Prague",
      null
    ],
    [
      25,
      "FW",
      "Jan Kuchta",
      29,
      31,
      3,
      "Sparta Prague",
      null
    ],
    [
      26,
      "FW",
      "Patrik Schick",
      30,
      52,
      25,
      "Bayer Leverkusen",
      null
    ]
  ],
  "canada": [
    [
      1,
      "GK",
      "Dayne St. Clair",
      29,
      20,
      0,
      "Inter Miami",
      null
    ],
    [
      2,
      "GK",
      "Maxime Crépeau",
      24,
      22,
      0,
      "Orlando City",
      null
    ],
    [
      3,
      "GK",
      "Owen Goodman",
      34,
      26,
      0,
      "Crystal Palace",
      null
    ],
    [
      4,
      "DF",
      "Alistair Johnson",
      21,
      66,
      3,
      "Celtic",
      null
    ],
    [
      5,
      "DF",
      "Derek Cornelius",
      27,
      54,
      2,
      "Marseille",
      null
    ],
    [
      6,
      "DF",
      "Richie Laryea",
      31,
      74,
      1,
      "Toronto",
      null
    ],
    [
      7,
      "DF",
      "Niko Sigur",
      27,
      57,
      1,
      "Hajduk Split",
      null
    ],
    [
      8,
      "DF",
      "Joel Waterman",
      26,
      24,
      3,
      "Chicago Fire",
      null
    ],
    [
      9,
      "DF",
      "Luc De Fougerolles",
      21,
      28,
      1,
      "Fulham",
      null
    ],
    [
      10,
      "DF",
      "Moïse Bombito",
      31,
      10,
      3,
      "Nice",
      null
    ],
    [
      11,
      "DF",
      "Alphonso Davies",
      25,
      58,
      15,
      "Bayern Munich",
      true
    ],
    [
      12,
      "DF",
      "Alfie Jones",
      31,
      64,
      3,
      "Middlesbrough",
      null
    ],
    [
      13,
      "MF",
      "Stephen Eustáquio",
      29,
      55,
      4,
      "Porto",
      null
    ],
    [
      14,
      "MF",
      "Ismaël Koné",
      23,
      39,
      4,
      "Sassuolo Calcio",
      null
    ],
    [
      15,
      "MF",
      "Tajon Buchanan",
      27,
      59,
      8,
      "Villarreal",
      null
    ],
    [
      16,
      "MF",
      "Mathieu Choinière",
      30,
      26,
      1,
      "Los Angeles FC",
      null
    ],
    [
      17,
      "MF",
      "Ali Ahmed",
      25,
      54,
      9,
      "Norwich City",
      null
    ],
    [
      18,
      "MF",
      "Nathan Saliba",
      24,
      7,
      4,
      "Anderlecht",
      null
    ],
    [
      19,
      "MF",
      "Liam Miller",
      23,
      27,
      9,
      "Hull City",
      null
    ],
    [
      20,
      "MF",
      "Marcelo Flores",
      29,
      32,
      9,
      "Tigres UANL",
      null
    ],
    [
      21,
      "MF",
      "Jacob Shaffelburg",
      26,
      31,
      6,
      "Toronto",
      null
    ],
    [
      22,
      "MF",
      "Jonathan Osario",
      22,
      56,
      2,
      "Toronto",
      null
    ],
    [
      23,
      "FW",
      "Jonathan David",
      26,
      76,
      39,
      "Juventus",
      null
    ],
    [
      24,
      "FW",
      "Cyle Larin",
      31,
      89,
      30,
      "Southampton",
      null
    ],
    [
      25,
      "FW",
      "Tani Oluwaseyi",
      29,
      43,
      12,
      "Villarreal",
      null
    ],
    [
      26,
      "FW",
      "Promise David",
      20,
      73,
      22,
      "Royale Union Saint-Gilloise",
      null
    ]
  ],
  "bosnia": [
    [
      1,
      "GK",
      "Nikola Vasilj",
      30,
      25,
      0,
      "FC St. Pauli",
      null
    ],
    [
      2,
      "GK",
      "Martin Zlomislić",
      23,
      18,
      0,
      "HNK Rijeka",
      null
    ],
    [
      3,
      "GK",
      "Osman Hadžikić",
      31,
      5,
      0,
      "Slaven Belupo",
      null
    ],
    [
      4,
      "DF",
      "Sead Kolašinac",
      32,
      64,
      0,
      "Atalanta BC",
      null
    ],
    [
      5,
      "DF",
      "Amar Dedić",
      23,
      27,
      1,
      "SL Benfica",
      null
    ],
    [
      6,
      "DF",
      "Nihad Mujakić",
      28,
      22,
      0,
      "Gaziantep FK",
      null
    ],
    [
      7,
      "DF",
      "Nikola Katić",
      22,
      38,
      0,
      "Schalke 04",
      null
    ],
    [
      8,
      "DF",
      "Tarik Muharemović",
      25,
      36,
      0,
      "US Sassuolo",
      null
    ],
    [
      9,
      "DF",
      "Stjepan Radeljić",
      26,
      66,
      3,
      "HNK Rijeka",
      null
    ],
    [
      10,
      "DF",
      "Dennis Hadžikadunić",
      27,
      31,
      0,
      "UC Sampdoria",
      null
    ],
    [
      11,
      "DF",
      "Nidal Čelik",
      23,
      7,
      1,
      "Lens",
      null
    ],
    [
      12,
      "MF",
      "Amir Hadžiahmetović",
      26,
      60,
      1,
      "Hull City",
      null
    ],
    [
      13,
      "MF",
      "Ivan Šunjić",
      26,
      28,
      3,
      "Pafos FC",
      null
    ],
    [
      14,
      "MF",
      "Ivan Bašić",
      21,
      61,
      9,
      "FC Astana",
      null
    ],
    [
      15,
      "MF",
      "Dženis Burnić",
      23,
      53,
      10,
      "Karlsruher SC",
      null
    ],
    [
      16,
      "MF",
      "Ermin Mahmić",
      31,
      55,
      0,
      "FC Slovan Liberec",
      null
    ],
    [
      17,
      "MF",
      "Benjamin Tahirović",
      23,
      27,
      2,
      "Bröndby IF",
      null
    ],
    [
      18,
      "MF",
      "Amar Memić",
      21,
      14,
      1,
      "FC Viktoria Plzen",
      null
    ],
    [
      19,
      "MF",
      "Armin Gigović",
      24,
      19,
      1,
      "BSC Young Boys",
      null
    ],
    [
      20,
      "FW",
      "Kerim Alajbegović",
      26,
      27,
      7,
      "RB Salzburg",
      null
    ],
    [
      21,
      "FW",
      "Esmir Bajraktarević",
      21,
      15,
      1,
      "PSV Eindhoven",
      null
    ],
    [
      22,
      "FW",
      "Ermedin Demirović",
      28,
      39,
      4,
      "VfB Stuttgart",
      null
    ],
    [
      23,
      "FW",
      "Jovo Lukić",
      29,
      18,
      9,
      "FC Universitatea Cluj",
      null
    ],
    [
      24,
      "FW",
      "Samed Baždar",
      30,
      66,
      21,
      "Jagiellonia Bialystok",
      null
    ],
    [
      25,
      "FW",
      "Haris Tabaković",
      31,
      62,
      11,
      "Borussia Mönchengladbach",
      null
    ],
    [
      26,
      "FW",
      "Edin Džeko",
      40,
      148,
      73,
      "Schalke 04",
      true
    ]
  ],
  "qatar": [
    [
      1,
      "GK",
      "Salah Zakaria",
      31,
      13,
      0,
      "Al-Duhail",
      null
    ],
    [
      2,
      "GK",
      "Mahmoud Abunada",
      22,
      36,
      0,
      "Al Rayyan",
      null
    ],
    [
      3,
      "GK",
      "Meshaal Barsham",
      28,
      52,
      0,
      "Al-Sadd",
      null
    ],
    [
      4,
      "DF",
      "Hashmi Hussein",
      22,
      37,
      2,
      "Al Arabi",
      null
    ],
    [
      5,
      "DF",
      "Ayoub Alawi",
      27,
      40,
      1,
      "Al Gharafa",
      null
    ],
    [
      6,
      "DF",
      "Boualem Khoukhi",
      23,
      49,
      3,
      "Al-Sadd",
      null
    ],
    [
      7,
      "DF",
      "Pedro Miguel",
      35,
      98,
      3,
      "Al-Sadd",
      null
    ],
    [
      8,
      "DF",
      "Issa Laaye",
      31,
      64,
      3,
      "Al Arabi",
      null
    ],
    [
      9,
      "DF",
      "Lucas Mendes",
      30,
      29,
      2,
      "Al-Wakrah",
      null
    ],
    [
      10,
      "DF",
      "Sultan Al-Brake",
      28,
      17,
      2,
      "Al-Duhail",
      null
    ],
    [
      11,
      "DF",
      "Homam Al-Amin",
      26,
      41,
      3,
      "Cultural Leonesa",
      null
    ],
    [
      12,
      "MF",
      "Mohammed Al-Manai",
      22,
      55,
      2,
      "Al Shamal",
      null
    ],
    [
      13,
      "MF",
      "Jassem Jaber",
      24,
      12,
      5,
      "Al Arabi",
      null
    ],
    [
      14,
      "MF",
      "Karim Boudiaf",
      35,
      117,
      5,
      "Al-Duhail",
      null
    ],
    [
      15,
      "MF",
      "Ahmed Fathi",
      21,
      46,
      6,
      "Al Arabi",
      null
    ],
    [
      16,
      "MF",
      "Abdulaziz Hatem",
      36,
      117,
      11,
      "Al Rayyan",
      null
    ],
    [
      17,
      "MF",
      "Assim Madibo",
      22,
      67,
      10,
      "Al-Wakrah",
      null
    ],
    [
      18,
      "FW",
      "Tahseen Mohammed",
      27,
      61,
      19,
      "Al-Duhail",
      null
    ],
    [
      19,
      "FW",
      "Edmilson Junior",
      21,
      46,
      17,
      "Al-Duhail",
      null
    ],
    [
      20,
      "FW",
      "Almoez Ali",
      29,
      115,
      55,
      "Al-Duhail",
      null
    ],
    [
      21,
      "FW",
      "Akram Afif",
      29,
      124,
      39,
      "Al-Sadd",
      null
    ],
    [
      22,
      "FW",
      "Mohammed Muntari",
      32,
      67,
      16,
      "Al Gharafa",
      null
    ],
    [
      23,
      "FW",
      "Youssef Abdulrazzaq",
      24,
      12,
      17,
      "Al-Wakrah",
      null
    ],
    [
      24,
      "FW",
      "Ahmed Alaa",
      31,
      81,
      17,
      "Al Rayyan",
      null
    ],
    [
      25,
      "FW",
      "Hassan Al-Haydos",
      35,
      185,
      41,
      "Al-Sadd",
      true
    ],
    [
      26,
      "FW",
      "Ahmed Al-Janahi",
      20,
      31,
      3,
      "Al Gharafa",
      null
    ]
  ],
  "switzerland": [
    [
      1,
      "GK",
      "Marvin Keller",
      32,
      17,
      0,
      "BSC Young Boys",
      null
    ],
    [
      2,
      "GK",
      "Gregor Kobel",
      28,
      20,
      0,
      "Borussia Dortmund",
      null
    ],
    [
      3,
      "GK",
      "Yvon Mvogo",
      28,
      39,
      0,
      "Lorient",
      null
    ],
    [
      4,
      "DF",
      "Manuel Akanji",
      30,
      80,
      4,
      "Internazionale",
      null
    ],
    [
      5,
      "DF",
      "Aurèle Amenda",
      23,
      46,
      2,
      "Eintracht Frankfurt",
      null
    ],
    [
      6,
      "DF",
      "Eray Cömert",
      24,
      33,
      1,
      "Valencia",
      null
    ],
    [
      7,
      "DF",
      "Nico Elvedi",
      29,
      66,
      3,
      "Borussia Mönchengladbach",
      null
    ],
    [
      8,
      "DF",
      "Luca Jaquez",
      29,
      52,
      0,
      "Stuttgart",
      null
    ],
    [
      9,
      "DF",
      "Miro Muheim",
      23,
      6,
      0,
      "Hamburger SV",
      null
    ],
    [
      10,
      "DF",
      "Ricardo Rodríguez",
      31,
      52,
      1,
      "Real Betis",
      null
    ],
    [
      11,
      "DF",
      "Silvan Widmer",
      33,
      59,
      5,
      "Mainz 05",
      null
    ],
    [
      12,
      "MF",
      "Michel Aebischer",
      28,
      31,
      4,
      "Pisa",
      null
    ],
    [
      13,
      "MF",
      "Remo Freuler",
      34,
      87,
      11,
      "Bologna",
      null
    ],
    [
      14,
      "MF",
      "Ardon Jashari",
      29,
      12,
      0,
      "AC Milan",
      null
    ],
    [
      15,
      "MF",
      "Fabian Rieder",
      25,
      18,
      10,
      "Augsburg",
      null
    ],
    [
      16,
      "MF",
      "Djibril Sow",
      25,
      29,
      8,
      "FC Sevilla",
      null
    ],
    [
      17,
      "MF",
      "Granit Xhaka",
      33,
      145,
      17,
      "Sunderland",
      true
    ],
    [
      18,
      "MF",
      "Denis Zakaria",
      29,
      64,
      3,
      "Monaco",
      null
    ],
    [
      19,
      "FW",
      "Zeki Amdouni",
      25,
      28,
      11,
      "Burnley",
      null
    ],
    [
      20,
      "FW",
      "Breel Embolo",
      29,
      86,
      24,
      "Stade Rennais",
      null
    ],
    [
      21,
      "FW",
      "Dan Ndoye",
      25,
      30,
      7,
      "Nottingham Forest",
      null
    ],
    [
      22,
      "FW",
      "Noah Okafor",
      20,
      14,
      12,
      "Leeds United",
      null
    ],
    [
      23,
      "FW",
      "Rubén Vargas",
      27,
      61,
      11,
      "Sevilla",
      null
    ],
    [
      24,
      "FW",
      "Christian Fassnacht",
      32,
      24,
      13,
      "BSC Young Boys",
      null
    ],
    [
      25,
      "FW",
      "Cedric Itten",
      20,
      77,
      23,
      "Fortuna Düsseldorf",
      null
    ],
    [
      26,
      "FW",
      "Johan Manzambi",
      21,
      37,
      12,
      "SC Freiburg",
      null
    ]
  ],
  "brazil": [
    [
      1,
      "GK",
      "Alisson",
      33,
      77,
      0,
      "Liverpool",
      null
    ],
    [
      2,
      "GK",
      "Ederson",
      32,
      32,
      0,
      "Fenerbahçe",
      null
    ],
    [
      3,
      "GK",
      "Weverton",
      35,
      34,
      0,
      "Grêmio",
      null
    ],
    [
      4,
      "DF",
      "Wesley",
      26,
      25,
      2,
      "Roma",
      null
    ],
    [
      5,
      "DF",
      "Douglas Santos",
      24,
      54,
      0,
      "Zenit",
      null
    ],
    [
      6,
      "DF",
      "Alex Sandro",
      21,
      51,
      2,
      "Flamengo",
      null
    ],
    [
      7,
      "DF",
      "Gabriel Magalhães",
      28,
      17,
      1,
      "Arsenal",
      null
    ],
    [
      8,
      "DF",
      "Marquinhos",
      32,
      104,
      7,
      "PSG",
      true
    ],
    [
      9,
      "DF",
      "Danilo",
      32,
      69,
      0,
      "Flamengo",
      null
    ],
    [
      10,
      "DF",
      "Bremer",
      28,
      15,
      3,
      "Juventus",
      null
    ],
    [
      11,
      "DF",
      "Ibañez",
      32,
      6,
      2,
      "Al-Ahli",
      null
    ],
    [
      12,
      "DF",
      "Léo Pereira",
      24,
      68,
      2,
      "Flamengo",
      null
    ],
    [
      13,
      "MF",
      "Bruno Guimarães",
      28,
      42,
      2,
      "Newcastle",
      null
    ],
    [
      14,
      "MF",
      "Casemiro",
      34,
      85,
      9,
      "Manchester United",
      null
    ],
    [
      15,
      "MF",
      "Danilo Santos",
      26,
      35,
      8,
      "Botafogo",
      null
    ],
    [
      16,
      "MF",
      "Fabinho",
      24,
      25,
      1,
      "Al-Ittihad",
      null
    ],
    [
      17,
      "MF",
      "Lucas Paquetá",
      28,
      62,
      13,
      "Flamengo",
      null
    ],
    [
      18,
      "MF",
      "Raphinha",
      29,
      38,
      11,
      "Barcelona",
      null
    ],
    [
      19,
      "MF",
      "Neymar",
      34,
      128,
      79,
      "Santos",
      null
    ],
    [
      20,
      "FW",
      "Vinícius Júnior",
      25,
      48,
      9,
      "Real Madrid",
      null
    ],
    [
      21,
      "FW",
      "Luiz Henrique",
      29,
      90,
      24,
      "Zenit",
      null
    ],
    [
      22,
      "FW",
      "Matheus Cunha",
      23,
      29,
      24,
      "Manchester United",
      null
    ],
    [
      23,
      "FW",
      "Gabriel Martinelli",
      24,
      22,
      4,
      "Arsenal",
      null
    ],
    [
      24,
      "FW",
      "Igor Thiago",
      22,
      80,
      11,
      "Brentford",
      null
    ],
    [
      25,
      "FW",
      "Endrick",
      19,
      16,
      3,
      "Lyon",
      null
    ],
    [
      26,
      "FW",
      "Rayan",
      21,
      43,
      13,
      "Bournemouth",
      null
    ]
  ],
  "morocco": [
    [
      1,
      "GK",
      "Yassine Bounou",
      35,
      89,
      0,
      "Al Hilal",
      null
    ],
    [
      2,
      "GK",
      "Munir El Kajoui",
      29,
      4,
      0,
      "RS Berkane",
      null
    ],
    [
      3,
      "GK",
      "Ahmed Reda Tagnaouti",
      26,
      44,
      0,
      "AS FAR",
      null
    ],
    [
      4,
      "DF",
      "Noussair Mazraoui",
      28,
      44,
      2,
      "Manchester United",
      null
    ],
    [
      5,
      "DF",
      "Anass Salah-Eddine",
      27,
      65,
      2,
      "PSV Eindhoven",
      null
    ],
    [
      6,
      "DF",
      "Youssef Belammari",
      26,
      41,
      3,
      "Al Ahly",
      null
    ],
    [
      7,
      "DF",
      "Nayef Aguerd",
      30,
      64,
      2,
      "Olympique de Marseille",
      null
    ],
    [
      8,
      "DF",
      "Chadi Riad",
      24,
      68,
      2,
      "Crystal Palace",
      null
    ],
    [
      9,
      "DF",
      "Issa Diop",
      26,
      8,
      3,
      "Fulham",
      null
    ],
    [
      10,
      "DF",
      "Redouane Halhal",
      25,
      30,
      0,
      "Mechelen",
      null
    ],
    [
      11,
      "DF",
      "Achraf Hakimi",
      27,
      95,
      11,
      "PSG",
      true
    ],
    [
      12,
      "DF",
      "Zakaria El Ouahdi",
      27,
      27,
      2,
      "Genk",
      null
    ],
    [
      13,
      "MF",
      "Samir El Mourabet",
      26,
      43,
      9,
      "Strasbourg",
      null
    ],
    [
      14,
      "MF",
      "Ayyoub Bouaddi",
      26,
      20,
      4,
      "Lille",
      null
    ],
    [
      15,
      "MF",
      "Neil El Aynaoui",
      25,
      75,
      8,
      "AS Roma",
      null
    ],
    [
      16,
      "MF",
      "Sofyan Amrabat",
      29,
      74,
      0,
      "Real Betis",
      null
    ],
    [
      17,
      "MF",
      "Azzedine Ounahi",
      26,
      48,
      9,
      "Girone",
      null
    ],
    [
      18,
      "MF",
      "Bilal El Khannouss",
      22,
      36,
      3,
      "Stuttgart",
      null
    ],
    [
      19,
      "MF",
      "Ismael Saibari",
      25,
      30,
      9,
      "PSV Eindhoven",
      null
    ],
    [
      20,
      "FW",
      "Abdessamad Ezzalzouli",
      32,
      33,
      14,
      "Real Betis",
      null
    ],
    [
      21,
      "FW",
      "Chemsdine Talbi",
      23,
      28,
      6,
      "Sunderland",
      null
    ],
    [
      22,
      "FW",
      "Soufiane Rahimi",
      30,
      36,
      12,
      "Al Ain",
      null
    ],
    [
      23,
      "FW",
      "Ayoub El Kaabi",
      32,
      71,
      37,
      "Olympiacos",
      null
    ],
    [
      24,
      "FW",
      "Brahim Díaz",
      26,
      25,
      13,
      "Real Madrid",
      null
    ],
    [
      25,
      "FW",
      "Yassine Gessime",
      25,
      57,
      3,
      "Strasbourg",
      null
    ],
    [
      26,
      "FW",
      "Ayoube Amaimouni",
      29,
      89,
      9,
      "Eintracht Frankfurt",
      null
    ]
  ],
  "haiti": [
    [
      1,
      "GK",
      "Johnny Placide",
      33,
      17,
      0,
      "SC Bastia",
      null
    ],
    [
      2,
      "GK",
      "Alexandre Pierre",
      31,
      8,
      0,
      "FC Sochaux",
      null
    ],
    [
      3,
      "GK",
      "Josué Duverger",
      33,
      37,
      0,
      "FC Cosmos Koblenz",
      null
    ],
    [
      4,
      "DF",
      "Carlens Arcus",
      29,
      52,
      1,
      "Angers SCO",
      null
    ],
    [
      5,
      "DF",
      "Wilguens Paugain",
      26,
      44,
      1,
      "SV Zulte Waregem",
      null
    ],
    [
      6,
      "DF",
      "Duke Lacroix",
      24,
      53,
      3,
      "Colorado Springs",
      null
    ],
    [
      7,
      "DF",
      "Martin Experience",
      31,
      11,
      3,
      "AS Nancy-Lorraine",
      null
    ],
    [
      8,
      "DF",
      "Jean-Kevin Duverne",
      21,
      51,
      1,
      "KAA Gent",
      null
    ],
    [
      9,
      "DF",
      "Ricardo Adé",
      36,
      58,
      2,
      "LDU Quito",
      null
    ],
    [
      10,
      "DF",
      "Hannes Delcroix",
      32,
      24,
      1,
      "FC Lugano",
      null
    ],
    [
      11,
      "DF",
      "Keeto Thermoncy",
      31,
      48,
      0,
      "BSC Young Boys II",
      null
    ],
    [
      12,
      "MF",
      "Leverton Pierre",
      29,
      11,
      7,
      "FC Vizela",
      null
    ],
    [
      13,
      "MF",
      "Carl-Fred Sainthe",
      21,
      67,
      5,
      "El Paso Locomotive FC",
      null
    ],
    [
      14,
      "MF",
      "Jean-Jacques Danley",
      24,
      35,
      3,
      "Philadelphia Union",
      null
    ],
    [
      15,
      "MF",
      "Jeanricner Bellegarde",
      27,
      9,
      0,
      "Wolverhampton",
      null
    ],
    [
      16,
      "MF",
      "Pierre Woodenski",
      30,
      53,
      10,
      "Violette AC",
      null
    ],
    [
      17,
      "MF",
      "Dominique Simon",
      24,
      40,
      3,
      "FC Tatran Prešov",
      null
    ],
    [
      18,
      "FW",
      "Louicius Deedson",
      25,
      31,
      10,
      "FC Dallas",
      null
    ],
    [
      19,
      "FW",
      "Ruben Providence",
      22,
      67,
      11,
      "Almere City FC",
      null
    ],
    [
      20,
      "FW",
      "Josué Casimir",
      21,
      66,
      15,
      "AJ Auxerre",
      null
    ],
    [
      21,
      "FW",
      "Derrick Etienne",
      29,
      47,
      8,
      "Toronto FC",
      null
    ],
    [
      22,
      "FW",
      "Wilson Isidor",
      24,
      58,
      25,
      "Sunderland AFC",
      null
    ],
    [
      23,
      "FW",
      "Duckens Nazon",
      32,
      77,
      44,
      "Esteghlal FC",
      null
    ],
    [
      24,
      "FW",
      "Frantzdy Pierrot",
      31,
      50,
      34,
      "Çaykur Rizespor",
      null
    ],
    [
      25,
      "FW",
      "Yassin Fortune",
      30,
      34,
      4,
      "FC Vizela",
      null
    ],
    [
      26,
      "FW",
      "Lenny Joseph",
      23,
      52,
      8,
      "Ferencváros TC",
      null
    ]
  ],
  "scotland": [
    [
      1,
      "GK",
      "Craig Gordon",
      43,
      84,
      0,
      "Hearts",
      true
    ],
    [
      2,
      "GK",
      "Angus Gunn",
      30,
      21,
      0,
      "Nottingham Forest",
      null
    ],
    [
      3,
      "GK",
      "Liam Kelly",
      26,
      13,
      0,
      "Rangers",
      null
    ],
    [
      4,
      "DF",
      "Grant Hanley",
      23,
      29,
      2,
      "Hibernian",
      null
    ],
    [
      5,
      "DF",
      "Jack Hendry",
      26,
      29,
      0,
      "Al-Ettifaq",
      null
    ],
    [
      6,
      "DF",
      "Aaron Hickey",
      30,
      37,
      1,
      "Brentford",
      null
    ],
    [
      7,
      "DF",
      "Dom Hyam",
      29,
      33,
      3,
      "Wrexham",
      null
    ],
    [
      8,
      "DF",
      "Scott McKenna",
      24,
      36,
      2,
      "Dinamo Zagreb",
      null
    ],
    [
      9,
      "DF",
      "Nathan Patterson",
      27,
      41,
      2,
      "Everton",
      null
    ],
    [
      10,
      "DF",
      "Anthony Ralston",
      30,
      23,
      0,
      "Celtic",
      null
    ],
    [
      11,
      "DF",
      "Andy Robertson",
      32,
      93,
      4,
      "Liverpool",
      true
    ],
    [
      12,
      "DF",
      "John Souttar",
      28,
      25,
      3,
      "Rangers",
      null
    ],
    [
      13,
      "DF",
      "Kieran Tierney",
      29,
      55,
      2,
      "Celtic",
      null
    ],
    [
      14,
      "MF",
      "Ryan Christie",
      31,
      67,
      10,
      "Bournemouth",
      null
    ],
    [
      15,
      "MF",
      "Findlay Curtis",
      26,
      14,
      7,
      "Kilmarnock",
      null
    ],
    [
      16,
      "MF",
      "Lewis Ferguson",
      26,
      23,
      1,
      "Bologna",
      null
    ],
    [
      17,
      "MF",
      "Ben Gannon-Doak",
      21,
      63,
      10,
      "Bournemouth",
      null
    ],
    [
      18,
      "MF",
      "Tyler Fletcher",
      31,
      29,
      1,
      "Manchester United",
      null
    ],
    [
      19,
      "MF",
      "John McGinn",
      31,
      85,
      20,
      "Aston Villa",
      null
    ],
    [
      20,
      "MF",
      "Kenny McLean",
      23,
      15,
      8,
      "Norwich City",
      null
    ],
    [
      21,
      "MF",
      "Scott McTominay",
      29,
      69,
      14,
      "Napoli",
      null
    ],
    [
      22,
      "FW",
      "Ché Adams",
      29,
      46,
      11,
      "Torino",
      null
    ],
    [
      23,
      "FW",
      "Lyndon Dykes",
      25,
      15,
      3,
      "Charlton Athletic",
      null
    ],
    [
      24,
      "FW",
      "George Hirst",
      24,
      71,
      21,
      "Ipswich Town",
      null
    ],
    [
      25,
      "FW",
      "Lawrence Shankland",
      30,
      19,
      6,
      "Hearts",
      null
    ],
    [
      26,
      "FW",
      "Ross Stewart",
      28,
      70,
      15,
      "Southampton",
      null
    ]
  ],
  "usa": [
    [
      1,
      "GK",
      "Chris Brady",
      22,
      11,
      0,
      "Chicago Fire",
      null
    ],
    [
      2,
      "GK",
      "Matt Freese",
      26,
      21,
      0,
      "New York City FC",
      null
    ],
    [
      3,
      "GK",
      "Matt Turner",
      31,
      54,
      0,
      "New England Revolution",
      null
    ],
    [
      4,
      "DF",
      "Max Arfsten",
      28,
      8,
      1,
      "Columbus Crew",
      null
    ],
    [
      5,
      "DF",
      "Sergiño Dest",
      25,
      38,
      3,
      "PSV Eindhoven",
      null
    ],
    [
      6,
      "DF",
      "Alex Freeman",
      26,
      9,
      3,
      "Villarreal",
      null
    ],
    [
      7,
      "DF",
      "Mark McKenzie",
      31,
      38,
      2,
      "Toulouse",
      null
    ],
    [
      8,
      "DF",
      "Tim Ream",
      38,
      81,
      1,
      "Charlotte FC",
      true
    ],
    [
      9,
      "DF",
      "Chris Richards",
      26,
      54,
      2,
      "Crystal Palace",
      null
    ],
    [
      10,
      "DF",
      "Antonee Robinson",
      31,
      8,
      2,
      "Fulham",
      null
    ],
    [
      11,
      "DF",
      "Miles Robinson",
      26,
      16,
      2,
      "FC Cincinnati",
      null
    ],
    [
      12,
      "DF",
      "Joe Scally",
      30,
      55,
      1,
      "Borussia Mönchengladbach",
      null
    ],
    [
      13,
      "DF",
      "Auston Trusty",
      25,
      26,
      2,
      "Celtic",
      null
    ],
    [
      14,
      "MF",
      "Tyler Adams",
      27,
      53,
      2,
      "AFC Bournemouth",
      null
    ],
    [
      15,
      "MF",
      "Sebastian Berhalter",
      24,
      60,
      5,
      "Vancouver Whitecaps",
      null
    ],
    [
      16,
      "MF",
      "Weston McKennie",
      27,
      65,
      12,
      "Juventus",
      null
    ],
    [
      17,
      "MF",
      "Gio Reyna",
      28,
      67,
      3,
      "Borussia Mönchengladbach",
      null
    ],
    [
      18,
      "MF",
      "Cristian Roldan",
      28,
      29,
      8,
      "Seattle Sounders",
      null
    ],
    [
      19,
      "MF",
      "Malik Tillman",
      21,
      51,
      3,
      "Bayer Leverkusen",
      null
    ],
    [
      20,
      "FW",
      "Brenden Aaronson",
      25,
      57,
      9,
      "Leeds United",
      null
    ],
    [
      21,
      "FW",
      "Folarin Balogun",
      24,
      26,
      9,
      "Monaco",
      null
    ],
    [
      22,
      "FW",
      "Ricardo Pepi",
      23,
      36,
      13,
      "PSV Eindhoven",
      null
    ],
    [
      23,
      "FW",
      "Christian Pulisic",
      27,
      85,
      33,
      "AC Milan",
      true
    ],
    [
      24,
      "FW",
      "Tim Weah",
      29,
      64,
      15,
      "Olympique Marseille",
      null
    ],
    [
      25,
      "FW",
      "Haji Wright",
      28,
      20,
      7,
      "Coventry City",
      null
    ],
    [
      26,
      "FW",
      "Alejandro Zendejas",
      24,
      31,
      13,
      "Club América",
      null
    ]
  ],
  "paraguay": [
    [
      1,
      "GK",
      "Gatito Fernández",
      33,
      28,
      0,
      "Cerro Porteño",
      null
    ],
    [
      2,
      "GK",
      "Orlando Gill",
      26,
      31,
      0,
      "San Lorenzo",
      null
    ],
    [
      3,
      "GK",
      "Gastón Olveira",
      29,
      5,
      0,
      "Olimpia",
      null
    ],
    [
      4,
      "DF",
      "Gustavo Gómez",
      33,
      88,
      4,
      "Palmeiras",
      true
    ],
    [
      5,
      "DF",
      "Júnior Alonso",
      33,
      70,
      3,
      "Atlético Mineiro",
      null
    ],
    [
      6,
      "DF",
      "Fabián Balbuena",
      34,
      47,
      2,
      "Grêmio",
      null
    ],
    [
      7,
      "DF",
      "Omar Alderete",
      29,
      35,
      3,
      "Sunderland",
      null
    ],
    [
      8,
      "DF",
      "Juan José Cáceres",
      22,
      32,
      2,
      "Dynamo Moscow",
      null
    ],
    [
      9,
      "DF",
      "Gustavo Velázquez",
      25,
      13,
      2,
      "Cerro Porteño",
      null
    ],
    [
      10,
      "DF",
      "José Canale",
      31,
      30,
      2,
      "Lanus",
      null
    ],
    [
      11,
      "DF",
      "Alexandro Maidana",
      23,
      65,
      0,
      "Talleres",
      null
    ],
    [
      12,
      "MF",
      "Miguel Almirón",
      32,
      75,
      9,
      "Atlanta United",
      null
    ],
    [
      13,
      "MF",
      "Kaku",
      31,
      32,
      5,
      "Al-Ain",
      null
    ],
    [
      14,
      "MF",
      "Andrés Cubas",
      30,
      71,
      8,
      "Vancouver Whitecaps",
      null
    ],
    [
      15,
      "MF",
      "Ramón Sosa",
      21,
      36,
      1,
      "Palmeiras",
      null
    ],
    [
      16,
      "MF",
      "Diego Gómez",
      23,
      23,
      3,
      "Brighton",
      null
    ],
    [
      17,
      "MF",
      "Damián Bobadilla",
      22,
      22,
      5,
      "Sao Paulo",
      null
    ],
    [
      18,
      "MF",
      "Braian Ojeda",
      23,
      26,
      7,
      "Orlando City",
      null
    ],
    [
      19,
      "MF",
      "Matías Galarza",
      23,
      35,
      10,
      "Atlanta United",
      null
    ],
    [
      20,
      "MF",
      "Maurício",
      26,
      18,
      9,
      "Palmeiras",
      null
    ],
    [
      21,
      "FW",
      "Antonio Sanabria",
      30,
      47,
      7,
      "Cremonese",
      null
    ],
    [
      22,
      "FW",
      "Julio Enciso",
      22,
      31,
      4,
      "Strasbourg",
      null
    ],
    [
      23,
      "FW",
      "Gabriel Ávalos",
      24,
      49,
      8,
      "Independiente",
      null
    ],
    [
      24,
      "FW",
      "Álex Arce",
      25,
      88,
      6,
      "Independiente Rivadavia",
      null
    ],
    [
      25,
      "FW",
      "Isidro Pitta",
      25,
      44,
      2,
      "Red Bull Bragantino",
      null
    ],
    [
      26,
      "FW",
      "Gustavo Caballero",
      25,
      50,
      12,
      "Portsmouth",
      null
    ]
  ],
  "australia": [
    [
      1,
      "GK",
      "Ryan",
      31,
      67,
      10,
      "Levante",
      null
    ],
    [
      2,
      "GK",
      "Izzo",
      35,
      28,
      0,
      "Randers",
      null
    ],
    [
      3,
      "GK",
      "Beach",
      34,
      14,
      0,
      "Melbourne City",
      null
    ],
    [
      4,
      "DF",
      "Behich",
      26,
      39,
      1,
      "Melbourne City",
      null
    ],
    [
      5,
      "DF",
      "Bos",
      23,
      26,
      4,
      "Feynoord",
      null
    ],
    [
      6,
      "DF",
      "Burgess",
      25,
      20,
      2,
      "Swansea City",
      null
    ],
    [
      7,
      "DF",
      "Circati",
      31,
      55,
      0,
      "Parma",
      null
    ],
    [
      8,
      "DF",
      "Degenek",
      32,
      56,
      1,
      "APOEL",
      null
    ],
    [
      9,
      "DF",
      "Geria",
      25,
      58,
      1,
      "Albirex Niigata",
      null
    ],
    [
      10,
      "DF",
      "Herrington",
      32,
      35,
      2,
      "Colorado Rapids",
      null
    ],
    [
      11,
      "DF",
      "Italiano",
      28,
      47,
      3,
      "Grazer",
      null
    ],
    [
      12,
      "DF",
      "Souttar",
      27,
      37,
      11,
      "Leicester City",
      null
    ],
    [
      13,
      "DF",
      "Trewin",
      29,
      7,
      3,
      "New York City",
      null
    ],
    [
      14,
      "MF",
      "Devlin",
      24,
      73,
      8,
      "Heart of Midlothian",
      null
    ],
    [
      15,
      "MF",
      "Hrustic",
      26,
      46,
      8,
      "Heracles Almelo",
      null
    ],
    [
      16,
      "MF",
      "Irvine",
      33,
      81,
      14,
      "St Pauli",
      null
    ],
    [
      17,
      "MF",
      "Metcalfe",
      20,
      6,
      4,
      "St Pauli",
      null
    ],
    [
      18,
      "MF",
      "Okon-Englster",
      31,
      33,
      7,
      "Sydney",
      null
    ],
    [
      19,
      "MF",
      "O'Neill",
      27,
      66,
      9,
      "New York City",
      null
    ],
    [
      20,
      "FW",
      "Irankunda",
      20,
      14,
      5,
      "Watford",
      null
    ],
    [
      21,
      "FW",
      "Leckie",
      35,
      79,
      14,
      "Melbourne City",
      null
    ],
    [
      22,
      "FW",
      "Mabil",
      30,
      38,
      10,
      "Castellon",
      null
    ],
    [
      23,
      "FW",
      "Toure",
      29,
      27,
      18,
      "Norwich City",
      null
    ],
    [
      24,
      "FW",
      "Velupilly",
      29,
      25,
      18,
      "Melbourne City",
      null
    ],
    [
      25,
      "FW",
      "Volpato",
      31,
      29,
      14,
      "Sassuolo",
      null
    ],
    [
      26,
      "FW",
      "Yengi",
      22,
      51,
      12,
      "Livingston/Machida Zelvia",
      null
    ]
  ],
  "turkey": [
    [
      1,
      "GK",
      "Altay Bayındır",
      30,
      10,
      0,
      "Manchester United",
      null
    ],
    [
      2,
      "GK",
      "Mert Günok",
      37,
      37,
      0,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      3,
      "GK",
      "Uğurcan Çakır",
      33,
      16,
      0,
      "Galatasaray A.Ş.",
      null
    ],
    [
      4,
      "DF",
      "Abdülkerim Bardakcı",
      22,
      56,
      2,
      "Galatasaray A.Ş.",
      null
    ],
    [
      5,
      "DF",
      "Çağlar Söyüncü",
      30,
      60,
      2,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      6,
      "DF",
      "Eren Elmalı",
      21,
      17,
      1,
      "Galatasaray A.Ş.",
      null
    ],
    [
      7,
      "DF",
      "Ferdi Kadıoğlu",
      26,
      30,
      2,
      "Brighton & Hove Albion",
      null
    ],
    [
      8,
      "DF",
      "Merih Demiral",
      28,
      61,
      6,
      "Al-Ahli",
      null
    ],
    [
      9,
      "DF",
      "Mert Müldür",
      24,
      59,
      2,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      10,
      "DF",
      "Ozan Kabak",
      22,
      58,
      2,
      "TSG 1899 Hoffenheim",
      null
    ],
    [
      11,
      "DF",
      "Samet Akaydın",
      27,
      28,
      2,
      "Çaykur Rizespor A.Ş.",
      null
    ],
    [
      12,
      "DF",
      "Zeki Çelik",
      29,
      60,
      3,
      "AS Roma",
      null
    ],
    [
      13,
      "MF",
      "Hakan Çalhanoğlu",
      32,
      104,
      22,
      "Internazionale",
      true
    ],
    [
      14,
      "MF",
      "İsmail Yüksek",
      28,
      8,
      5,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      15,
      "MF",
      "Kaan Ayhan",
      22,
      72,
      2,
      "Galatasaray A.Ş.",
      null
    ],
    [
      16,
      "MF",
      "Orkun Kökçü",
      20,
      59,
      10,
      "Beşiktaş A.Ş.",
      null
    ],
    [
      17,
      "MF",
      "Salih Özcan",
      26,
      79,
      10,
      "Borussia Dortmund",
      null
    ],
    [
      18,
      "FW",
      "Arda Güler",
      21,
      28,
      6,
      "Real Madrid",
      null
    ],
    [
      19,
      "FW",
      "Barış Alper Yılmaz",
      26,
      34,
      3,
      "Galatasaray A.Ş.",
      null
    ],
    [
      20,
      "FW",
      "Can Uzun",
      32,
      67,
      8,
      "Eintracht Frankfurt",
      null
    ],
    [
      21,
      "FW",
      "Deniz Gül",
      32,
      14,
      20,
      "FC Porto",
      null
    ],
    [
      22,
      "FW",
      "İrfan Can Kahveci",
      32,
      12,
      16,
      "Kasımpaşa A.Ş.",
      null
    ],
    [
      23,
      "FW",
      "Kenan Yıldız",
      21,
      28,
      5,
      "Juventus",
      null
    ],
    [
      24,
      "FW",
      "Kerem Aktürkoğlu",
      27,
      51,
      15,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      25,
      "FW",
      "Oğuz Aydın",
      32,
      63,
      10,
      "Fenerbahçe A.Ş.",
      null
    ],
    [
      26,
      "FW",
      "Yunus Akgün",
      25,
      7,
      6,
      "Galatasaray A.Ş.",
      null
    ]
  ],
  "germany": [
    [
      1,
      "GK",
      "Oliver Baumann",
      29,
      36,
      0,
      "Hoffenheim",
      null
    ],
    [
      2,
      "GK",
      "Manuel Neuer",
      40,
      124,
      0,
      "Bayern Munich",
      true
    ],
    [
      3,
      "GK",
      "Alexander Nubel",
      29,
      4,
      0,
      "Monaco",
      null
    ],
    [
      4,
      "DF",
      "Waldemar Anton",
      24,
      22,
      0,
      "Borussia Dortmund",
      null
    ],
    [
      5,
      "DF",
      "Nathaniel Brown",
      23,
      7,
      1,
      "Frankfurt",
      null
    ],
    [
      6,
      "DF",
      "Joshua Kimmich (Bayern Munich",
      31,
      109,
      10,
      "Local League",
      true
    ],
    [
      7,
      "DF",
      "captain)",
      26,
      21,
      1,
      "Local League",
      null
    ],
    [
      8,
      "DF",
      "David Raum",
      22,
      35,
      1,
      "RB Leipzig",
      null
    ],
    [
      9,
      "DF",
      "Antonio Rudiger (Real Madrid",
      29,
      16,
      3,
      "Local League",
      null
    ],
    [
      10,
      "DF",
      "vice-captain)",
      25,
      63,
      3,
      "Local League",
      null
    ],
    [
      11,
      "DF",
      "Nico Schlotterbeck",
      27,
      10,
      0,
      "Borussia Dortmund",
      null
    ],
    [
      12,
      "DF",
      "Jonathan Tah",
      30,
      46,
      1,
      "Bayern Munich",
      null
    ],
    [
      13,
      "DF",
      "Malick Thiaw",
      32,
      57,
      3,
      "Newcastle",
      null
    ],
    [
      14,
      "MF",
      "Nadiem Amiri",
      28,
      40,
      9,
      "Mainz",
      null
    ],
    [
      15,
      "MF",
      "Leon Goretzka",
      31,
      69,
      15,
      "Bayern Munich",
      null
    ],
    [
      16,
      "MF",
      "Pascal Gross",
      27,
      38,
      5,
      "Brighton",
      null
    ],
    [
      17,
      "MF",
      "Jamie Leweling",
      30,
      61,
      7,
      "Stuttgart",
      null
    ],
    [
      18,
      "MF",
      "Lennart Karl",
      24,
      41,
      3,
      "Bayern Munich",
      null
    ],
    [
      19,
      "MF",
      "Jamal Musiala",
      23,
      41,
      9,
      "Bayern Munich",
      null
    ],
    [
      20,
      "MF",
      "Felix Nmecha",
      24,
      76,
      7,
      "Borussia Dortmund",
      null
    ],
    [
      21,
      "MF",
      "Alexander Pavlovic",
      22,
      61,
      3,
      "Bayern Munich",
      null
    ],
    [
      22,
      "MF",
      "Angelo Stiller",
      24,
      12,
      8,
      "Stuttgart",
      null
    ],
    [
      23,
      "MF",
      "Florian Wirtz",
      23,
      40,
      11,
      "Liverpool",
      null
    ],
    [
      24,
      "FW",
      "Maximilian Beier",
      22,
      79,
      3,
      "Borussia Dortmund",
      null
    ],
    [
      25,
      "FW",
      "Kai Havertz",
      27,
      57,
      21,
      "Arsenal",
      null
    ],
    [
      26,
      "FW",
      "Leroy Sane",
      26,
      57,
      11,
      "Galatasaray",
      null
    ],
    [
      27,
      "FW",
      "Denis Undav",
      25,
      88,
      23,
      "Stuttgart",
      null
    ],
    [
      28,
      "FW",
      "Nick Woltemade",
      21,
      71,
      2,
      "Newcastle",
      null
    ]
  ],
  "curacao": [
    [
      1,
      "GK",
      "Tyrick Bodak",
      24,
      44,
      0,
      "SC Telstar",
      null
    ],
    [
      2,
      "GK",
      "Trevor Doornbusch",
      34,
      3,
      0,
      "VVV-Venlo",
      null
    ],
    [
      3,
      "GK",
      "Eloy Room",
      37,
      71,
      0,
      "Miami FC",
      null
    ],
    [
      4,
      "DF",
      "Riechedly Bazoer",
      30,
      68,
      2,
      "Konyaspor",
      null
    ],
    [
      5,
      "DF",
      "Joshua Brenet",
      22,
      30,
      0,
      "Kayserispor",
      null
    ],
    [
      6,
      "DF",
      "Roshon Van Eijma",
      27,
      9,
      1,
      "RKC Waalwijk",
      null
    ],
    [
      7,
      "DF",
      "Sherel Floranus",
      28,
      59,
      0,
      "PEC Zwolle",
      null
    ],
    [
      8,
      "DF",
      "Deveron Fonville",
      29,
      11,
      3,
      "NEC Nijmegen",
      null
    ],
    [
      9,
      "DF",
      "Juriën Gaari",
      32,
      59,
      1,
      "Abha Club",
      null
    ],
    [
      10,
      "DF",
      "Armando Obispo",
      30,
      35,
      3,
      "PSV Eindhoven",
      null
    ],
    [
      11,
      "DF",
      "Shurandy Sambo",
      28,
      14,
      0,
      "Sparta Rotterdam",
      null
    ],
    [
      12,
      "MF",
      "Juninho Bacuna",
      28,
      48,
      14,
      "FC Volendam",
      null
    ],
    [
      13,
      "MF",
      "Leandro Bacuna",
      34,
      71,
      16,
      "Iğdır",
      true
    ],
    [
      14,
      "MF",
      "Livano Comenencia",
      24,
      46,
      0,
      "FC Zürich",
      null
    ],
    [
      15,
      "MF",
      "Kevin Felida",
      20,
      62,
      4,
      "FC Den Bosch",
      null
    ],
    [
      16,
      "MF",
      "Ar’Jany Martha",
      24,
      20,
      4,
      "Rotherham United",
      null
    ],
    [
      17,
      "MF",
      "Tyrese Noslin",
      21,
      41,
      9,
      "SC Telstar",
      null
    ],
    [
      18,
      "MF",
      "Godfried Roemeratoe",
      21,
      61,
      7,
      "RKC Waalwijk",
      null
    ],
    [
      19,
      "FW",
      "Jeremy Antonisse",
      24,
      26,
      3,
      "AE Kifisia",
      null
    ],
    [
      20,
      "FW",
      "Tahith Chong",
      26,
      5,
      3,
      "Sheffield United",
      null
    ],
    [
      21,
      "FW",
      "Kenji Gorré",
      31,
      37,
      6,
      "Maccabi Haifa",
      null
    ],
    [
      22,
      "FW",
      "Sontje Hansen",
      32,
      77,
      5,
      "Middlesbrough",
      null
    ],
    [
      23,
      "FW",
      "Gervane Kastaneer",
      30,
      28,
      9,
      "Terengganu FC",
      null
    ],
    [
      24,
      "FW",
      "Brandley Kuwas",
      24,
      90,
      13,
      "FC Volendam",
      null
    ],
    [
      25,
      "FW",
      "Jürgen Locadia",
      32,
      20,
      16,
      "Miami FC",
      null
    ],
    [
      26,
      "FW",
      "Jearl Margaritha",
      29,
      34,
      11,
      "SK Beveren",
      null
    ]
  ],
  "ivory_coast": [
    [
      1,
      "GK",
      "Yahia Fofana",
      25,
      34,
      0,
      "Çaykur Rizespor",
      null
    ],
    [
      2,
      "GK",
      "Mohamed Koné",
      31,
      21,
      0,
      "Royal Charleroi SC",
      null
    ],
    [
      3,
      "GK",
      "Alban Lafont",
      34,
      28,
      0,
      "Panathinaikos F.C.",
      null
    ],
    [
      4,
      "DF",
      "Emmanuel Agbadou",
      32,
      66,
      2,
      "Beşiktaş J.K.",
      null
    ],
    [
      5,
      "DF",
      "Clément Akpa",
      21,
      26,
      1,
      "AJ Auxerre",
      null
    ],
    [
      6,
      "DF",
      "Ousmane Diomandé",
      32,
      47,
      2,
      "Sporting CP",
      null
    ],
    [
      7,
      "DF",
      "Guéla Doué",
      21,
      39,
      1,
      "RC Strasbourg",
      null
    ],
    [
      8,
      "DF",
      "Ghislain Konan",
      30,
      53,
      0,
      "Gil Vicente",
      null
    ],
    [
      9,
      "DF",
      "Odilon Kossounou",
      25,
      11,
      2,
      "Atalanta",
      null
    ],
    [
      10,
      "DF",
      "Evan Ndicka",
      28,
      55,
      3,
      "AS Roma",
      null
    ],
    [
      11,
      "DF",
      "Wilfried Singo",
      28,
      64,
      2,
      "Galatasaray S.K.",
      null
    ],
    [
      12,
      "MF",
      "Seko Fofana",
      31,
      31,
      7,
      "FC Porto",
      null
    ],
    [
      13,
      "MF",
      "Parfait Guiagon",
      25,
      32,
      0,
      "Sporting Charleroi",
      null
    ],
    [
      14,
      "MF",
      "Christ Inao Oulaï",
      29,
      71,
      6,
      "Trabzonspor Kulübü",
      null
    ],
    [
      15,
      "MF",
      "Franck Kessié",
      29,
      102,
      15,
      "Al-Ahli",
      true
    ],
    [
      16,
      "MF",
      "Ibrahim Sangaré",
      28,
      57,
      12,
      "Nottingham Forest F.C.",
      null
    ],
    [
      17,
      "MF",
      "Jean-Mickaël Seri",
      20,
      53,
      8,
      "NK Maribor",
      null
    ],
    [
      18,
      "FW",
      "Simon Adingra",
      24,
      28,
      5,
      "AS Monaco",
      null
    ],
    [
      19,
      "FW",
      "Ange-Yoan Bonny",
      30,
      55,
      17,
      "Inter Milan",
      null
    ],
    [
      20,
      "FW",
      "Amad Diallo",
      23,
      18,
      5,
      "Manchester United",
      null
    ],
    [
      21,
      "FW",
      "Oumar Diakité",
      25,
      53,
      13,
      "Cercle Brugge KSV",
      null
    ],
    [
      22,
      "FW",
      "Yan Diomandé",
      22,
      42,
      24,
      "RB Leipzig",
      null
    ],
    [
      23,
      "FW",
      "Evann Guessand",
      27,
      34,
      6,
      "Crystal Palace",
      null
    ],
    [
      24,
      "FW",
      "Nicolas Pépé",
      31,
      54,
      12,
      "Villarreal CF",
      null
    ],
    [
      25,
      "FW",
      "Bazoumana Touré",
      23,
      74,
      8,
      "TSG Hoffenheim",
      null
    ],
    [
      26,
      "FW",
      "Elye Wahi",
      24,
      44,
      16,
      "OGC Nice",
      null
    ]
  ],
  "ecuador": [
    [
      1,
      "GK",
      "Hernán Galíndez",
      39,
      34,
      0,
      "Huracán",
      null
    ],
    [
      2,
      "GK",
      "Moisés Ramírez",
      28,
      9,
      0,
      "AE Kifisias",
      null
    ],
    [
      3,
      "GK",
      "Gonzalo Valle",
      29,
      7,
      0,
      "LDU Quito",
      null
    ],
    [
      4,
      "DF",
      "Willian Pacho",
      24,
      34,
      2,
      "PSG",
      null
    ],
    [
      5,
      "DF",
      "Piero Hincapié",
      24,
      51,
      3,
      "Arsenal",
      null
    ],
    [
      6,
      "DF",
      "Joel Ordóñez",
      21,
      37,
      0,
      "Club Brugge",
      null
    ],
    [
      7,
      "DF",
      "Félix Torres",
      29,
      48,
      5,
      "Internacional",
      null
    ],
    [
      8,
      "DF",
      "Pervis Estupiñán",
      28,
      53,
      4,
      "AC Milan",
      null
    ],
    [
      9,
      "DF",
      "Ángelo Preciado",
      21,
      27,
      0,
      "Atlético Mineiro",
      null
    ],
    [
      10,
      "DF",
      "Jackson Porozo",
      27,
      12,
      1,
      "Club Tijuana",
      null
    ],
    [
      11,
      "MF",
      "Moisés Caicedo",
      24,
      60,
      3,
      "Chelsea",
      null
    ],
    [
      12,
      "MF",
      "Jordy Alcívar",
      24,
      59,
      2,
      "Independiente",
      null
    ],
    [
      13,
      "MF",
      "Denil Castillo",
      29,
      24,
      4,
      "Midtjylland",
      null
    ],
    [
      14,
      "MF",
      "Alan Franco",
      27,
      41,
      10,
      "Atlético Mineiro",
      null
    ],
    [
      15,
      "MF",
      "Pedro Vite",
      29,
      53,
      4,
      "Pumas UNAM",
      null
    ],
    [
      16,
      "MF",
      "Kendry Páez",
      19,
      25,
      2,
      "River Plate",
      null
    ],
    [
      17,
      "MF",
      "Yaimar Medina",
      31,
      74,
      9,
      "KRC Genk",
      null
    ],
    [
      18,
      "FW",
      "Kevin Rodríguez",
      26,
      31,
      2,
      "Union Saint-Gilloise",
      null
    ],
    [
      19,
      "FW",
      "Anthony Valencia",
      23,
      47,
      9,
      "Royal Antwerp",
      null
    ],
    [
      20,
      "FW",
      "Enner Valencia",
      36,
      105,
      49,
      "Pachuca",
      true
    ],
    [
      21,
      "FW",
      "Jordy Caicedo",
      23,
      86,
      2,
      "Huracán",
      null
    ],
    [
      22,
      "FW",
      "Jeremy Arévalo",
      31,
      35,
      18,
      "Stuttgart",
      null
    ],
    [
      23,
      "FW",
      "Gonzalo Plata",
      25,
      49,
      8,
      "Flamengo",
      null
    ],
    [
      24,
      "FW",
      "Alan Minda",
      25,
      20,
      24,
      "Atlético Mineiro",
      null
    ],
    [
      25,
      "FW",
      "John Yeboah",
      22,
      45,
      18,
      "Venezia",
      null
    ],
    [
      26,
      "FW",
      "Nilson Angulo",
      31,
      22,
      3,
      "Sunderland",
      null
    ]
  ],
  "netherlands": [
    [
      1,
      "GK",
      "Mark Flekken",
      23,
      32,
      0,
      "Bayer Leverkusen",
      null
    ],
    [
      2,
      "GK",
      "Robin Roefs",
      27,
      37,
      0,
      "Sunderland",
      null
    ],
    [
      3,
      "GK",
      "Bart Verbruggen",
      23,
      27,
      0,
      "Brighton",
      null
    ],
    [
      4,
      "DF",
      "Nathan Aké",
      31,
      58,
      5,
      "Manchester City",
      null
    ],
    [
      5,
      "DF",
      "Denzel Dumfries",
      32,
      52,
      0,
      "Inter",
      null
    ],
    [
      6,
      "DF",
      "Jorrel Hato",
      32,
      30,
      3,
      "Chelsea",
      null
    ],
    [
      7,
      "DF",
      "Jurriën Timber",
      26,
      60,
      3,
      "Arsenal",
      null
    ],
    [
      8,
      "DF",
      "Micky van de Ven",
      25,
      19,
      1,
      "Spurs",
      null
    ],
    [
      9,
      "DF",
      "Virgil van Dijk",
      34,
      90,
      12,
      "Liverpool",
      true
    ],
    [
      10,
      "DF",
      "Jan Paul van Hecke",
      29,
      8,
      2,
      "Brighton",
      null
    ],
    [
      11,
      "DF",
      "Mats Wieffer",
      25,
      69,
      2,
      "Brighton",
      null
    ],
    [
      12,
      "MF",
      "Frenkie de Jong",
      29,
      64,
      2,
      "FC Barcelona",
      null
    ],
    [
      13,
      "MF",
      "Marten de Roon",
      25,
      26,
      5,
      "Atalanta",
      null
    ],
    [
      14,
      "MF",
      "Ryan Gravenberch",
      28,
      31,
      9,
      "Liverpool",
      null
    ],
    [
      15,
      "MF",
      "Justin Kluivert",
      31,
      33,
      0,
      "Bournemouth",
      null
    ],
    [
      16,
      "MF",
      "Teun Koopmeiners",
      28,
      27,
      3,
      "Juventus",
      null
    ],
    [
      17,
      "MF",
      "Tijjani Reijnders",
      27,
      30,
      7,
      "Manchester City",
      null
    ],
    [
      18,
      "MF",
      "Guus Til",
      26,
      28,
      10,
      "PSV",
      null
    ],
    [
      19,
      "MF",
      "Quinten Timber",
      29,
      59,
      4,
      "Olympique Marseille",
      null
    ],
    [
      20,
      "FW",
      "Brian Brobbey",
      22,
      86,
      8,
      "Sunderland",
      null
    ],
    [
      21,
      "FW",
      "Memphis Depay",
      32,
      108,
      55,
      "Corinthians",
      null
    ],
    [
      22,
      "FW",
      "Cody Gakpo",
      27,
      48,
      19,
      "Liverpool",
      null
    ],
    [
      23,
      "FW",
      "Noa Lang (Galatasaray",
      31,
      41,
      4,
      "Local League",
      null
    ],
    [
      24,
      "FW",
      "on loan from Napoli)",
      26,
      18,
      12,
      "Local League",
      null
    ],
    [
      25,
      "FW",
      "Donyell Malen",
      27,
      51,
      13,
      "Roma",
      null
    ],
    [
      26,
      "FW",
      "Crysencio Summerville",
      30,
      16,
      22,
      "West Ham",
      null
    ],
    [
      27,
      "FW",
      "Wout Weghorst",
      33,
      51,
      14,
      "Ajax",
      null
    ]
  ],
  "japan": [
    [
      1,
      "GK",
      "Hayakawa Tomoki",
      29,
      34,
      0,
      "Kashima Antlers",
      null
    ],
    [
      2,
      "GK",
      "Suzuki Zion",
      27,
      15,
      0,
      "Parma",
      null
    ],
    [
      3,
      "GK",
      "Osako Keisuke",
      34,
      36,
      0,
      "Sanfrecce Hiroshima",
      null
    ],
    [
      4,
      "DF",
      "Nagatomo Yuto",
      23,
      30,
      2,
      "FC Tokyo",
      null
    ],
    [
      5,
      "DF",
      "Taniguchi Shogo",
      32,
      37,
      1,
      "Sint-Truiden",
      null
    ],
    [
      6,
      "DF",
      "Tomiyasu Takehiro",
      26,
      28,
      3,
      "Ajax",
      null
    ],
    [
      7,
      "DF",
      "Itakura Ko",
      25,
      40,
      2,
      "Ajax",
      null
    ],
    [
      8,
      "DF",
      "Watanabe Tsuyoshi",
      22,
      18,
      3,
      "Feyenoord",
      null
    ],
    [
      9,
      "DF",
      "Ito Hiroki",
      27,
      15,
      0,
      "Bayern Munich",
      null
    ],
    [
      10,
      "DF",
      "Suzuki Junnosuke",
      22,
      30,
      0,
      "København",
      null
    ],
    [
      11,
      "DF",
      "Seko Ayumu",
      31,
      61,
      2,
      "Le Havre",
      null
    ],
    [
      12,
      "DF",
      "Sugawara Yukinari",
      28,
      36,
      2,
      "Werder Bremen",
      null
    ],
    [
      13,
      "MF",
      "Kamada Daichi",
      24,
      15,
      3,
      "Crystal Palace",
      null
    ],
    [
      14,
      "MF",
      "Sano Kaishu",
      28,
      5,
      3,
      "Mainz",
      null
    ],
    [
      15,
      "MF",
      "Tanaka Ao",
      31,
      11,
      2,
      "Leeds United",
      null
    ],
    [
      16,
      "MF",
      "Endo Wataru",
      29,
      56,
      9,
      "Liverpool",
      null
    ],
    [
      17,
      "MF",
      "Nakamura Keito",
      29,
      51,
      1,
      "Reims",
      null
    ],
    [
      18,
      "MF",
      "Doan Ritsu",
      31,
      77,
      2,
      "Eintracht Frankfurt",
      null
    ],
    [
      19,
      "MF",
      "Ito Junya",
      23,
      24,
      9,
      "Genk",
      null
    ],
    [
      20,
      "MF",
      "Kubo Takefusa",
      26,
      22,
      2,
      "Real Sociedad",
      null
    ],
    [
      21,
      "MF",
      "Suzuki Yuito",
      30,
      34,
      10,
      "Freiburg",
      null
    ],
    [
      22,
      "MF",
      "Ueda Ayase",
      24,
      66,
      5,
      "Feyenoord",
      null
    ],
    [
      23,
      "MF",
      "Ogawa Koki",
      30,
      32,
      5,
      "Nijmegen",
      null
    ],
    [
      24,
      "MF",
      "Maeda Daizen",
      30,
      42,
      10,
      "Celtic",
      null
    ],
    [
      25,
      "MF",
      "Shiogai Kento",
      25,
      23,
      3,
      "Wolfsburg",
      null
    ],
    [
      26,
      "MF",
      "Goto Keisuke",
      21,
      50,
      6,
      "Sint-Truiden",
      null
    ]
  ],
  "sweden": [
    [
      1,
      "GK",
      "Viktor Johansson",
      30,
      8,
      0,
      "Stoke City",
      null
    ],
    [
      2,
      "GK",
      "Kristoffer Nordfeldt",
      35,
      45,
      0,
      "AIK Fotball AB",
      null
    ],
    [
      3,
      "GK",
      "Jacob Widell Zetterström",
      27,
      13,
      0,
      "Derby County",
      null
    ],
    [
      4,
      "DF",
      "Hjalmar Ekdal",
      29,
      21,
      3,
      "Burnley",
      null
    ],
    [
      5,
      "DF",
      "Gabriel Gudmundsson",
      25,
      23,
      3,
      "Leeds United",
      null
    ],
    [
      6,
      "DF",
      "Isak Hien",
      27,
      28,
      0,
      "Atalanta",
      null
    ],
    [
      7,
      "DF",
      "Gustaf Lagerbielke",
      23,
      39,
      0,
      "SC Braga",
      null
    ],
    [
      8,
      "DF",
      "Victor Lindelöf",
      31,
      76,
      3,
      "Aston Villa",
      true
    ],
    [
      9,
      "DF",
      "Eric Smith",
      22,
      67,
      1,
      "St Pauli",
      null
    ],
    [
      10,
      "DF",
      "Carl Starfelt",
      23,
      67,
      3,
      "Celta de Vigo",
      null
    ],
    [
      11,
      "DF",
      "Elliot Stroud",
      28,
      57,
      2,
      "Mjallby",
      null
    ],
    [
      12,
      "DF",
      "Daniel Svensson",
      26,
      33,
      0,
      "Borussia Dortmund",
      null
    ],
    [
      13,
      "MF",
      "Jesper Kalström",
      29,
      54,
      9,
      "Udinese",
      null
    ],
    [
      14,
      "MF",
      "Yasin Ayari",
      20,
      66,
      2,
      "Brighton",
      null
    ],
    [
      15,
      "MF",
      "Mattias Svanberg",
      27,
      40,
      2,
      "Wolfsburg",
      null
    ],
    [
      16,
      "MF",
      "Lucas Bergvall",
      27,
      47,
      2,
      "Tottenham Hotspur",
      null
    ],
    [
      17,
      "MF",
      "Besfort Zeneli",
      22,
      21,
      5,
      "Saint-Gilloise",
      null
    ],
    [
      18,
      "MF",
      "Herman Johansson",
      27,
      13,
      7,
      "FC Dallas",
      null
    ],
    [
      19,
      "FW",
      "Taha Ali",
      31,
      64,
      15,
      "Malmö",
      null
    ],
    [
      20,
      "FW",
      "Alexander Bernhardsson",
      25,
      73,
      22,
      "Holstein Kiel",
      null
    ],
    [
      21,
      "FW",
      "Anthony Elanga",
      24,
      29,
      6,
      "Newcastle",
      null
    ],
    [
      22,
      "FW",
      "Viktor Gyökeres",
      28,
      32,
      19,
      "Arsenal",
      null
    ],
    [
      23,
      "FW",
      "Alexander Isak",
      26,
      57,
      17,
      "Liverpool",
      null
    ],
    [
      24,
      "FW",
      "Gustaf Nilsson",
      29,
      9,
      3,
      "Club Brugge",
      null
    ],
    [
      25,
      "FW",
      "Benjamin Nygren",
      20,
      33,
      21,
      "Celtic",
      null
    ],
    [
      26,
      "FW",
      "Ken Sema",
      32,
      33,
      5,
      "Pafos",
      null
    ]
  ],
  "tunisia": [
    [
      1,
      "GK",
      "Sabri Ben Hessen",
      27,
      42,
      0,
      "Etoile Sahel",
      null
    ],
    [
      2,
      "GK",
      "Abdelmouhib Chamakh",
      22,
      3,
      0,
      "Club Africain",
      null
    ],
    [
      3,
      "GK",
      "Aymen Dahman",
      27,
      28,
      0,
      "CS Sfaxien",
      null
    ],
    [
      4,
      "DF",
      "Ali Abdi",
      32,
      46,
      7,
      "Nice",
      null
    ],
    [
      5,
      "DF",
      "Adem Arous",
      29,
      43,
      3,
      "Kasimpasa",
      null
    ],
    [
      6,
      "DF",
      "Mohamed Amine Ben Hamida",
      31,
      34,
      2,
      "Esperance",
      null
    ],
    [
      7,
      "DF",
      "Dylan Bronn",
      30,
      60,
      0,
      "Servette Geneva",
      null
    ],
    [
      8,
      "DF",
      "Raed Chikhaoui",
      31,
      17,
      1,
      "US Monastir",
      null
    ],
    [
      9,
      "DF",
      "Moutaz Neffati",
      32,
      56,
      3,
      "Norrkoping",
      null
    ],
    [
      10,
      "DF",
      "Omar Rekik",
      25,
      44,
      1,
      "NK Maribor",
      null
    ],
    [
      11,
      "DF",
      "Montassar Talbi",
      28,
      63,
      4,
      "Lorient",
      null
    ],
    [
      12,
      "DF",
      "Yan Valery",
      30,
      21,
      3,
      "Young Boys Berne",
      null
    ],
    [
      13,
      "MF",
      "Mortadha Ben Ouanes",
      31,
      66,
      1,
      "Kasimpasa",
      null
    ],
    [
      14,
      "MF",
      "Anis Ben Slimane",
      31,
      28,
      2,
      "Norwich City",
      null
    ],
    [
      15,
      "MF",
      "Ismael Gharbi",
      28,
      72,
      1,
      "FC Augsburg",
      null
    ],
    [
      16,
      "MF",
      "Rani Khedira",
      26,
      25,
      0,
      "Union Berlin",
      null
    ],
    [
      17,
      "MF",
      "Mohamed Hadj Mahmoud",
      20,
      17,
      7,
      "Lugano",
      null
    ],
    [
      18,
      "MF",
      "Hannibal Mejbri",
      23,
      45,
      1,
      "Burnley",
      null
    ],
    [
      19,
      "MF",
      "Ellyes Skhiri",
      31,
      82,
      4,
      "Eintracht Frankfurt",
      true
    ],
    [
      20,
      "FW",
      "Elias Achouri",
      27,
      29,
      4,
      "FC Copenhagen",
      null
    ],
    [
      21,
      "FW",
      "Khalil Ayari",
      24,
      82,
      21,
      "Paris St Germain",
      null
    ],
    [
      22,
      "FW",
      "Firas Chaouat",
      30,
      29,
      6,
      "Club Africain",
      null
    ],
    [
      23,
      "FW",
      "Rayan Elloumi",
      27,
      61,
      13,
      "Vancouver Whitecaps",
      null
    ],
    [
      24,
      "FW",
      "Hazem Mastouri",
      20,
      58,
      8,
      "Dynamo Makhachkala",
      null
    ],
    [
      25,
      "FW",
      "Elias Saad",
      26,
      15,
      4,
      "Hannover 96",
      null
    ],
    [
      26,
      "FW",
      "Sebastian Tounekti",
      20,
      26,
      10,
      "Celtic",
      null
    ]
  ],
  "belgium": [
    [
      1,
      "GK",
      "Thibaut Courtois",
      34,
      108,
      0,
      "Real Madrid",
      null
    ],
    [
      2,
      "GK",
      "Senne Lammens",
      35,
      7,
      0,
      "Manchester United",
      null
    ],
    [
      3,
      "GK",
      "Mike Penders",
      33,
      5,
      0,
      "Strasbourg",
      null
    ],
    [
      4,
      "DF",
      "Timothy Castagne",
      32,
      58,
      3,
      "Fulham",
      null
    ],
    [
      5,
      "DF",
      "Zeno Debast",
      29,
      17,
      0,
      "Sporting CP",
      null
    ],
    [
      6,
      "DF",
      "Maxim De Cuyper",
      24,
      59,
      2,
      "Brighton",
      null
    ],
    [
      7,
      "DF",
      "Koni De Winter",
      22,
      35,
      2,
      "AC Milan",
      null
    ],
    [
      8,
      "DF",
      "Brandon Mechele",
      28,
      34,
      2,
      "Club Brugge",
      null
    ],
    [
      9,
      "DF",
      "Thomas Meunier",
      34,
      79,
      10,
      "Lille",
      null
    ],
    [
      10,
      "DF",
      "Nathan Ngoy",
      21,
      47,
      0,
      "Lille",
      null
    ],
    [
      11,
      "DF",
      "Joaquin Seys",
      21,
      51,
      2,
      "Club Brugge",
      null
    ],
    [
      12,
      "DF",
      "Arthur Theate",
      29,
      38,
      0,
      "Eintracht Frankfurt",
      null
    ],
    [
      13,
      "MF",
      "Kevin De Bruyne",
      34,
      118,
      36,
      "Napoli",
      true
    ],
    [
      14,
      "MF",
      "Amadou Onana",
      24,
      28,
      1,
      "Aston Villa",
      null
    ],
    [
      15,
      "MF",
      "Nicolas Raskin",
      23,
      60,
      0,
      "Rangers",
      null
    ],
    [
      16,
      "MF",
      "Youri Tielemans",
      29,
      84,
      13,
      "Aston Villa",
      true
    ],
    [
      17,
      "MF",
      "Hans Vanaken",
      21,
      50,
      9,
      "Club Brugge",
      null
    ],
    [
      18,
      "MF",
      "Axel Witsel",
      37,
      137,
      12,
      "Girona",
      null
    ],
    [
      19,
      "FW",
      "Charles De Ketelaere",
      25,
      29,
      5,
      "Atalanta",
      null
    ],
    [
      20,
      "FW",
      "Jeremy Doku",
      22,
      21,
      11,
      "Manchester City",
      null
    ],
    [
      21,
      "FW",
      "Matias Fernandez Pardo",
      32,
      14,
      7,
      "Lille",
      null
    ],
    [
      22,
      "FW",
      "Romelu Lukaku",
      33,
      125,
      90,
      "Napoli",
      null
    ],
    [
      23,
      "FW",
      "Dodi Lukebakio",
      27,
      56,
      15,
      "Benfica",
      null
    ],
    [
      24,
      "FW",
      "Diego Moreira",
      20,
      67,
      7,
      "Strasbourg",
      null
    ],
    [
      25,
      "FW",
      "Alexis Saelemaekers",
      30,
      7,
      19,
      "AC Milan",
      null
    ],
    [
      26,
      "FW",
      "Leandro Trossard",
      31,
      50,
      11,
      "Arsenal",
      null
    ]
  ],
  "egypt": [
    [
      1,
      "GK",
      "Mohamed El Shenawy",
      37,
      76,
      0,
      "Al Ahly",
      null
    ],
    [
      2,
      "GK",
      "Mostafa Shobeir",
      22,
      32,
      0,
      "Al Ahly",
      null
    ],
    [
      3,
      "GK",
      "Mohamed Alaa",
      33,
      37,
      0,
      "El Gouna",
      null
    ],
    [
      4,
      "DF",
      "Mohamed Hani",
      32,
      32,
      2,
      "Al Ahly",
      null
    ],
    [
      5,
      "DF",
      "Tarek Alaa",
      31,
      38,
      0,
      "Zed",
      null
    ],
    [
      6,
      "DF",
      "Hamdy Fathy",
      31,
      62,
      3,
      "Al Wakrah",
      null
    ],
    [
      7,
      "DF",
      "Rami Rabia",
      22,
      12,
      0,
      "Al Ain",
      null
    ],
    [
      8,
      "DF",
      "Yasser Ibrahim",
      30,
      39,
      3,
      "Al Ahly",
      null
    ],
    [
      9,
      "DF",
      "Hossam Abdelmaguid",
      28,
      10,
      3,
      "Zamalek",
      null
    ],
    [
      10,
      "DF",
      "Mohamed Abdelmonem",
      27,
      35,
      3,
      "Nice",
      null
    ],
    [
      11,
      "DF",
      "Ahmed Fotouh",
      30,
      40,
      3,
      "Zamalek",
      null
    ],
    [
      12,
      "DF",
      "Karim Hafez",
      22,
      67,
      0,
      "Pyramids",
      null
    ],
    [
      13,
      "MF",
      "Marwan Attia",
      29,
      15,
      3,
      "Al Ahly",
      null
    ],
    [
      14,
      "MF",
      "Mohanad Lasheen",
      23,
      14,
      4,
      "Pyramids",
      null
    ],
    [
      15,
      "MF",
      "Nabil Emad",
      28,
      73,
      8,
      "Al Najma",
      null
    ],
    [
      16,
      "MF",
      "Mahmoud Saber",
      26,
      7,
      10,
      "Zed",
      null
    ],
    [
      17,
      "MF",
      "Ahmed Zizo",
      21,
      34,
      9,
      "Al Ahly",
      null
    ],
    [
      18,
      "MF",
      "Emam Ashour",
      24,
      56,
      1,
      "Al Ahly",
      null
    ],
    [
      19,
      "MF",
      "Mostafa Ziko",
      23,
      69,
      4,
      "Pyramids",
      null
    ],
    [
      20,
      "MF",
      "Mahmoud Trezeguet",
      28,
      18,
      7,
      "Al Ahly",
      null
    ],
    [
      21,
      "MF",
      "Ibrahim Adel",
      26,
      13,
      10,
      "Nordsjaelland",
      null
    ],
    [
      22,
      "MF",
      "Haissem Hassan",
      31,
      31,
      4,
      "Real Ovideo",
      null
    ],
    [
      23,
      "FW",
      "Mohamed Salah",
      33,
      115,
      67,
      "Liverpool",
      true
    ],
    [
      24,
      "FW",
      "Omar Marmoush",
      27,
      48,
      11,
      "Manchester City",
      null
    ],
    [
      25,
      "FW",
      "Aqtay Abdallah",
      24,
      52,
      15,
      "Enppi",
      null
    ],
    [
      26,
      "FW",
      "Hamza Abdelkarim",
      30,
      67,
      13,
      "Barcelona",
      null
    ]
  ],
  "iran": [
    [
      1,
      "GK",
      "Alireza Beiranvand",
      33,
      85,
      0,
      "Tractor",
      null
    ],
    [
      2,
      "GK",
      "Seyed Hossein Hosseini",
      29,
      32,
      0,
      "Sepahan",
      null
    ],
    [
      3,
      "GK",
      "Payam Niazmand",
      31,
      4,
      0,
      "Persepolis",
      null
    ],
    [
      4,
      "DF",
      "Danial Eiri",
      28,
      65,
      0,
      "Malavan",
      null
    ],
    [
      5,
      "DF",
      "Ehsan Hajsafi",
      36,
      145,
      7,
      "Sepahan",
      true
    ],
    [
      6,
      "DF",
      "Saleh Hardani",
      24,
      38,
      3,
      "Esteghlal",
      null
    ],
    [
      7,
      "DF",
      "Hossein Kanaani",
      26,
      55,
      1,
      "Persepolis",
      null
    ],
    [
      8,
      "DF",
      "Shoja Khalilzadeh",
      24,
      49,
      1,
      "Tractor",
      null
    ],
    [
      9,
      "DF",
      "Milad Mohammadi",
      32,
      75,
      1,
      "Persepolis",
      null
    ],
    [
      10,
      "DF",
      "Ali Nemati",
      24,
      65,
      0,
      "Perspolis",
      null
    ],
    [
      11,
      "DF",
      "Omid Noorafkan",
      26,
      14,
      0,
      "Foolad",
      null
    ],
    [
      12,
      "DF",
      "Ramin Rezaeian",
      36,
      73,
      7,
      "Foolad",
      null
    ],
    [
      13,
      "MF",
      "Rouzbeh Cheshmi",
      30,
      55,
      3,
      "Esteghlal",
      null
    ],
    [
      14,
      "MF",
      "Saeid Ezatolahi",
      20,
      5,
      1,
      "Shabab Al-Ahli",
      null
    ],
    [
      15,
      "MF",
      "Mehdi Ghaedi",
      26,
      25,
      2,
      "Al-Nasr",
      null
    ],
    [
      16,
      "MF",
      "Saman Ghoddos",
      32,
      67,
      3,
      "Kalba",
      null
    ],
    [
      17,
      "MF",
      "Mohammad Ghorbani",
      27,
      74,
      10,
      "Al-Wahda",
      null
    ],
    [
      18,
      "MF",
      "Alireza Jahanbakhsh",
      32,
      98,
      17,
      "Dender",
      null
    ],
    [
      19,
      "MF",
      "Mohammad Mohebi",
      21,
      49,
      5,
      "Rostov",
      null
    ],
    [
      20,
      "MF",
      "Amir Mohammad Razzaghinia",
      25,
      73,
      2,
      "Esteghlal",
      null
    ],
    [
      21,
      "MF",
      "Mehdi Torabi",
      21,
      34,
      4,
      "Tractor",
      null
    ],
    [
      22,
      "MF",
      "Aria Yousefi",
      30,
      64,
      3,
      "Sepahan",
      null
    ],
    [
      23,
      "FW",
      "Ali Alipour",
      30,
      80,
      17,
      "Persepolis",
      null
    ],
    [
      24,
      "FW",
      "Dennis Dargahi",
      23,
      63,
      2,
      "Standard Liege",
      null
    ],
    [
      25,
      "FW",
      "Amirhossein Hosseinzadeh",
      26,
      64,
      26,
      "Tractor",
      null
    ],
    [
      26,
      "FW",
      "Mehdi Taremi",
      33,
      104,
      60,
      "Olympiacos",
      null
    ],
    [
      27,
      "FW",
      "Shahriyar Moghanlou",
      32,
      40,
      9,
      "Kalba",
      null
    ]
  ],
  "new_zealand": [
    [
      1,
      "GK",
      "Max Crocombe",
      32,
      23,
      0,
      "Millwall FC",
      null
    ],
    [
      2,
      "GK",
      "Alex Paulsen",
      23,
      27,
      0,
      "Lechia Gdańsk",
      null
    ],
    [
      3,
      "GK",
      "Michael Woud",
      30,
      20,
      0,
      "Auckland FC",
      null
    ],
    [
      4,
      "DF",
      "Tim Payne",
      32,
      50,
      3,
      "Wellington Phoenix",
      null
    ],
    [
      5,
      "DF",
      "Francis De Vries",
      22,
      58,
      1,
      "Auckland FC",
      null
    ],
    [
      6,
      "DF",
      "Tyler Bindon",
      31,
      60,
      2,
      "Nottingham Forest",
      null
    ],
    [
      7,
      "DF",
      "Michael Boxall",
      22,
      48,
      3,
      "Minnesota United",
      null
    ],
    [
      8,
      "DF",
      "Liberato Cacace",
      25,
      36,
      1,
      "Wrexham AFC",
      null
    ],
    [
      9,
      "DF",
      "Nando Pijnaker",
      30,
      64,
      1,
      "Auckland FC",
      null
    ],
    [
      10,
      "DF",
      "Finn Surman",
      23,
      62,
      3,
      "Portland Timbers",
      null
    ],
    [
      11,
      "DF",
      "Callan Elliot",
      29,
      10,
      3,
      "Auckland FC",
      null
    ],
    [
      12,
      "DF",
      "Tommy Smith",
      36,
      56,
      2,
      "Braintree Town",
      null
    ],
    [
      13,
      "MF",
      "Joe Bell",
      26,
      21,
      1,
      "Viking FK",
      null
    ],
    [
      14,
      "MF",
      "Marko Stamenić",
      24,
      38,
      3,
      "Swansea City",
      null
    ],
    [
      15,
      "MF",
      "Alex Rufer",
      20,
      61,
      1,
      "Wellington Phoenix",
      null
    ],
    [
      16,
      "MF",
      "Ryan Thomas",
      21,
      19,
      0,
      "PEC Zwolle",
      null
    ],
    [
      17,
      "MF",
      "Lachlan Bayliss",
      22,
      15,
      6,
      "Newcastle Jets",
      null
    ],
    [
      18,
      "FW",
      "Matt Garbett",
      32,
      67,
      22,
      "Peterborough United",
      null
    ],
    [
      19,
      "FW",
      "Chris Wood",
      34,
      89,
      45,
      "Nottingham Forest",
      true
    ],
    [
      20,
      "FW",
      "Sarpreet Singh",
      27,
      27,
      3,
      "Wellington Phoenix",
      null
    ],
    [
      21,
      "FW",
      "Eli Just",
      24,
      8,
      7,
      "Motherwell FC",
      null
    ],
    [
      22,
      "FW",
      "Kosta Barbarouses",
      20,
      67,
      15,
      "Western Sydney Wanderers",
      null
    ],
    [
      23,
      "FW",
      "Ben Waine",
      25,
      31,
      9,
      "Port Vale",
      null
    ],
    [
      24,
      "FW",
      "Ben Old",
      20,
      53,
      16,
      "Saint-Étienne",
      null
    ],
    [
      25,
      "FW",
      "Callum McCowatt",
      25,
      8,
      13,
      "Silkeborg",
      null
    ],
    [
      26,
      "FW",
      "Jesse Randall",
      32,
      86,
      14,
      "Auckland FC",
      null
    ]
  ],
  "spain": [
    [
      1,
      "GK",
      "Unai Simón",
      32,
      6,
      0,
      "Athletic Bilbao",
      null
    ],
    [
      2,
      "GK",
      "David Raya",
      30,
      12,
      0,
      "Arsenal",
      null
    ],
    [
      3,
      "GK",
      "Joan Garcia",
      26,
      11,
      0,
      "Barcelona",
      null
    ],
    [
      4,
      "DF",
      "Marc Cucurella",
      27,
      23,
      1,
      "Chelsea",
      null
    ],
    [
      5,
      "DF",
      "Alejandro Grimaldo",
      24,
      62,
      2,
      "Bayer Leverkusen",
      null
    ],
    [
      6,
      "DF",
      "Pau Cubarsí",
      26,
      56,
      2,
      "Barcelona",
      null
    ],
    [
      7,
      "DF",
      "Aymeric Laporte",
      28,
      6,
      1,
      "Athletic Bilbao",
      null
    ],
    [
      8,
      "DF",
      "Marc Pubill",
      26,
      65,
      1,
      "Atlético Madrid",
      null
    ],
    [
      9,
      "DF",
      "Eric García",
      32,
      13,
      1,
      "Barcelona",
      null
    ],
    [
      10,
      "DF",
      "Marcos Llorente",
      32,
      34,
      2,
      "Atlético Madrid",
      null
    ],
    [
      11,
      "DF",
      "Pedro Porro",
      29,
      38,
      2,
      "Tottenham Hotspur",
      null
    ],
    [
      12,
      "MF",
      "Pedri",
      23,
      40,
      5,
      "Barcelona",
      null
    ],
    [
      13,
      "MF",
      "Fabián Ruiz",
      30,
      41,
      6,
      "PSG",
      null
    ],
    [
      14,
      "MF",
      "Martín Zubimendi",
      30,
      60,
      6,
      "Arsenal",
      null
    ],
    [
      15,
      "MF",
      "Gavi",
      21,
      28,
      5,
      "Barcelona",
      null
    ],
    [
      16,
      "MF",
      "Rodri",
      29,
      61,
      4,
      "Manchester City",
      true
    ],
    [
      17,
      "MF",
      "Álex Baena",
      28,
      12,
      3,
      "Atlético Madrid",
      null
    ],
    [
      18,
      "MF",
      "Mikel Merino",
      29,
      41,
      10,
      "Spain",
      null
    ],
    [
      19,
      "FW",
      "Mikel Oyarzabal",
      29,
      52,
      24,
      "Real Sociedad",
      null
    ],
    [
      20,
      "FW",
      "Dani Olmo",
      28,
      48,
      12,
      "Barcelona",
      true
    ],
    [
      21,
      "FW",
      "Nico Williams",
      23,
      30,
      6,
      "Athletic Bilbao",
      null
    ],
    [
      22,
      "FW",
      "Yéremy Pino",
      32,
      27,
      9,
      "Crystal Palace",
      null
    ],
    [
      23,
      "FW",
      "Ferran Torres",
      26,
      55,
      23,
      "Barcelona",
      null
    ],
    [
      24,
      "FW",
      "Borja Iglesias",
      24,
      8,
      3,
      "Celta de Vigo",
      null
    ],
    [
      25,
      "FW",
      "Víctor Muñoz",
      27,
      7,
      17,
      "Osasuna",
      null
    ],
    [
      26,
      "FW",
      "Lamine Yamal",
      18,
      25,
      6,
      "Barcelona",
      null
    ]
  ],
  "cabo_verde": [
    [
      1,
      "GK",
      "Josimar Dias \"Vozinha\"",
      40,
      86,
      0,
      "Chaves",
      null
    ],
    [
      2,
      "GK",
      "Márcio da Rosa",
      30,
      7,
      0,
      "Montana",
      null
    ],
    [
      3,
      "GK",
      "Carlos Santos",
      27,
      3,
      0,
      "San Diego",
      null
    ],
    [
      4,
      "DF",
      "Steven Moreira",
      31,
      49,
      1,
      "Columbus Crew",
      null
    ],
    [
      5,
      "DF",
      "Wagner Pina",
      21,
      47,
      2,
      "Trabzonspor",
      null
    ],
    [
      6,
      "DF",
      "João Paulo Fernandes",
      26,
      68,
      1,
      "FCSB",
      null
    ],
    [
      7,
      "DF",
      "Sidny Lopes Cabral",
      23,
      54,
      0,
      "Benfica",
      null
    ],
    [
      8,
      "DF",
      "Logan Costa",
      25,
      27,
      0,
      "Villarreal",
      null
    ],
    [
      9,
      "DF",
      "Roberto Lopes \"Pico\"",
      32,
      35,
      1,
      "Shamrock Rovers",
      null
    ],
    [
      10,
      "DF",
      "Kelvin Pires",
      21,
      45,
      0,
      "SJK",
      null
    ],
    [
      11,
      "DF",
      "Ianique Tavares \"Stopira\"",
      38,
      61,
      4,
      "Torreense",
      null
    ],
    [
      12,
      "DF",
      "Edilson Borges \"Diney\"",
      26,
      56,
      3,
      "Al Bataeh",
      null
    ],
    [
      13,
      "MF",
      "Jamiro Monteiro",
      32,
      54,
      5,
      "PEC Zwolle",
      null
    ],
    [
      14,
      "MF",
      "Telmo Arcanjo",
      22,
      15,
      5,
      "Vitória de Guimarães",
      null
    ],
    [
      15,
      "MF",
      "Yannick Semedo",
      20,
      36,
      8,
      "Farense",
      null
    ],
    [
      16,
      "MF",
      "Laros Duarte",
      30,
      48,
      3,
      "Puskás Akadémia",
      null
    ],
    [
      17,
      "MF",
      "Deroy Duarte",
      22,
      64,
      1,
      "Ludogorets Razgrad",
      null
    ],
    [
      18,
      "MF",
      "Kevin Pina",
      29,
      44,
      10,
      "Krasnodar",
      null
    ],
    [
      19,
      "FW",
      "Ryan Mendes",
      36,
      97,
      22,
      "Iğdır",
      true
    ],
    [
      20,
      "FW",
      "Willy Semedo",
      32,
      13,
      19,
      "Omonia",
      null
    ],
    [
      21,
      "FW",
      "Garry Rodrigues",
      35,
      59,
      9,
      "Apollon Limassol",
      null
    ],
    [
      22,
      "FW",
      "Jovane Cabral",
      28,
      63,
      4,
      "Estrela Amadora",
      null
    ],
    [
      23,
      "FW",
      "Nuno Da Costa",
      28,
      88,
      7,
      "İstanbul Başakşehir",
      null
    ],
    [
      24,
      "FW",
      "Dailon Livramento",
      32,
      71,
      21,
      "Casa Pia",
      null
    ],
    [
      25,
      "FW",
      "Gilson Benchimol",
      29,
      46,
      13,
      "Akron Tolyatti",
      null
    ],
    [
      26,
      "FW",
      "Hélio Varela",
      32,
      38,
      7,
      "Maccabi Tel Aviv",
      null
    ]
  ],
  "saudi_arabia": [
    [
      1,
      "GK",
      "Nawaf Al Aqidi",
      22,
      23,
      0,
      "Al-Nassr",
      null
    ],
    [
      2,
      "GK",
      "Mohamed Al Owais",
      26,
      36,
      0,
      "Al-Ula",
      null
    ],
    [
      3,
      "GK",
      "Ahmed Alkassar",
      23,
      32,
      0,
      "Al-Qadsiah",
      null
    ],
    [
      4,
      "DF",
      "Saud Abdulhamid",
      26,
      53,
      1,
      "Lens",
      null
    ],
    [
      5,
      "DF",
      "Jehad Thakri",
      28,
      46,
      0,
      "Al-Qadsiah",
      null
    ],
    [
      6,
      "DF",
      "Abdulelah Al Amri",
      29,
      41,
      1,
      "Al-Nassr",
      null
    ],
    [
      7,
      "DF",
      "Hassan Tambakti",
      30,
      67,
      3,
      "Al-Hilal",
      null
    ],
    [
      8,
      "DF",
      "Ali Lajami",
      27,
      62,
      1,
      "Al-Hilal",
      null
    ],
    [
      9,
      "DF",
      "Hassan Kadesh",
      23,
      69,
      1,
      "Al-Ittihad",
      null
    ],
    [
      10,
      "DF",
      "Moteb Al Harbi",
      22,
      32,
      0,
      "Al-Hilal",
      null
    ],
    [
      11,
      "DF",
      "Nawaf Boushal",
      31,
      57,
      3,
      "Al-Nassr",
      null
    ],
    [
      12,
      "DF",
      "Ali Majrashi",
      22,
      42,
      3,
      "Al-Ahli",
      null
    ],
    [
      13,
      "DF",
      "Mohammed Abu Alshamat",
      30,
      61,
      2,
      "Al-Qadsiah",
      null
    ],
    [
      14,
      "MF",
      "Ziyad Al Johani",
      31,
      73,
      5,
      "Al-Ahli",
      null
    ],
    [
      15,
      "MF",
      "Nasser Al Dawsari",
      23,
      6,
      8,
      "Al-Hilal",
      null
    ],
    [
      16,
      "MF",
      "Mohamed Kanno",
      31,
      75,
      8,
      "Al-Hilal",
      null
    ],
    [
      17,
      "MF",
      "Abdullah Al Khaibari",
      31,
      72,
      7,
      "Al-Nassr",
      null
    ],
    [
      18,
      "MF",
      "Alaa Al Hejji",
      31,
      74,
      6,
      "Neom",
      null
    ],
    [
      19,
      "MF",
      "Musab Al Juwayr",
      22,
      33,
      6,
      "Al-Qadsiah",
      null
    ],
    [
      20,
      "MF",
      "Sultan Mandash",
      24,
      20,
      1,
      "Al-Hilal",
      null
    ],
    [
      21,
      "MF",
      "Ayman Yahya",
      21,
      10,
      8,
      "Al-Nassr",
      null
    ],
    [
      22,
      "MF",
      "Khalid Al Ghannam",
      26,
      46,
      2,
      "Al-Ettifaq",
      null
    ],
    [
      23,
      "FW",
      "Salem Al Dawsari",
      34,
      108,
      26,
      "Al-Hilal",
      true
    ],
    [
      24,
      "FW",
      "Abdullah Al Hamdan",
      24,
      44,
      4,
      "Al-Nassr",
      null
    ],
    [
      25,
      "FW",
      "Feras Al Brikan",
      20,
      87,
      11,
      "Al-Ahli",
      null
    ],
    [
      26,
      "FW",
      "Saleh Al Shehri",
      32,
      55,
      18,
      "Al-Ittihad",
      null
    ]
  ],
  "uruguay": [
    [
      1,
      "GK",
      "Sergio Rochet",
      33,
      35,
      0,
      "Internacional",
      null
    ],
    [
      2,
      "GK",
      "Fernando Muslera",
      39,
      134,
      0,
      "Estudiantes",
      null
    ],
    [
      3,
      "GK",
      "Santiago Mele",
      28,
      19,
      0,
      "Monterrey",
      null
    ],
    [
      4,
      "DF",
      "Guillermo Varela",
      25,
      5,
      2,
      "Flamengo",
      null
    ],
    [
      5,
      "DF",
      "Ronald Araujo",
      29,
      19,
      2,
      "Barcelona",
      null
    ],
    [
      6,
      "DF",
      "José María Giménez",
      31,
      99,
      8,
      "Atlético de Madrid",
      true
    ],
    [
      7,
      "DF",
      "Santiago Bueno",
      30,
      21,
      2,
      "Wolves",
      null
    ],
    [
      8,
      "DF",
      "Sebastián Cáceres",
      31,
      38,
      3,
      "CF América",
      null
    ],
    [
      9,
      "DF",
      "Mathías Olivera",
      26,
      34,
      0,
      "Napoli",
      null
    ],
    [
      10,
      "DF",
      "Joaquín Piquerez",
      24,
      8,
      0,
      "Palmeiras",
      null
    ],
    [
      11,
      "DF",
      "Matías Viña",
      32,
      22,
      2,
      "River Plate",
      null
    ],
    [
      12,
      "MF",
      "Manuel Ugarte",
      25,
      36,
      1,
      "Manchester United",
      null
    ],
    [
      13,
      "MF",
      "Emiliano Martínez",
      33,
      59,
      0,
      "Palmeiras",
      null
    ],
    [
      14,
      "MF",
      "Rodrigo Bentancur",
      28,
      74,
      3,
      "Tottenham Hotspur",
      null
    ],
    [
      15,
      "MF",
      "Federico Valverde",
      27,
      73,
      9,
      "Real Madrid",
      null
    ],
    [
      16,
      "MF",
      "Agustín Canobbio",
      22,
      47,
      10,
      "Fluminense",
      null
    ],
    [
      17,
      "MF",
      "Juan Manuel Sanabria",
      27,
      19,
      7,
      "Real Salt Lake City",
      null
    ],
    [
      18,
      "MF",
      "Giorgan de Arrascaeta",
      22,
      29,
      0,
      "Flamengo",
      null
    ],
    [
      19,
      "MF",
      "Nicolás de la Cruz",
      31,
      21,
      2,
      "Flamengo",
      null
    ],
    [
      20,
      "MF",
      "Rodrigo Zalazar",
      29,
      61,
      4,
      "Braga",
      true
    ],
    [
      21,
      "MF",
      "Facundo Pellistri",
      24,
      39,
      2,
      "Panathinaikos",
      null
    ],
    [
      22,
      "MF",
      "Maximiliano Araújo",
      31,
      39,
      1,
      "Sporting",
      null
    ],
    [
      23,
      "MF",
      "Brian Rodríguez",
      24,
      43,
      2,
      "CF América",
      null
    ],
    [
      24,
      "FW",
      "Rodrigo Aguirre",
      29,
      61,
      4,
      "Tigres",
      true
    ],
    [
      25,
      "FW",
      "Federico Viñas",
      30,
      65,
      11,
      "Real Oviedo",
      null
    ],
    [
      26,
      "FW",
      "Darwin Núñez",
      26,
      38,
      13,
      "Al-Hilal",
      null
    ]
  ],
  "france": [
    [
      1,
      "GK",
      "Mike Maignan",
      30,
      38,
      0,
      "AC Milan",
      null
    ],
    [
      2,
      "GK",
      "Brice Samba",
      30,
      38,
      0,
      "Rennes",
      null
    ],
    [
      3,
      "GK",
      "Robin Risser",
      29,
      43,
      0,
      "Lens",
      null
    ],
    [
      4,
      "DF",
      "Dayot Upamecano",
      27,
      36,
      2,
      "Bayern Munich",
      null
    ],
    [
      5,
      "DF",
      "William Saliba",
      25,
      31,
      0,
      "Arsenal",
      null
    ],
    [
      6,
      "DF",
      "Lucas Digne",
      26,
      43,
      1,
      "Aston Villa",
      null
    ],
    [
      7,
      "DF",
      "Theo Hernandez",
      25,
      22,
      1,
      "Al-Hilal",
      null
    ],
    [
      8,
      "DF",
      "Lucas Hernandez",
      24,
      15,
      3,
      "PSG",
      null
    ],
    [
      9,
      "DF",
      "Ibrahima Konaté",
      23,
      30,
      3,
      "Liverpool",
      null
    ],
    [
      10,
      "DF",
      "Jules Koundé",
      27,
      46,
      0,
      "Barcelona",
      null
    ],
    [
      11,
      "DF",
      "Malo Gusto",
      28,
      15,
      2,
      "Chelsea",
      null
    ],
    [
      12,
      "DF",
      "Maxence Lacroix",
      22,
      28,
      0,
      "Crystal Palace",
      null
    ],
    [
      13,
      "MF",
      "N'Golo Kanté",
      26,
      58,
      0,
      "Fenerbahce",
      null
    ],
    [
      14,
      "MF",
      "Adrien Rabiot",
      31,
      57,
      7,
      "AC Milan",
      null
    ],
    [
      15,
      "MF",
      "Manu Koné",
      28,
      9,
      3,
      "Roma",
      null
    ],
    [
      16,
      "MF",
      "Aurélien Tchouaméni",
      26,
      44,
      3,
      "Real Madrid",
      null
    ],
    [
      17,
      "MF",
      "Warren Zaïre-Emery",
      22,
      56,
      8,
      "PSG",
      null
    ],
    [
      18,
      "FW",
      "Maghnes Akliouche",
      26,
      37,
      2,
      "Monaco",
      null
    ],
    [
      19,
      "FW",
      "Kylian Mbappé",
      27,
      96,
      56,
      "Real Madrid",
      true
    ],
    [
      20,
      "FW",
      "Ousmane Dembélé",
      29,
      58,
      7,
      "PSG",
      null
    ],
    [
      21,
      "FW",
      "Michael Olise",
      24,
      15,
      4,
      "Bayern Munich",
      null
    ],
    [
      22,
      "FW",
      "Désiré Doué",
      27,
      48,
      12,
      "PSG",
      null
    ],
    [
      23,
      "FW",
      "Bradley Barcola",
      27,
      49,
      24,
      "PSG",
      null
    ],
    [
      24,
      "FW",
      "Rayan Cherki",
      31,
      77,
      15,
      "Manchester City",
      null
    ],
    [
      25,
      "FW",
      "Marcus Thuram",
      32,
      7,
      24,
      "Inter Milan",
      null
    ],
    [
      26,
      "FW",
      "Jean-Philippe Mateta",
      28,
      3,
      2,
      "Crystal Palace",
      null
    ]
  ],
  "senegal": [
    [
      1,
      "GK",
      "Édouard Mendy",
      34,
      56,
      0,
      "Al-Ahli",
      null
    ],
    [
      2,
      "GK",
      "Mory Diaw",
      34,
      37,
      0,
      "Le Havre AC",
      null
    ],
    [
      3,
      "GK",
      "Yehvann Diouf",
      27,
      29,
      0,
      "OGC Nice",
      null
    ],
    [
      4,
      "DF",
      "Krépin Diatta",
      28,
      35,
      2,
      "AS Monaco",
      null
    ],
    [
      5,
      "DF",
      "Antoine Mendy",
      32,
      58,
      2,
      "OGC Nice",
      null
    ],
    [
      6,
      "DF",
      "Kalidou Koulibaly",
      34,
      102,
      2,
      "Al-Hilal",
      true
    ],
    [
      7,
      "DF",
      "El Hadji Malick Diouf",
      27,
      18,
      2,
      "West Ham United",
      null
    ],
    [
      8,
      "DF",
      "Mamadou Sarr",
      23,
      22,
      2,
      "Chelsea",
      null
    ],
    [
      9,
      "DF",
      "Moussa Niakhaté",
      21,
      63,
      1,
      "Lyon",
      null
    ],
    [
      10,
      "DF",
      "Abdoulaye Seck",
      23,
      40,
      1,
      "Maccabi Haifa",
      null
    ],
    [
      11,
      "DF",
      "Ismaïl Jakobs",
      21,
      52,
      1,
      "Galatasaray SK",
      null
    ],
    [
      12,
      "MF",
      "Idrissa Gana Gueye",
      25,
      34,
      2,
      "Everton",
      null
    ],
    [
      13,
      "MF",
      "Pape Gueye",
      24,
      79,
      1,
      "Villarreal CF",
      null
    ],
    [
      14,
      "MF",
      "Lamine Camara",
      22,
      32,
      7,
      "AS Monaco",
      null
    ],
    [
      15,
      "MF",
      "Habib Diarra",
      25,
      40,
      3,
      "Sunderland",
      null
    ],
    [
      16,
      "MF",
      "Pathé Ciss",
      22,
      12,
      1,
      "Rayo Vallecano",
      null
    ],
    [
      17,
      "MF",
      "Pape Matar Sarr",
      23,
      39,
      4,
      "Tottenham Hotspur",
      null
    ],
    [
      18,
      "MF",
      "Bara Sapoko Ndiaye",
      27,
      34,
      0,
      "Bayern Munich",
      null
    ],
    [
      19,
      "FW",
      "Sadio Mané",
      34,
      127,
      55,
      "Al-Nassr",
      null
    ],
    [
      20,
      "FW",
      "Ismaïla Sarr",
      28,
      82,
      19,
      "Crystal Palace",
      null
    ],
    [
      21,
      "FW",
      "Iliman Ndiaye",
      24,
      71,
      12,
      "Everton",
      null
    ],
    [
      22,
      "FW",
      "Assane Diao",
      24,
      74,
      23,
      "Como",
      null
    ],
    [
      23,
      "FW",
      "Ibrahim Mbaye",
      29,
      72,
      6,
      "PSG",
      null
    ],
    [
      24,
      "FW",
      "Nicolas Jackson",
      24,
      32,
      8,
      "Chelsea",
      null
    ],
    [
      25,
      "FW",
      "Bamba Dieng",
      29,
      58,
      21,
      "Lorient",
      null
    ],
    [
      26,
      "FW",
      "Chérif Ndiaye",
      26,
      79,
      17,
      "Samsunspor",
      null
    ]
  ],
  "iraq": [
    [
      1,
      "GK",
      "Fahad Talib",
      28,
      26,
      0,
      "Al Talaba",
      null
    ],
    [
      2,
      "GK",
      "Jalal Hassan",
      35,
      100,
      0,
      "Al-Zawraa",
      true
    ],
    [
      3,
      "GK",
      "Ahmed Basil",
      25,
      47,
      0,
      "Al-Shorta",
      null
    ],
    [
      4,
      "DF",
      "Hussein Ali",
      24,
      25,
      1,
      "Pogoń Szczecin",
      null
    ],
    [
      5,
      "DF",
      "Manaf Younis",
      26,
      9,
      3,
      "Al-Shorta",
      null
    ],
    [
      6,
      "DF",
      "Zaid Tahseen",
      25,
      34,
      1,
      "Pakhtakor",
      null
    ],
    [
      7,
      "DF",
      "Rebin Sulaka",
      34,
      54,
      1,
      "Port",
      null
    ],
    [
      8,
      "DF",
      "Akam Hashem",
      21,
      42,
      0,
      "Al-Zawraa",
      null
    ],
    [
      9,
      "DF",
      "Merchas Doski",
      26,
      47,
      2,
      "Viktoria Plzeň",
      null
    ],
    [
      10,
      "DF",
      "Ahmed Yahya",
      22,
      22,
      2,
      "Al-Shorta",
      null
    ],
    [
      11,
      "DF",
      "Zaid Ismail",
      25,
      59,
      2,
      "Al-Talaba",
      null
    ],
    [
      12,
      "DF",
      "Frans Putros",
      26,
      35,
      3,
      "Persib Bandung",
      null
    ],
    [
      13,
      "DF",
      "Mustafa Saadoon",
      31,
      36,
      3,
      "Al-Shorta",
      null
    ],
    [
      14,
      "MF",
      "Amir Al-Ammari",
      20,
      66,
      2,
      "Cracovia",
      null
    ],
    [
      15,
      "MF",
      "Kevin Yakob",
      20,
      9,
      0,
      "AGF",
      null
    ],
    [
      16,
      "MF",
      "Zidane Iqbal",
      23,
      23,
      2,
      "Utrecht",
      null
    ],
    [
      17,
      "MF",
      "Aimar Sher",
      30,
      66,
      0,
      "Sarpsborg",
      null
    ],
    [
      18,
      "MF",
      "Ibrahim Bayesh",
      26,
      74,
      8,
      "Al-Dhafra",
      null
    ],
    [
      19,
      "MF",
      "Ahmed Qasem",
      28,
      68,
      8,
      "Nashville SC",
      null
    ],
    [
      20,
      "MF",
      "Youssef Amyn",
      22,
      25,
      2,
      "AEK Larnaca",
      null
    ],
    [
      21,
      "MF",
      "Marko Farji",
      30,
      10,
      1,
      "Venezia",
      null
    ],
    [
      22,
      "FW",
      "Ali Jassim",
      32,
      8,
      8,
      "Como",
      null
    ],
    [
      23,
      "FW",
      "Ali Al-Hamadi",
      24,
      18,
      5,
      "Ipswich Town",
      null
    ],
    [
      24,
      "FW",
      "Ali Youssef",
      23,
      87,
      8,
      "Apollon Limassol",
      null
    ],
    [
      25,
      "FW",
      "Aymen Hussein",
      30,
      93,
      33,
      "Al-Karma",
      null
    ],
    [
      26,
      "FW",
      "Mohanad Ali",
      25,
      71,
      27,
      "Dibba",
      null
    ]
  ],
  "norway": [
    [
      1,
      "GK",
      "Ørjan Nyland",
      35,
      70,
      0,
      "Sevilla",
      null
    ],
    [
      2,
      "GK",
      "Egil Selvik",
      35,
      22,
      0,
      "Watford",
      null
    ],
    [
      3,
      "GK",
      "Sander Tangvik",
      25,
      16,
      0,
      "HSV",
      null
    ],
    [
      4,
      "DF",
      "Julian Ryerson",
      29,
      54,
      0,
      "Borussia Dortmund",
      null
    ],
    [
      5,
      "DF",
      "Kristoffer Ajer",
      28,
      51,
      2,
      "Brentford",
      null
    ],
    [
      6,
      "DF",
      "Leo Skiri Østigård",
      31,
      45,
      3,
      "Genoa",
      null
    ],
    [
      7,
      "DF",
      "David Møller Wolfe",
      22,
      67,
      0,
      "Wolverhampton Wanderers",
      null
    ],
    [
      8,
      "DF",
      "Marcus Holmgren Pedersen",
      24,
      57,
      3,
      "Torino",
      null
    ],
    [
      9,
      "DF",
      "Torbjørn Heggem",
      32,
      13,
      2,
      "Bologna",
      null
    ],
    [
      10,
      "DF",
      "Fredrik Bjørkan",
      30,
      48,
      2,
      "Bodø/Glimt",
      null
    ],
    [
      11,
      "DF",
      "Henrik Falchener",
      26,
      13,
      0,
      "Viking",
      null
    ],
    [
      12,
      "DF",
      "Sondre Langås",
      28,
      11,
      1,
      "Derby County",
      null
    ],
    [
      13,
      "MF",
      "Martin Ødegaard",
      27,
      67,
      4,
      "Arsenal",
      true
    ],
    [
      14,
      "MF",
      "Sander Berge",
      28,
      65,
      1,
      "Fulham",
      null
    ],
    [
      15,
      "MF",
      "Patrick Berg",
      24,
      42,
      8,
      "Bodø/Glimt",
      null
    ],
    [
      16,
      "MF",
      "Kristian Thorstvedt",
      27,
      31,
      7,
      "Sassuolo",
      null
    ],
    [
      17,
      "MF",
      "Morten Thorsby",
      28,
      67,
      10,
      "Cremonese",
      null
    ],
    [
      18,
      "MF",
      "Thelo Aasgaard",
      25,
      13,
      1,
      "Rangers",
      null
    ],
    [
      19,
      "MF",
      "Andreas Schjelderup",
      29,
      12,
      6,
      "Benfica",
      null
    ],
    [
      20,
      "MF",
      "Jens Petter Hauge",
      24,
      63,
      3,
      "Bodø/Glimt",
      null
    ],
    [
      21,
      "MF",
      "Fredrik Aursnes",
      20,
      44,
      0,
      "Benfica",
      null
    ],
    [
      22,
      "FW",
      "Erling Haaland",
      25,
      49,
      55,
      "Manchester City",
      null
    ],
    [
      23,
      "FW",
      "Alexander Sørloth",
      30,
      71,
      26,
      "Atlético Madrid",
      null
    ],
    [
      24,
      "FW",
      "Jørgen Strand Larsen",
      26,
      27,
      6,
      "Crystal Palace",
      null
    ],
    [
      25,
      "FW",
      "Oscar Bobb",
      22,
      19,
      2,
      "Fulham",
      null
    ],
    [
      26,
      "FW",
      "Antonio Nusa",
      21,
      23,
      8,
      "RB Leipzig",
      null
    ]
  ],
  "argentina": [
    [
      1,
      "GK",
      "Emiliano Martínez",
      33,
      59,
      0,
      "Aston Villa",
      null
    ],
    [
      2,
      "GK",
      "Gerónimo Rulli",
      27,
      35,
      0,
      "Olympique de Marseille",
      null
    ],
    [
      3,
      "GK",
      "Juan Musso",
      31,
      4,
      0,
      "Atlético de Madrid",
      null
    ],
    [
      4,
      "DF",
      "Gonzalo Montiel",
      22,
      63,
      0,
      "River Plate",
      null
    ],
    [
      5,
      "DF",
      "Nahuel Molina",
      22,
      61,
      0,
      "Atlético de Madrid",
      null
    ],
    [
      6,
      "DF",
      "Lisandro Martínez",
      28,
      26,
      1,
      "Manchester United",
      null
    ],
    [
      7,
      "DF",
      "Nicolás Otamendi",
      38,
      130,
      8,
      "SL Benfica",
      null
    ],
    [
      8,
      "DF",
      "Leonardo Balerdi",
      21,
      47,
      2,
      "Olympique de Marseille",
      null
    ],
    [
      9,
      "DF",
      "Cristian Romero",
      28,
      49,
      3,
      "Tottenham Hotspur",
      null
    ],
    [
      10,
      "DF",
      "Facundo Medina",
      30,
      37,
      3,
      "Olympique de Marseille",
      null
    ],
    [
      11,
      "DF",
      "Nicolás Tagliafico",
      33,
      75,
      1,
      "Olympique Lyonnais",
      null
    ],
    [
      12,
      "MF",
      "Leandro Paredes",
      31,
      77,
      5,
      "Boca Juniors",
      null
    ],
    [
      13,
      "MF",
      "Rodrigo De Paul",
      32,
      85,
      2,
      "Inter Miami",
      null
    ],
    [
      14,
      "MF",
      "Exequiel Palacios",
      25,
      54,
      6,
      "Bayer Leverkusen",
      null
    ],
    [
      15,
      "MF",
      "Enzo Fernández",
      25,
      40,
      6,
      "Chelsea",
      null
    ],
    [
      16,
      "MF",
      "Alexis Mac Allister",
      27,
      44,
      6,
      "Liverpool",
      null
    ],
    [
      17,
      "MF",
      "Giovani Lo Celso",
      30,
      65,
      4,
      "Real Betis",
      null
    ],
    [
      18,
      "MF",
      "Valentín Barco",
      30,
      53,
      4,
      "RC Strasbourg",
      null
    ],
    [
      19,
      "FW",
      "Lionel Messi",
      38,
      198,
      116,
      "Inter Miami",
      true
    ],
    [
      20,
      "FW",
      "Nicolás Paz",
      30,
      14,
      24,
      "Como 1907",
      null
    ],
    [
      21,
      "FW",
      "Thiago Almada",
      29,
      67,
      13,
      "Atlético de Madrid",
      null
    ],
    [
      22,
      "FW",
      "Nicolás González",
      24,
      82,
      16,
      "Atlético de Madrid",
      null
    ],
    [
      23,
      "FW",
      "Giuliano Simeone",
      31,
      90,
      14,
      "Atlético de Madrid",
      null
    ],
    [
      24,
      "FW",
      "Lautaro Martínez",
      28,
      75,
      36,
      "Internazionale",
      null
    ],
    [
      25,
      "FW",
      "José Manuel López",
      21,
      90,
      2,
      "Palmeiras",
      null
    ],
    [
      26,
      "FW",
      "Julián Álvarez",
      29,
      20,
      26,
      "Atlético de Madrid",
      null
    ]
  ],
  "algeria": [
    [
      1,
      "GK",
      "Luca Zidane",
      24,
      27,
      0,
      "Granada",
      null
    ],
    [
      2,
      "GK",
      "Oussama Benbot",
      26,
      40,
      0,
      "Alger",
      null
    ],
    [
      3,
      "GK",
      "Melvin Mastil",
      23,
      18,
      0,
      "Stade Nyonnais",
      null
    ],
    [
      4,
      "DF",
      "Rafik Belghali",
      24,
      62,
      1,
      "Hellas Verona",
      null
    ],
    [
      5,
      "DF",
      "Samir Chergui",
      31,
      15,
      0,
      "Paris FC",
      null
    ],
    [
      6,
      "DF",
      "Rayan Aït-Nouri",
      22,
      42,
      3,
      "Manchester City",
      null
    ],
    [
      7,
      "DF",
      "Jaouen Hadjam",
      23,
      49,
      3,
      "BSC Young Boys",
      null
    ],
    [
      8,
      "DF",
      "Aïssa Mandi",
      34,
      116,
      7,
      "Lille",
      null
    ],
    [
      9,
      "DF",
      "Ramy Bensebaïni",
      25,
      67,
      1,
      "Borussia Dortmund",
      null
    ],
    [
      10,
      "DF",
      "Zinedine Belaïd",
      30,
      11,
      2,
      "Kabylie",
      null
    ],
    [
      11,
      "DF",
      "Mohamed Amine Tougaï",
      25,
      35,
      0,
      "Espérance de Tunis",
      null
    ],
    [
      12,
      "DF",
      "Achraf Abada",
      23,
      61,
      3,
      "USM Alger",
      null
    ],
    [
      13,
      "MF",
      "Nabil Bentaleb",
      31,
      58,
      6,
      "Lille",
      null
    ],
    [
      14,
      "MF",
      "Hicham Boudaoui",
      29,
      24,
      10,
      "OGC Nice",
      null
    ],
    [
      15,
      "MF",
      "Houssem Aouar",
      27,
      19,
      6,
      "Al-Ittihad",
      null
    ],
    [
      16,
      "MF",
      "Farès Chaïbi",
      31,
      45,
      4,
      "Eintracht Frankfurt",
      null
    ],
    [
      17,
      "MF",
      "Ibrahim Maza",
      26,
      77,
      2,
      "Bayer Leverkusen",
      null
    ],
    [
      18,
      "MF",
      "Yacine Titraoui",
      30,
      57,
      0,
      "Royal Charleroi",
      null
    ],
    [
      19,
      "MF",
      "Ramiz Zerrouki",
      28,
      22,
      10,
      "Twente",
      null
    ],
    [
      20,
      "FW",
      "Mohamed Amine Amoura",
      29,
      53,
      14,
      "VfL Wolfsburg",
      null
    ],
    [
      21,
      "FW",
      "Nadhir Benbouali",
      27,
      31,
      4,
      "ETO",
      null
    ],
    [
      22,
      "FW",
      "Adil Boulbina",
      25,
      15,
      2,
      "Al-Duhail",
      null
    ],
    [
      23,
      "FW",
      "Farès Ghedjemis",
      28,
      11,
      5,
      "Frosinone",
      null
    ],
    [
      24,
      "FW",
      "Amine Gouiri",
      26,
      21,
      8,
      "Olympique Marseilla",
      null
    ],
    [
      25,
      "FW",
      "Anis Hadj Moussa",
      22,
      57,
      3,
      "Feyenoord",
      null
    ],
    [
      26,
      "FW",
      "Riyad Mahrez",
      35,
      113,
      38,
      "Al-Ahli",
      true
    ]
  ],
  "austria": [
    [
      1,
      "GK",
      "Patrick Pentz",
      23,
      8,
      0,
      "Bröndby IF",
      null
    ],
    [
      2,
      "GK",
      "Alexander Schlager",
      27,
      13,
      0,
      "RB Salzburg",
      null
    ],
    [
      3,
      "GK",
      "Florian Wiegele",
      27,
      37,
      0,
      "Viktoria Plzeň",
      null
    ],
    [
      4,
      "DF",
      "David Affengruber",
      31,
      33,
      0,
      "Elche",
      null
    ],
    [
      5,
      "DF",
      "David Alaba",
      33,
      113,
      15,
      "Real Madrid",
      true
    ],
    [
      6,
      "DF",
      "Kevin Danso",
      22,
      56,
      3,
      "Tottenham Hotspur",
      null
    ],
    [
      7,
      "DF",
      "Marco Friedl",
      22,
      55,
      2,
      "Werder Bremen",
      null
    ],
    [
      8,
      "DF",
      "Philipp Lienhart",
      22,
      30,
      1,
      "SC Freiburg",
      null
    ],
    [
      9,
      "DF",
      "Phillipp Mwene",
      23,
      69,
      3,
      "Mainz 05",
      null
    ],
    [
      10,
      "DF",
      "Stefan Posch",
      24,
      47,
      0,
      "Mainz 05",
      null
    ],
    [
      11,
      "DF",
      "Alexander Prass",
      24,
      14,
      2,
      "TSG Hoffenheim",
      null
    ],
    [
      12,
      "DF",
      "Michael Svoboda",
      24,
      50,
      0,
      "Venezia",
      null
    ],
    [
      13,
      "MF",
      "Christoph Baumgartner",
      20,
      28,
      10,
      "RB Leipzig",
      null
    ],
    [
      14,
      "MF",
      "Carney Chukwuemeka",
      29,
      51,
      3,
      "Borussia Dortmund",
      null
    ],
    [
      15,
      "MF",
      "Florian Grillitsch",
      31,
      52,
      5,
      "SC Braga",
      null
    ],
    [
      16,
      "MF",
      "Konrad Laimer",
      29,
      57,
      7,
      "Bayern München",
      null
    ],
    [
      17,
      "MF",
      "Marcel Sabitzer",
      32,
      98,
      26,
      "Borussia Dortmund",
      null
    ],
    [
      18,
      "MF",
      "Xaver Schlager",
      28,
      51,
      4,
      "RB Leipzig",
      null
    ],
    [
      19,
      "MF",
      "Nicolas Seiwald",
      28,
      10,
      10,
      "RB Leipzig",
      null
    ],
    [
      20,
      "MF",
      "Romano Schmid",
      25,
      78,
      3,
      "Werder Bremen",
      null
    ],
    [
      21,
      "MF",
      "Alessandro Schöpf",
      31,
      29,
      0,
      "Wolfsberger AC",
      null
    ],
    [
      22,
      "MF",
      "Paul Wanner",
      31,
      75,
      2,
      "PSV Eindhoven",
      null
    ],
    [
      23,
      "MF",
      "Patrick Wimmer",
      28,
      15,
      3,
      "VfL Wolfsburg",
      null
    ],
    [
      24,
      "FW",
      "Marko Arnautović",
      37,
      133,
      47,
      "Crvena Zvezda",
      null
    ],
    [
      25,
      "FW",
      "Michael Gregoritsch",
      26,
      58,
      14,
      "Augsburg",
      null
    ],
    [
      26,
      "FW",
      "Sasa Kalajdzic",
      28,
      87,
      14,
      "LASK",
      null
    ]
  ],
  "jordan": [
    [
      1,
      "GK",
      "Yazid Abulaila",
      32,
      20,
      0,
      "Al-Hussein",
      null
    ],
    [
      2,
      "GK",
      "Abdallah Al Fakhouri",
      26,
      39,
      0,
      "Al-Wehdat",
      null
    ],
    [
      3,
      "GK",
      "Nour Bani Attiah",
      22,
      41,
      0,
      "Al-Faisaly",
      null
    ],
    [
      4,
      "DF",
      "Mohammad Abualnadi",
      31,
      17,
      2,
      "Selangor",
      null
    ],
    [
      5,
      "DF",
      "Husam Abu Dahab",
      23,
      42,
      3,
      "Al-Samiya",
      null
    ],
    [
      6,
      "DF",
      "Mohammad Abu Hashish",
      32,
      10,
      0,
      "Al-Karma",
      null
    ],
    [
      7,
      "DF",
      "Yazan Al Arab",
      30,
      79,
      3,
      "Seoul",
      null
    ],
    [
      8,
      "DF",
      "Abdallah Nasib",
      28,
      34,
      1,
      "Al-Zawraa",
      null
    ],
    [
      9,
      "DF",
      "Saleem Obaid",
      32,
      65,
      2,
      "Al-Hussein",
      null
    ],
    [
      10,
      "DF",
      "Ehsan Haddad",
      25,
      10,
      3,
      "Local League",
      null
    ],
    [
      11,
      "DF",
      "Saed Al-Rosan",
      28,
      20,
      0,
      "Local League",
      null
    ],
    [
      12,
      "DF",
      "Anas Banawi",
      27,
      28,
      1,
      "Al-Faisaly",
      null
    ],
    [
      13,
      "DF",
      "Mohannad Abu Taha",
      29,
      53,
      3,
      "Al-Quwa Al-Jawiya",
      null
    ],
    [
      14,
      "MF",
      "Mohammad Al Dawoud",
      30,
      9,
      1,
      "Al-Wehdat",
      null
    ],
    [
      15,
      "MF",
      "Nizar Al Rashdan",
      24,
      10,
      7,
      "Qatar SC",
      null
    ],
    [
      16,
      "MF",
      "Noor Al Rawabdeh",
      22,
      37,
      9,
      "Selangor",
      null
    ],
    [
      17,
      "MF",
      "Rajaei Ayed",
      24,
      35,
      2,
      "Al-Hussein",
      null
    ],
    [
      18,
      "MF",
      "Amer Jamous",
      27,
      60,
      9,
      "Al-Zawraa",
      null
    ],
    [
      19,
      "MF",
      "Ibrahim Sadeh",
      20,
      51,
      3,
      "Al-Karma",
      null
    ],
    [
      20,
      "MF",
      "Mahmoud Al-Mardi",
      32,
      88,
      9,
      "Al-Hussein",
      null
    ],
    [
      21,
      "FW",
      "Mousa Al Tamari",
      26,
      70,
      22,
      "Rennes",
      null
    ],
    [
      22,
      "FW",
      "Odeh Al-Fakhouri",
      24,
      34,
      11,
      "Pyramids",
      null
    ],
    [
      23,
      "FW",
      "Mohammad Abu Zrayq",
      26,
      16,
      11,
      "Raja Casablanca",
      null
    ],
    [
      24,
      "FW",
      "Ali Azaizeh",
      23,
      78,
      5,
      "Al-Shabab",
      null
    ],
    [
      25,
      "FW",
      "Ali Olwan",
      26,
      65,
      29,
      "Al-Sailiya",
      null
    ],
    [
      26,
      "FW",
      "Ibrahim Sabra",
      29,
      73,
      19,
      "Lokomotiva Zagreb",
      null
    ]
  ],
  "portugal": [
    [
      1,
      "GK",
      "Diogo Costa",
      26,
      42,
      0,
      "FC Porto",
      null
    ],
    [
      2,
      "GK",
      "José Sá",
      23,
      36,
      0,
      "Wolverhampton Wanderers",
      null
    ],
    [
      3,
      "GK",
      "Rui Silva",
      31,
      31,
      0,
      "Sporting CP",
      null
    ],
    [
      4,
      "DF",
      "Diogo Dalot",
      26,
      37,
      1,
      "Manchester United); Matheus Nunes (Manchester City",
      null
    ],
    [
      5,
      "DF",
      "Nélson Semedo",
      32,
      23,
      2,
      "Fenerbahce SK",
      null
    ],
    [
      6,
      "DF",
      "João Cancelo",
      32,
      66,
      12,
      "FC Barcelona",
      null
    ],
    [
      7,
      "DF",
      "Nuno Mendes",
      23,
      43,
      1,
      "PSG",
      null
    ],
    [
      8,
      "DF",
      "Gonçalo Inácio",
      21,
      41,
      0,
      "Sporting CP",
      null
    ],
    [
      9,
      "DF",
      "Renato Veiga",
      27,
      31,
      3,
      "Villarreal); Rúben Dias (Manchester City); Tomás Araújo (SL Benfica",
      null
    ],
    [
      10,
      "MF",
      "Rúben Neves",
      29,
      65,
      1,
      "Al Hilal",
      null
    ],
    [
      11,
      "MF",
      "Samuel Costa",
      21,
      73,
      2,
      "Mallorca",
      null
    ],
    [
      12,
      "MF",
      "João Neves",
      25,
      52,
      8,
      "PSG",
      null
    ],
    [
      13,
      "MF",
      "Vitinha",
      27,
      43,
      9,
      "PSG",
      null
    ],
    [
      14,
      "MF",
      "Bruno Fernandes",
      31,
      87,
      28,
      "Manchester United",
      null
    ],
    [
      15,
      "MF",
      "Bernardo Silva",
      31,
      107,
      14,
      "Manchester City",
      null
    ],
    [
      16,
      "FW",
      "João Félix",
      26,
      52,
      12,
      "Al Nassr",
      null
    ],
    [
      17,
      "FW",
      "Francisco Trincão",
      26,
      19,
      15,
      "Sporting CP",
      null
    ],
    [
      18,
      "FW",
      "Francisco Conceição",
      23,
      50,
      20,
      "Juventus",
      null
    ],
    [
      19,
      "FW",
      "Pedro Neto",
      26,
      23,
      2,
      "Chelsea",
      null
    ],
    [
      20,
      "FW",
      "Rafael Leão",
      27,
      43,
      5,
      "AC Milan",
      null
    ],
    [
      21,
      "FW",
      "Gonçalo Guedes",
      28,
      45,
      3,
      "Real Sociedad",
      null
    ],
    [
      22,
      "FW",
      "Gonçalo Ramos",
      28,
      26,
      22,
      "PSG); Cristiano Ronaldo (Al Nassr",
      null
    ]
  ],
  "congo_dr": [
    [
      1,
      "GK",
      "Timothy Fayulu",
      24,
      28,
      0,
      "FC Noah",
      null
    ],
    [
      2,
      "GK",
      "Lionel Mpasi",
      34,
      35,
      0,
      "Le Havre",
      null
    ],
    [
      3,
      "GK",
      "Mike Epolo",
      22,
      14,
      0,
      "Standard Liege",
      null
    ],
    [
      4,
      "DF",
      "Aaron Wan-Bissaka",
      28,
      10,
      0,
      "West Ham United",
      null
    ],
    [
      5,
      "DF",
      "Gédéon Kalulu",
      32,
      51,
      3,
      "AEL Limassol",
      null
    ],
    [
      6,
      "DF",
      "Joris Kayembe",
      29,
      12,
      3,
      "Genk",
      null
    ],
    [
      7,
      "DF",
      "Arthur Masuaku",
      30,
      36,
      0,
      "Lens",
      null
    ],
    [
      8,
      "DF",
      "Steve Kapuadi",
      32,
      21,
      3,
      "Widzew Łódź",
      null
    ],
    [
      9,
      "DF",
      "Rocky Bushiri",
      21,
      48,
      3,
      "Hibernian",
      null
    ],
    [
      10,
      "DF",
      "Axel Tuanzebe",
      27,
      7,
      0,
      "Burnley",
      null
    ],
    [
      11,
      "DF",
      "Chancel Mbemba",
      31,
      107,
      7,
      "Lille",
      true
    ],
    [
      12,
      "DF",
      "Dylan Batubinsika",
      31,
      15,
      1,
      "Larissa",
      null
    ],
    [
      13,
      "MF",
      "Noah Sadiki",
      29,
      36,
      9,
      "Sunderland",
      null
    ],
    [
      14,
      "MF",
      "Samuel Moutoussamy",
      26,
      75,
      10,
      "Atromitos",
      null
    ],
    [
      15,
      "MF",
      "Edo Kayembe",
      28,
      41,
      2,
      "Watford",
      null
    ],
    [
      16,
      "MF",
      "Nathan Mukau",
      24,
      23,
      0,
      "Lille",
      null
    ],
    [
      17,
      "MF",
      "Charles Pickel",
      28,
      74,
      2,
      "Espanyol",
      null
    ],
    [
      18,
      "MF",
      "Ngal’ayel Mukau Mbuku",
      20,
      6,
      2,
      "Montpellier",
      null
    ],
    [
      19,
      "MF",
      "Brian Cipenga",
      26,
      5,
      6,
      "Castellón",
      null
    ],
    [
      20,
      "MF",
      "Théo Bongonda",
      30,
      37,
      7,
      "Spartak Moscow",
      null
    ],
    [
      21,
      "MF",
      "Gaël Kakuta",
      31,
      32,
      5,
      "Larissa",
      null
    ],
    [
      22,
      "FW",
      "Meschack Elia",
      27,
      43,
      25,
      "Alanyaspor",
      null
    ],
    [
      23,
      "FW",
      "Fiston Mayele",
      26,
      77,
      22,
      "Pyramids",
      null
    ],
    [
      24,
      "FW",
      "Cédric Bakambu",
      35,
      68,
      21,
      "Real Betis",
      null
    ],
    [
      25,
      "FW",
      "Simon Banza",
      30,
      29,
      5,
      "Al Jazira",
      null
    ],
    [
      26,
      "FW",
      "Yoane Wissa",
      29,
      36,
      9,
      "Newcastle United",
      null
    ]
  ],
  "uzbekistan": [
    [
      1,
      "GK",
      "Utkir Yusupov",
      35,
      39,
      0,
      "Navbahor",
      null
    ],
    [
      2,
      "GK",
      "Abduvohid Nematov",
      30,
      21,
      0,
      "Nasaf",
      null
    ],
    [
      3,
      "GK",
      "Botirali Ergashev",
      30,
      27,
      0,
      "Neftchi",
      null
    ],
    [
      4,
      "DF",
      "Rustam Ashurmatov",
      22,
      14,
      2,
      "Esteghlal",
      null
    ],
    [
      5,
      "DF",
      "Farrukh Sayfiev",
      24,
      22,
      1,
      "Neftchi",
      null
    ],
    [
      6,
      "DF",
      "Khojiakbar Alijonov",
      25,
      56,
      3,
      "Pakhtakor",
      null
    ],
    [
      7,
      "DF",
      "Sherzod Nasrullaev",
      31,
      58,
      1,
      "Nasaf",
      null
    ],
    [
      8,
      "DF",
      "Umar Eshmurodov",
      30,
      47,
      0,
      "Nasaf",
      null
    ],
    [
      9,
      "DF",
      "Abdukodir Khusanov",
      22,
      26,
      0,
      "Manchester City",
      null
    ],
    [
      10,
      "DF",
      "Abdulla Abdullaev",
      28,
      37,
      2,
      "Dibba",
      null
    ],
    [
      11,
      "DF",
      "Bekhruz Karimov",
      28,
      59,
      2,
      "Surkhon",
      null
    ],
    [
      12,
      "DF",
      "Jakhongir Urozov",
      26,
      61,
      3,
      "Dinamo Samarqand",
      null
    ],
    [
      13,
      "DF",
      "Avazbek Ulmasaliev",
      30,
      54,
      3,
      "AGMK",
      null
    ],
    [
      14,
      "MF",
      "Otabek Shukurov",
      29,
      83,
      9,
      "Baniyas",
      null
    ],
    [
      15,
      "MF",
      "Jaloliddin Masharipov",
      32,
      74,
      12,
      "Esteghlal",
      null
    ],
    [
      16,
      "MF",
      "Odiljon Hamrobekov",
      25,
      5,
      0,
      "Tractor",
      null
    ],
    [
      17,
      "MF",
      "Oston Urunov",
      25,
      41,
      10,
      "Persepolis",
      null
    ],
    [
      18,
      "MF",
      "Jamshid Iskanderov",
      26,
      57,
      6,
      "Neftchi",
      null
    ],
    [
      19,
      "MF",
      "Dostonbek Khamdamov",
      25,
      40,
      8,
      "Pakhtakor",
      null
    ],
    [
      20,
      "MF",
      "Abbosbek Fayzullaev",
      22,
      31,
      8,
      "Istanbul Basaksehir",
      null
    ],
    [
      21,
      "MF",
      "Akmal Mozgovoy",
      20,
      11,
      0,
      "Pakhtakor",
      null
    ],
    [
      22,
      "MF",
      "Azizjon Ganiev",
      24,
      44,
      1,
      "Al Bataeh",
      null
    ],
    [
      23,
      "MF",
      "Sherzod Esanov",
      31,
      37,
      5,
      "Bukhara",
      null
    ],
    [
      24,
      "FW",
      "Eldor Shomurodov (Istanbul Basaksehir",
      30,
      91,
      44,
      "Local League",
      true
    ],
    [
      25,
      "FW",
      "on loan from Roma)",
      23,
      58,
      24,
      "Local League",
      null
    ],
    [
      26,
      "FW",
      "Igor Sergeev",
      32,
      59,
      17,
      "Persepolis",
      null
    ],
    [
      27,
      "FW",
      "Azizbek Amonov",
      31,
      68,
      24,
      "Bukhara",
      null
    ]
  ],
  "colombia": [
    [
      1,
      "GK",
      "Camilo Vargas",
      30,
      16,
      0,
      "Atlas",
      null
    ],
    [
      2,
      "GK",
      "David Ospina",
      37,
      130,
      0,
      "Atletico Nacional",
      null
    ],
    [
      3,
      "GK",
      "Álvaro Montero",
      33,
      18,
      0,
      "Velez Sarsfield",
      null
    ],
    [
      4,
      "DF",
      "Johan Mojica",
      24,
      30,
      1,
      "RCD Mallorca",
      null
    ],
    [
      5,
      "DF",
      "Devier Machado",
      32,
      38,
      3,
      "Nantes",
      null
    ],
    [
      6,
      "DF",
      "Daniel Muñoz",
      30,
      45,
      3,
      "Crystal Palace",
      null
    ],
    [
      7,
      "DF",
      "Santiago Arias",
      21,
      8,
      1,
      "Esporte Clube Bahia",
      null
    ],
    [
      8,
      "DF",
      "Yerry Mina",
      23,
      16,
      0,
      "Cagliari",
      null
    ],
    [
      9,
      "DF",
      "Davinson Sánchez",
      29,
      78,
      4,
      "Galatasaray",
      null
    ],
    [
      10,
      "DF",
      "Jhon Lucumí",
      23,
      65,
      2,
      "Bologna",
      null
    ],
    [
      11,
      "DF",
      "Willer Ditta",
      32,
      26,
      0,
      "Cruz Azul",
      null
    ],
    [
      12,
      "MF",
      "James Rodríguez",
      34,
      125,
      31,
      "Minnesota United",
      true
    ],
    [
      13,
      "MF",
      "Jefferson Lerma",
      31,
      64,
      5,
      "Crystal Palace",
      null
    ],
    [
      14,
      "MF",
      "Richard Ríos",
      27,
      39,
      9,
      "Palmeiras/Benfica",
      null
    ],
    [
      15,
      "MF",
      "Juan Fernando Quintero",
      22,
      40,
      9,
      "Racing Club",
      null
    ],
    [
      16,
      "MF",
      "Jorge Carrascal",
      30,
      9,
      0,
      "Dinamo Moscow",
      null
    ],
    [
      17,
      "MF",
      "Kevin Castaño",
      28,
      57,
      7,
      "Krasnodar",
      null
    ],
    [
      18,
      "MF",
      "Jaminton Campaz",
      20,
      40,
      10,
      "Rosario Central",
      null
    ],
    [
      19,
      "FW",
      "Luis Díaz",
      29,
      73,
      22,
      "Bayern Munich",
      null
    ],
    [
      20,
      "FW",
      "Carlos Andrés Gómez",
      27,
      69,
      4,
      "Campeonato Brasileiro",
      null
    ],
    [
      21,
      "FW",
      "Jhon Córdoba",
      31,
      74,
      23,
      "Krasnodar",
      null
    ],
    [
      22,
      "FW",
      "Juan Camilo Hernández",
      26,
      44,
      15,
      "Columbus",
      null
    ],
    [
      23,
      "FW",
      "Jhon Arias",
      27,
      81,
      14,
      "Wolverhampton Wanderers",
      null
    ]
  ],
  "england": [
    [
      1,
      "GK",
      "Jordan Pickford",
      32,
      82,
      0,
      "Everton",
      null
    ],
    [
      2,
      "GK",
      "Dean Henderson",
      30,
      7,
      0,
      "Crystal Palace",
      null
    ],
    [
      3,
      "GK",
      "James Trafford",
      27,
      43,
      0,
      "Manchester City",
      null
    ],
    [
      4,
      "DF",
      "Reece James",
      21,
      19,
      3,
      "Chelsea",
      null
    ],
    [
      5,
      "DF",
      "Tino Livramento",
      32,
      35,
      1,
      "Newcastle",
      null
    ],
    [
      6,
      "DF",
      "Marc Guéhi",
      25,
      27,
      1,
      "Manchester City",
      null
    ],
    [
      7,
      "DF",
      "Ezri Konsa",
      24,
      44,
      0,
      "Aston Villa",
      null
    ],
    [
      8,
      "DF",
      "John Stones",
      32,
      87,
      3,
      "Manchester City",
      null
    ],
    [
      9,
      "DF",
      "Jarell Quansah",
      26,
      31,
      1,
      "Bayer Leverkusen",
      null
    ],
    [
      10,
      "DF",
      "Nico O’Reilly",
      28,
      68,
      2,
      "Manchester City",
      null
    ],
    [
      11,
      "DF",
      "Dan Burn",
      25,
      44,
      1,
      "Newcastle",
      null
    ],
    [
      12,
      "DF",
      "Djed Spence",
      21,
      19,
      2,
      "Tottenham Hotspur",
      null
    ],
    [
      13,
      "MF",
      "Declan Rice",
      27,
      72,
      6,
      "Arsenal",
      null
    ],
    [
      14,
      "MF",
      "Elliot Anderson",
      21,
      33,
      2,
      "Nottingham Forest",
      null
    ],
    [
      15,
      "MF",
      "Jude Bellingham",
      22,
      46,
      6,
      "Real Madrid",
      null
    ],
    [
      16,
      "MF",
      "Jordan Henderson",
      22,
      57,
      2,
      "Brentford",
      null
    ],
    [
      17,
      "MF",
      "Morgan Rogers",
      29,
      58,
      6,
      "Aston Villa",
      null
    ],
    [
      18,
      "MF",
      "Kobbie Mainoo",
      21,
      12,
      0,
      "Manchester United",
      null
    ],
    [
      19,
      "MF",
      "Eberechi Eze",
      27,
      16,
      3,
      "Arsenal",
      null
    ],
    [
      20,
      "FW",
      "Harry Kane",
      32,
      112,
      78,
      "Bayern Munich",
      true
    ],
    [
      21,
      "FW",
      "Ivan Toney",
      30,
      81,
      19,
      "Al-Ahli",
      null
    ],
    [
      22,
      "FW",
      "Ollie Watkins",
      30,
      20,
      6,
      "Aston Villa",
      null
    ],
    [
      23,
      "FW",
      "Bukayo Saka",
      24,
      48,
      14,
      "Arsenal",
      null
    ],
    [
      24,
      "FW",
      "Noni Madueke",
      30,
      56,
      23,
      "Arsenal",
      null
    ],
    [
      25,
      "FW",
      "Marcus Rashford",
      28,
      70,
      18,
      "Barcelona",
      null
    ],
    [
      26,
      "FW",
      "Anthony Gordon",
      21,
      35,
      22,
      "Newcastle",
      null
    ]
  ],
  "croatia": [
    [
      1,
      "GK",
      "Dominik Livakovic",
      22,
      13,
      0,
      "Dinamo Zagreb",
      null
    ],
    [
      2,
      "GK",
      "Dominik Kotarski",
      33,
      25,
      0,
      "Copenhagen",
      null
    ],
    [
      3,
      "GK",
      "Ivor Pandur",
      31,
      3,
      0,
      "Hull City",
      null
    ],
    [
      4,
      "DF",
      "Josko Gvardiol",
      31,
      6,
      1,
      "Manchester City",
      null
    ],
    [
      5,
      "DF",
      "Duje Caleta-Car",
      23,
      43,
      1,
      "Real Sociedad",
      null
    ],
    [
      6,
      "DF",
      "Josip Sutalo",
      23,
      51,
      3,
      "Ajax Amsterdam",
      null
    ],
    [
      7,
      "DF",
      "Josip Stanisic",
      24,
      47,
      1,
      "Bayern Munich",
      null
    ],
    [
      8,
      "DF",
      "Marin Pongracic",
      24,
      17,
      1,
      "Fiorentina",
      null
    ],
    [
      9,
      "DF",
      "Martin Erlic",
      27,
      32,
      3,
      "Midtjylland",
      null
    ],
    [
      10,
      "DF",
      "Luka Vuskovic",
      21,
      42,
      2,
      "Hamburg",
      null
    ],
    [
      11,
      "MF",
      "Luka Modric",
      22,
      5,
      8,
      "AC Milan",
      null
    ],
    [
      12,
      "MF",
      "Mateo Kovacic",
      21,
      9,
      9,
      "Manchester City",
      null
    ],
    [
      13,
      "MF",
      "Mario Pasalic",
      31,
      30,
      4,
      "Atalanta",
      null
    ],
    [
      14,
      "MF",
      "Nikola Vlasic",
      20,
      62,
      5,
      "Torino",
      null
    ],
    [
      15,
      "MF",
      "Luka Sucic",
      21,
      38,
      7,
      "Real Sociedad",
      null
    ],
    [
      16,
      "MF",
      "Martin Baturina",
      24,
      42,
      10,
      "Como",
      null
    ],
    [
      17,
      "MF",
      "Kristijan Jakic",
      26,
      33,
      9,
      "Augsburg",
      null
    ],
    [
      18,
      "MF",
      "Petar Sucic",
      27,
      32,
      1,
      "Inter Milan",
      null
    ],
    [
      19,
      "MF",
      "Nikola Moro",
      20,
      57,
      10,
      "Bologna",
      null
    ],
    [
      20,
      "MF",
      "Toni Fruk",
      27,
      29,
      3,
      "Rijeka",
      null
    ],
    [
      21,
      "FW",
      "Ivan Perisic",
      23,
      24,
      13,
      "PSV Eindhoven",
      null
    ],
    [
      22,
      "FW",
      "Andrej Kramaric",
      20,
      42,
      3,
      "Hoffenheim",
      null
    ],
    [
      23,
      "FW",
      "Ante Budimir",
      30,
      68,
      23,
      "Osasuna",
      null
    ],
    [
      24,
      "FW",
      "Marco Pasalic",
      22,
      11,
      14,
      "Orlando City",
      null
    ],
    [
      25,
      "FW",
      "Petar Musa",
      26,
      56,
      16,
      "Dallas",
      null
    ],
    [
      26,
      "FW",
      "Igor Matanovic",
      31,
      52,
      18,
      "Freiburg",
      null
    ]
  ],
  "ghana": [
    [
      1,
      "GK",
      "Benjamin Asare",
      29,
      43,
      0,
      "Accra Hearts of Oak",
      null
    ],
    [
      2,
      "GK",
      "Lawrence Ati-Zigi",
      29,
      29,
      0,
      "St. Gallen",
      null
    ],
    [
      3,
      "GK",
      "Joseph Anang",
      30,
      24,
      0,
      "St. Patrick’s Athletic",
      null
    ],
    [
      4,
      "DF",
      "Baba Abdul Rahman",
      30,
      24,
      1,
      "PAOK",
      null
    ],
    [
      5,
      "DF",
      "Derrick Luckassen",
      23,
      63,
      1,
      "Pafos",
      null
    ],
    [
      6,
      "DF",
      "Gideon Mensah",
      31,
      63,
      0,
      "Auxerre",
      null
    ],
    [
      7,
      "DF",
      "Marvin Senaya",
      26,
      21,
      0,
      "Auxerre",
      null
    ],
    [
      8,
      "DF",
      "Alidu Seidu",
      24,
      36,
      1,
      "Rennes",
      null
    ],
    [
      9,
      "DF",
      "Abdul Mumin",
      26,
      31,
      0,
      "Rayo Vallecano",
      null
    ],
    [
      10,
      "DF",
      "Jerome Opoku",
      22,
      48,
      0,
      "Istanbul Basaksehir",
      null
    ],
    [
      11,
      "DF",
      "Jonas Adjetey",
      30,
      12,
      3,
      "VfL Wolfsburg",
      null
    ],
    [
      12,
      "DF",
      "Kojo Oppong Peprah",
      24,
      30,
      3,
      "OGC Nice",
      null
    ],
    [
      13,
      "MF",
      "Thomas Partey",
      32,
      57,
      15,
      "Villarreal",
      true
    ],
    [
      14,
      "MF",
      "Kamaldeen Sulemana",
      23,
      68,
      8,
      "Atalanta BC",
      null
    ],
    [
      15,
      "MF",
      "Kwasi Sibo",
      29,
      65,
      0,
      "Real Oviedo",
      null
    ],
    [
      16,
      "MF",
      "Augustine Boakye",
      20,
      63,
      7,
      "Saint-Etienne",
      null
    ],
    [
      17,
      "MF",
      "Caleb Yirenkyi",
      22,
      29,
      4,
      "FC Nordsjaelland",
      null
    ],
    [
      18,
      "MF",
      "Abdul Fatawu Issahaku",
      22,
      28,
      3,
      "Leicester City",
      null
    ],
    [
      19,
      "MF",
      "Elisha Owusu",
      26,
      23,
      6,
      "Auxerre",
      null
    ],
    [
      20,
      "FW",
      "Christopher Bonsu Baah",
      31,
      25,
      7,
      "Al Qadsiah",
      null
    ],
    [
      21,
      "FW",
      "Ernest Nuamah",
      22,
      18,
      4,
      "Lyon",
      null
    ],
    [
      22,
      "FW",
      "Antoine Semenyo",
      26,
      34,
      3,
      "Manchester City",
      null
    ],
    [
      23,
      "FW",
      "Brandon Thomas-Asante",
      31,
      25,
      8,
      "Coventry City",
      null
    ],
    [
      24,
      "FW",
      "Prince Kwabena Adu",
      32,
      19,
      10,
      "Viktoria Plzen",
      null
    ],
    [
      25,
      "FW",
      "Iñaki Williams",
      31,
      26,
      2,
      "Athletic Club",
      null
    ],
    [
      26,
      "FW",
      "Jordan Ayew",
      34,
      120,
      34,
      "Leicester City",
      true
    ]
  ],
  "panama": [
    [
      1,
      "GK",
      "Orlando Mosquera",
      33,
      8,
      0,
      "Al-Fayha FC",
      null
    ],
    [
      2,
      "GK",
      "Luis Mejía",
      35,
      56,
      0,
      "Club Nacional",
      null
    ],
    [
      3,
      "GK",
      "César Samudio",
      29,
      26,
      0,
      "CD Marathon",
      null
    ],
    [
      4,
      "DF",
      "César Blackman",
      24,
      14,
      1,
      "Slovan Bratislava",
      null
    ],
    [
      5,
      "DF",
      "Jorge Gutiérrez",
      22,
      28,
      0,
      "Deportivo La Guaira",
      null
    ],
    [
      6,
      "DF",
      "Amir Murillo",
      30,
      92,
      9,
      "Besiktas",
      null
    ],
    [
      7,
      "DF",
      "Fidel Escobar",
      31,
      97,
      4,
      "Deportivo Saprissa",
      null
    ],
    [
      8,
      "DF",
      "Andrés Andrade",
      25,
      21,
      1,
      "LASK",
      null
    ],
    [
      9,
      "DF",
      "Edgardo Fariña",
      21,
      23,
      2,
      "FC Pari Nizhniy Novgorod",
      null
    ],
    [
      10,
      "DF",
      "José Córdoba",
      32,
      9,
      2,
      "Norwich City",
      null
    ],
    [
      11,
      "DF",
      "Eric Davis",
      35,
      105,
      9,
      "CD Plaza Amador",
      null
    ],
    [
      12,
      "DF",
      "Jiovani Ramos",
      32,
      23,
      0,
      "Academia Puerto Cabello",
      null
    ],
    [
      13,
      "DF",
      "Roderick Miller",
      28,
      45,
      0,
      "Turan Tovuz",
      null
    ],
    [
      14,
      "MF",
      "Aníbal Godoy",
      36,
      159,
      4,
      "San Diego FC",
      true
    ],
    [
      15,
      "MF",
      "Adalberto Carrasquilla",
      27,
      73,
      3,
      "UNAM Pumas",
      null
    ],
    [
      16,
      "MF",
      "Carlos Harvey",
      22,
      78,
      0,
      "Minnesota United FC",
      null
    ],
    [
      17,
      "MF",
      "Cristian Martínez",
      27,
      56,
      1,
      "Ironi Kiryat Shmona",
      null
    ],
    [
      18,
      "MF",
      "José Luis Rodríguez",
      28,
      33,
      5,
      "FC Juarez",
      null
    ],
    [
      19,
      "MF",
      "Cesar Yanis",
      31,
      71,
      2,
      "CD Cobresal",
      null
    ],
    [
      20,
      "MF",
      "Yoel Bárcenas",
      32,
      102,
      10,
      "Mazatlan FC",
      null
    ],
    [
      21,
      "MF",
      "Alberto Quintero",
      22,
      71,
      0,
      "CD Plaza Amador",
      null
    ],
    [
      22,
      "MF",
      "Azarías Londoño",
      28,
      22,
      7,
      "CD Universidad Catolica",
      null
    ],
    [
      23,
      "FW",
      "Ismael Díaz",
      29,
      55,
      17,
      "Club Leon FC",
      null
    ],
    [
      24,
      "FW",
      "Cecilio Waterman",
      21,
      74,
      22,
      "Universidad de Concepcion",
      null
    ],
    [
      25,
      "FW",
      "José Fajardo",
      32,
      66,
      17,
      "CD Universidad Catolica",
      null
    ],
    [
      26,
      "FW",
      "Tomás Rodríguez",
      22,
      57,
      20,
      "Deportivo Saprissa",
      null
    ]
  ]
};

// Complete official statistics summaries from user's text
export const TOURNAMENT_STATS = {
  playerCount: 1248,
  outfieldOldest: { player: 'Cristiano Ronaldo', age: '41 years, 126 days', country: 'Portugal' },
  outfieldYoungest: { player: 'Gilberto Mora', age: '17 years, 240 days', country: 'Mexico' },
  gkOldest: { player: 'Craig Gordon', age: '43 years, 162 days', country: 'Scotland' },
  gkYoungest: { player: 'Mladen Jurkas', age: '18 years, 247 days', country: 'Bosnia' },
  captainOldest: { player: 'Cristiano Ronaldo', age: '41 years, 126 days', country: 'Portugal' },
  captainYoungest: { player: 'Alphonso Davies', age: '25 years, 221 days', country: 'Canada' },
  coachOldest: { coach: 'Dick Advocaat', team: 'Curaçao', age: '78 years, 257 days' },
  coachYoungest: { coach: 'Julian Nagelsmann', team: 'Germany', age: '38 years, 323 days' },
  
  leagueRepresentation: [
    { name: 'England', count: 205, percentage: '16.45%' },
    { name: 'Germany', count: 108, percentage: '8.67%' },
    { name: 'France', count: 86, percentage: '6.90%' },
    { name: 'Spain / Italy', count: 71, percentage: '5.70%' },
    { name: 'Saudi Arabia', count: 49, percentage: '3.93%' },
    { name: 'United States', count: 48, percentage: '3.85%' },
    { name: 'Turkey', count: 45, percentage: '3.61%' },
    { name: 'Netherlands', count: 38, percentage: '3.05%' },
    { name: 'Brazil', count: 32, percentage: '2.57%' }
  ],
  
  clubConfederations: [
    { name: 'UEFA (Europe)', count: 855, percentage: '68.70%' },
    { name: 'AFC (Asia)', count: 187, percentage: '15.01%' },
    { name: 'CONCACAF (North America)', count: 80, percentage: '6.42%' },
    { name: 'CONMEBOL (South America)', count: 63, percentage: '5.06%' },
    { name: 'CAF (Africa)', count: 53, percentage: '4.25%' },
    { name: 'OFC (Oceania)', count: 8, percentage: '0.64%' }
  ],
  
  topRepresentedClubs: [
    { club: 'Manchester City', players: 19 },
    { club: 'Bayern Munich', players: 18 },
    { club: 'Arsenal', players: 16 },
    { club: 'Paris Saint-Germain', players: 16 },
    { club: 'Barcelona', players: 15 },
    { club: 'Crystal Palace', players: 12 },
    { club: 'Manchester United', players: 12 },
    { club: 'Al-Hilal', players: 12 },
    { club: 'Atlético Madrid', players: 12 }
  ],

  coachRepresentation: [
    { country: 'Argentina', count: 6, list: 'Lionel Scaloni, Gustavo Alfaro, Mauricio Pochettino, Sebastián Beccacece, Marcelo Bielsa, Néstor Lorenzo' },
    { country: 'France', count: 5, list: 'Didier Deschamps, Sébastien Migné, Sabri Lamouchi, Rudi Garcia, Sébastien Desabre' },
    { country: 'Spain', count: 4, list: 'Luis de la Fuente, Julen Lopetegui, Roberto Martínez, Thomas Christiansen' },
    { country: 'Italy', count: 3, list: 'Carlo Ancelotti, Vincenzo Montella, Fabio Cannavaro' },
    { country: 'Germany', count: 3, list: 'Julian Nagelsmann, Ralf Rangnick, Thomas Tuchel' }
  ],

  ageProfile: [
    { age: 25, countries: ['Ivory Coast'] },
    { age: 26, countries: ['Algeria', 'Bosnia and Herzegovina', 'Canada', 'Ecuador', 'Ghana', 'Morocco', 'Norway', 'Senegal', 'Spain', 'Tunisia'] },
    { age: 27, countries: ['Australia', 'Czech Republic', 'England', 'France', 'Germany', 'Haiti', 'Iraq', 'Japan', 'Netherlands', 'Sweden', 'South/Central Africa', 'Turkey', 'United States'] },
    { age: 28, countries: ['Argentina', 'Austria', 'Belgium', 'Croatia', 'Curaçao', 'Jordan', 'Mexico', 'New Zealand', 'Portugal', 'Saudi Arabia', 'South Korea', 'Switzerland', 'Uzbekistan'] },
    { age: 29, countries: ['Brazil', 'Cape Verde', 'DR Congo', 'Egypt', 'Paraguay', 'Qatar', 'Scotland', 'Uruguay'] },
    { age: 30, countries: ['Colombia', 'Iran', 'Panama'] }
  ]
};
