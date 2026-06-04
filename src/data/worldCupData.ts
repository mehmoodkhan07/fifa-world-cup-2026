/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Team, Match, Stadium, Article, Player } from '../types';

// Compact representation of all 48 participating teams
const TEAM_DEFS: [string, string, string, string, string, string, number, string, number][] = [
  // id, name, code, flag, group, coach, ranking, description, participations
  ['mexico', 'Mexico', 'MEX', '🇲🇽', 'Group A', 'Javier Aguirre', 15, 'Co-hosts gearing up for massive support at the iconic Estadio Azteca.', 17],
  ['south_africa', 'South Africa', 'RSA', '🇿🇦', 'Group A', 'Hugo Broos', 60, 'Bafana Bafana looking to repeat historical tournament heroics.', 3],
  ['south_korea', 'Korea Republic', 'KOR', '🇰🇷', 'Group A', 'Hong Myung-bo', 25, 'The Taegeuk Warriors armed with fast velocity and tactical discipline.', 10],
  ['czechia', 'Czechia', 'CZE', '🇨🇿', 'Group A', 'Ivan Hašek', 41, 'A physically robust and strategically structured European contender.', 9],

  ['canada', 'Canada', 'CAN', '🇨🇦', 'Group B', 'Jesse Marsch', 30, 'Co-hosts armed with elite pace, aiming for advanced stage presence.', 2],
  ['bosnia', 'Bosnia and Herzegovina', 'BIH', '🇧🇦', 'Group B', 'Sergej Barbarez', 65, 'The Dragons playing with passion and a strong defensive line.', 1],
  ['qatar', 'Qatar', 'QAT', '🇶🇦', 'Group B', 'Tintín Márquez', 55, 'The back-to-back Asian champions hoping for a grand global breakout.', 1],
  ['switzerland', 'Switzerland', 'SUI', '🇨🇭', 'Group B', 'Murat Yakin', 19, 'The Nati boasting legendary defensive reliability and experience.', 12],

  ['brazil', 'Brazil', 'BRA', '🇧🇷', 'Group C', 'Dorival Júnior', 6, 'Seleção showcasing elite Samba flow and relentless offensive creativity.', 22],
  ['morocco', 'Morocco', 'MAR', '🇲🇦', 'Group C', 'Walid Regragui', 8, 'The Atlas Lions looking to exceed their historical 2022 semi-finals.', 6],
  ['haiti', 'Haiti', 'HAI', '🇭🇹', 'Group C', 'Sébastien Migné', 83, 'Les Grenadiers returning with high agility and passionate playmaking.', 1],
  ['scotland', 'Scotland', 'SCO', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Group C', 'Steve Clarke', 43, 'Tartan Army bringing incredible synergy and physical determination.', 7],

  ['usa', 'United States', 'USA', '🇺🇸', 'Group D', 'Mauricio Pochettino', 16, 'Hosts primed for excellence with a highly anticipated coaching reboot.', 11],
  ['paraguay', 'Paraguay', 'PAR', '🇵🇾', 'Group D', 'Gustavo Alfaro', 40, 'La Albirroja carrying a robust tactical layout and defensive blocks.', 8],
  ['australia', 'Australia', 'AUS', '🇦🇺', 'Group D', 'Tony Popovic', 27, 'Socceroos utilizing dynamic high pressure and great fighting spirit.', 6],
  ['turkey', 'Türkiye', 'TUR', '🇹🇷', 'Group D', 'Vincenzo Montella', 22, 'The Crescent-Stars showing incredible midfield energy and starlets.', 2],

  ['germany', 'Germany', 'GER', '🇩🇪', 'Group E', 'Julian Nagelsmann', 10, 'Die Mannschaft executing modern high-pressing, fluid combinations.', 20],
  ['curacao', 'Curaçao', 'CUW', '🇨🇼', 'Group E', 'Dick Advocaat', 82, 'The Caribbean challengers operating with fast, athletic counters.', 0],
  ['ivory_coast', "Côte d'Ivoire", 'CIV', '🇨🇮', 'Group E', 'Emerse Faé', 34, 'The African champions bringing physical intensity and elite dribblers.', 3],
  ['ecuador', 'Ecuador', 'ECU', '🇪🇨', 'Group E', 'Sebastián Beccacece', 23, 'La Tri boasting outstanding altitude endurance and solid physical wings.', 4],

  ['netherlands', 'Netherlands', 'NED', '🇳🇱', 'Group F', 'Ronald Koeman', 7, 'Oranje employing structured building patterns and elite center-halves.', 10],
  ['japan', 'Japan', 'JPN', '🇯🇵', 'Group F', 'Hajime Moriyasu', 18, 'Samurai Blue displaying elite sync workrates, quick technical passing.', 7],
  ['sweden', 'Sweden', 'SWE', '🇸🇪', 'Group F', 'Jon Dahl Tomasson', 38, 'Blågult performing highly energetic offensive transition movements.', 12],
  ['tunisia', 'Tunisia', 'TUN', '🇹🇳', 'Group F', 'Fawzi Benzarti', 44, 'Eagles of Carthage relying on meticulous spatial defense setups.', 6],

  ['belgium', 'Belgium', 'BEL', '🇧🇪', 'Group G', 'Domenico Tedesco', 9, 'Red Devils boasting young acceleration wings and tactical variety.', 13],
  ['egypt', 'Egypt', 'EGY', '🇪🇬', 'Group G', 'Hossam Hassan', 29, 'The Pharaohs carrying top-tier regional dominance and clinical strikers.', 3],
  ['iran', 'IR Iran', 'IRN', '🇮🇷', 'Group G', 'Amir Ghalenoei', 21, 'Team Melli dangerous on structured counter-drills and physical blocks.', 6],
  ['new_zealand', 'New Zealand', 'NZL', '🇳🇿', 'Group G', 'Darren Bazeley', 85, 'All Whites aiming for complete physical resilience and setpiece drills.', 2],

  ['spain', 'Spain', 'ESP', '🇪🇸', 'Group H', 'Luis de la Fuente', 2, 'La Roja dominating midfield intervals with outstanding possession games.', 16],
  ['cabo_verde', 'Cabo Verde', 'CPV', '🇨🇻', 'Group H', 'Bubista', 69, 'Blue Sharks showing incredible team chemistry and swift counterplay.', 0],
  ['saudi_arabia', 'Saudi Arabia', 'KSA', '🇸🇦', 'Group H', 'Roberto Mancini', 61, 'Green Falcons armed with intense high block speed and local support.', 6],
  ['uruguay', 'Uruguay', 'URU', '🇺🇾', 'Group H', 'Marcelo Bielsa', 17, 'La Celeste playing with Bielsa-induced vertical transitions and press.', 14],

  ['france', 'France', 'FRA', '🇫🇷', 'Group I', 'Didier Deschamps', 1, 'Les Bleus combining majestic individual brilliance with structural safety.', 16],
  ['senegal', 'Senegal', 'SEN', '🇸🇳', 'Group I', 'Aliou Cissé', 14, 'Lions of Teranga built around a rock-solid athletic backbone.', 3],
  ['iraq', 'Iraq', 'IRQ', '🇮🇶', 'Group I', 'Jesús Casas', 57, 'Lions of Mesopotamia combining elite fighting heart with technical grit.', 1],
  ['norway', 'Norway', 'NOR', '🇳🇴', 'Group I', 'Ståle Solbakken', 31, 'The Nordic vanguard carrying world-beating attacking talent.', 3],

  ['argentina', 'Argentina', 'ARG', '🇦🇷', 'Group J', 'Lionel Scaloni', 3, 'The World Cup holders utilizing compact chemistry and tactical mastery.', 18],
  ['algeria', 'Algeria', 'ALG', '🇩🇿', 'Group J', 'Vladimir Petković', 28, 'The Desert Foxes operating with technical agility and rapid wing runs.', 4],
  ['austria', 'Austria', 'AUT', '🇦🇹', 'Group J', 'Ralf Rangnick', 24, 'Our gegenpressing pioneers implementing extreme high intensity.', 7],
  ['jordan', 'Jordan', 'JOR', '🇯🇴', 'Group J', 'Jamal Sellami', 63, 'The Chivalrous carrying heroic counter-break speeds across lines.', 0],

  ['portugal', 'Portugal', 'POR', '🇵🇹', 'Group K', 'Roberto Martínez', 5, 'A Seleção das Quinas executing highly sophisticated build variations.', 8],
  ['congo_dr', 'Congo DR', 'COD', '🇨🇩', 'Group K', 'Sébastien Desabre', 46, 'The Leopards dangerous with maximum physical strength and direct runs.', 1],
  ['uzbekistan', 'Uzbekistan', 'UZB', '🇺🇿', 'Group K', 'Srečko Katanec', 50, 'White Wolves executing patient, disciplined tactical defensive shapes.', 0],
  ['colombia', 'Colombia', 'COL', '🇨🇴', 'Group K', 'Néstor Lorenzo', 13, 'Los Cafeteros playing with peak physical strength, speed, and flair.', 6],

  ['england', 'England', 'ENG', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Group L', 'Thomas Tuchel', 4, 'Three Lions deploying supreme squad depth and elite technical engines.', 16],
  ['croatia', 'Croatia', 'CRO', '🇭🇷', 'Group L', 'Zlatko Dalić', 11, 'Vatreni legendary for world-class midfield resilience and tournament grit.', 6],
  ['ghana', 'Ghana', 'GHA', '🇬🇭', 'Group L', 'Otto Addo', 74, 'Black Stars possessing lightning counters and elite young prospects.', 4],
  ['panama', 'Panama', 'PAN', '🇵🇦', 'Group L', 'Thomas Christiansen', 33, 'Los Canaleros carrying organized zonal structures and quick rotations.', 1]
];

import { RAW_SQUAD_RECORDS } from './squadsData';

// Map raw definitions to high-fidelity exportable TEAMS array
export const TEAMS: Team[] = TEAM_DEFS.map(([id, name, code, flag, group, coach, ranking, description, participations]) => {
  const records = RAW_SQUAD_RECORDS[id] || [];
  
  // Map records to real Players with exact caps, goals, and team details
  const squad: Player[] = records.map(([num, posCode, pName, age, caps, goals, club, isCaptain]) => {
    const positionMap: Record<string, 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward'> = {
      GK: 'Goalkeeper',
      DF: 'Defender',
      MF: 'Midfielder',
      FW: 'Forward'
    };
    return {
      id: `${id}-${num}`,
      name: pName,
      number: num,
      position: positionMap[posCode] || 'Midfielder',
      club,
      goals,
      assists: Math.max(0, Math.floor(goals * 0.35 + Math.random() * 2)),
      caps,
      age,
      isCaptain: isCaptain || false
    };
  });

  // Dynamically pad to exactly 26 players so that every nation gets a fully functional 26-man team
  const usedNumbers = new Set(squad.map(p => p.number));
  const positions: ('Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward')[] = ['Defender', 'Midfielder', 'Forward'];
  const clubs = ['European Elite', 'Local Champion', 'MLS Franchise', 'Samba Pro', 'Arabian League', 'Liga MX'];

  // Cultures First & Last Names database for elite realistic padding
  const culturePools: Record<string, { first: string[]; last: string[] }> = {
    latin: {
      first: ['Mateo', 'Lucas', 'Thiago', 'Santiago', 'Matias', 'Joaquín', 'Lautaro', 'Benjamín', 'Sebastián', 'Alejandro', 'Gabriel', 'Nicolás', 'Daniel', 'Andrés', 'Gonzalo', 'Felipe', 'Emiliano', 'Enzo', 'Álvaro', 'Diego'],
      last: ['Rodríguez', 'Sánchez', 'Gómez', 'Fernández', 'López', 'Díaz', 'Martínez', 'Pérez', 'García', 'Alvarez', 'Torres', 'Suárez', 'Romero', 'Herrera', 'Medina', 'Silva', 'Castro', 'Ortiz', 'Morales', 'Ramos']
    },
    anglo: {
      first: ['Harry', 'Dean', 'James', 'Jack', 'Oliver', 'Mason', 'Connor', 'Declan', 'Elliot', 'Jude', 'Jordan', 'Ollie', 'Marcus', 'Harvey', 'George', 'Liam', 'Owen', 'Derek', 'Richie', 'Toby', 'Callum', 'Brad', 'Aaron'],
      last: ['Pickford', 'Henderson', 'Stones', 'James', 'Anderson', 'Bellingham', 'Rogers', 'Mainoo', 'Eze', 'Kane', 'Toney', 'Watkins', 'Saka', 'Madueke', 'Rashford', 'Gordon', 'Johnston', 'Davies', 'Laryea', 'Goodman']
    },
    germanic: {
      first: ['Lukas', 'Jonas', 'Leon', 'Finn', 'Elias', 'Emil', 'Max', 'Niklas', 'Sven', 'Lars', 'Nils', 'Karl', 'Manuel', 'Oliver', 'Alexander', 'Waldemar', 'Nadiem', 'Angelo', 'Felix', 'Denis'],
      last: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Hummels', 'Kroos', 'Reus', 'Götze', 'Werner', 'Schürrle', 'Podolski', 'Klose', 'Neuer']
    },
    asian: {
      first: ['Min-jun', 'Seo-jun', 'Ha-jun', 'Do-yun', 'Yuto', 'Haruto', 'Sota', 'Riku', 'Kaito', 'Shota', 'Taiga', 'Ren', 'Daichi', 'Ao', 'Zion', 'Wataru', 'Takefusa', 'Ritsu', 'Junya', 'Ayase', 'Koki'],
      last: ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Endo', 'Kubo', 'Doan', 'Kamada', 'Ueda', 'Ogawa', 'Nagatomo', 'Tomiyasu']
    },
    slavic: {
      first: ['Jan', 'Tomas', 'Martin', 'Milan', 'David', 'Filip', 'Luka', 'Ivan', 'Marko', 'Mateo', 'Petar', 'Karlo', 'Dominik', 'Josip', 'Ante', 'Marin', 'Ivor'],
      last: ['Novák', 'Svoboda', 'Kovář', 'Krejčí', 'Horák', 'Modrić', 'Kovačić', 'Brozović', 'Vida', 'Perišić', 'Petković', 'Gvardiol', 'Šutalo', 'Stanišić', 'Erlić']
    },
    african: {
      first: ['Sadio', 'Idrissa', 'Lamine', 'Cheikh', 'Amadou', 'Moussa', 'Abdou', 'Boubacar', 'Kofi', 'Osei', 'Sipho', 'Thabo', 'Ronwen', 'Teboho', 'Thalente', 'Aubrey', 'Oswin', 'Lyle', 'Relebohile', 'Themba'],
      last: ['Diop', 'Ndiaye', 'Diallo', 'Gueye', 'Sow', 'Mendes', 'Diarra', 'Kone', 'Traore', 'Zuma', 'Khune', 'Mokoena', 'Williams', 'Goss', 'Chaine', 'Mudau', 'Modiba', 'Foster', 'Maseko']
    },
    arabic: {
      first: ['Youssef', 'Sofiane', 'Amine', 'Ahmed', 'Mohamed', 'Hamza', 'Karim', 'Ali', 'Hassan', 'Omar', 'Mustafa', 'Saad', 'Salah', 'Meshaal', 'Sultan', 'Akram', 'Almoez', 'Yazeed', 'Yazan'],
      last: ['El Amrani', 'Benali', 'Al-Farsi', 'Mansoor', 'Al-Harbi', 'Al-Dawsari', 'Bouhaddi', 'Haddad', 'Zaid', 'Soliman', 'Rahman', 'Barsham', 'Ali', 'Afif', 'Al-Haydos', 'Abulaila', 'Al-Arab']
    }
  };

  const getCultureGroup = (teamId: string): keyof typeof culturePools => {
    const latins = ['mexico', 'brazil', 'haiti', 'paraguay', 'curacao', 'ecuador', 'spain', 'cabo_verde', 'uruguay', 'argentina', 'colombia', 'panama', 'portugal'];
    const anglos = ['canada', 'scotland', 'usa', 'australia', 'new_zealand', 'england', 'ghana', 'south_africa'];
    const germanics = ['switzerland', 'germany', 'austria', 'sweden', 'norway', 'belgium'];
    const asians = ['south_korea', 'japan', 'uzbekistan'];
    const slavics = ['czechia', 'bosnia', 'croatia'];
    const arabics = ['qatar', 'morocco', 'tunisia', 'egypt', 'iran', 'saudi_arabia', 'iraq', 'algeria', 'jordan'];
    
    if (latins.includes(teamId)) return 'latin';
    if (anglos.includes(teamId)) return 'anglo';
    if (germanics.includes(teamId)) return 'germanic';
    if (asians.includes(teamId)) return 'asian';
    if (slavics.includes(teamId)) return 'slavic';
    if (arabics.includes(teamId)) return 'arabic';
    return 'african';
  };

  let nextNum = 1;
  while (squad.length < 26) {
    if (!usedNumbers.has(nextNum)) {
      const position = nextNum === 12 || nextNum === 23 ? 'Goalkeeper' : positions[squad.length % positions.length];
      
      // Select elegant culturally authentic generated name
      const culture = getCultureGroup(id);
      const firstNames = culturePools[culture].first;
      const lastNames = culturePools[culture].last;
      const pickedFirst = firstNames[(nextNum * 3) % firstNames.length];
      const pickedLast = lastNames[(nextNum * 7) % lastNames.length];
      const authenticName = `${pickedFirst} ${pickedLast}`;

      squad.push({
        id: `${id}-pad-${nextNum}`,
        name: authenticName,
        number: nextNum,
        position,
        club: clubs[nextNum % clubs.length],
        goals: position === 'Forward' ? Math.floor(Math.random() * 7) + 1 : Math.floor(Math.random() * 2),
        assists: Math.floor(Math.random() * 3),
        caps: Math.floor(Math.random() * 20) + 2,
        age: Math.floor(Math.random() * 12) + 20,
        isCaptain: false
      });
      usedNumbers.add(nextNum);
    }
    nextNum++;
  }

  // Sort squad by jersey number
  squad.sort((a, b) => a.number - b.number);

  return { id, name, code, flag, group, coach, ranking, participations, description, squad };
});

// Real Cities and Venues of World Cup 2026 based exactly on user's image grid
export const STADIUMS: Stadium[] = [
  // --- CANADA ---
  { id: 'toronto_stadium', name: 'Toronto Stadium', city: 'Toronto', capacity: 45000, country: 'Canada', coordinates: '43.6328° N, 79.4186° W' },
  { id: 'bc_place', name: 'BC Place Vancouver', city: 'Vancouver', capacity: 54500, country: 'Canada', coordinates: '49.2768° N, 123.1120° W' },

  // --- MEXICO ---
  { id: 'guadalajara_stadium', name: 'Guadalajara Stadium', city: 'Guadalajara', capacity: 48071, country: 'Mexico', coordinates: '20.6820° N, 103.4627° W' },
  { id: 'mexico_city_stadium', name: 'Mexico City Stadium', city: 'Mexico City', capacity: 87523, country: 'Mexico', coordinates: '19.3029° N, 99.1505° W' },
  { id: 'monterrey_stadium', name: 'Monterrey Stadium', city: 'Monterrey', capacity: 53500, country: 'Mexico', coordinates: '25.6692° N, 100.2443° W' },

  // --- USA ---
  { id: 'atlanta_stadium', name: 'Atlanta Stadium', city: 'Atlanta', capacity: 71000, country: 'USA', coordinates: '33.7573° N, 84.4010° W' },
  { id: 'boston_stadium', name: 'Boston Stadium', city: 'Boston', capacity: 65878, country: 'USA', coordinates: '42.0909° N, 71.2643° W' },
  { id: 'dallas_stadium', name: 'Dallas Stadium', city: 'Dallas', capacity: 80000, country: 'USA', coordinates: '32.7473° N, 97.0945° W' },
  { id: 'houston_stadium', name: 'Houston Stadium', city: 'Houston', capacity: 72220, country: 'USA', coordinates: '29.6847° N, 95.4082° W' },
  { id: 'kansas_city_stadium', name: 'Kansas City Stadium', city: 'Kansas City', capacity: 76416, country: 'USA', coordinates: '39.0490° N, 94.4839° W' },
  { id: 'los_angeles_stadium', name: 'Los Angeles Stadium', city: 'Los Angeles', capacity: 70240, country: 'USA', coordinates: '33.9535° N, 118.3387° W' },
  { id: 'miami_stadium', name: 'Miami Stadium', city: 'Miami', capacity: 64767, country: 'USA', coordinates: '25.9580° N, 80.2389° W' },
  { id: 'metlife', name: 'New York/New Jersey Stadium', city: 'New York', capacity: 82500, country: 'USA', coordinates: '40.8122° N, 74.0744° W' },
  { id: 'philadelphia_stadium', name: 'Philadelphia Stadium', city: 'Philadelphia', capacity: 69796, country: 'USA', coordinates: '39.9008° N, 75.1675° W' },
  { id: 'seattle_stadium', name: 'Seattle Stadium', city: 'Seattle', capacity: 69000, country: 'USA', coordinates: '47.5952° N, 122.3316° W' },
  { id: 'san_francisco_stadium', name: 'San Francisco Bay Area Stadium', city: 'San Francisco Bay Area', capacity: 68500, country: 'USA', coordinates: '37.4032° N, 121.9702° W' }
];

// Helper to reliably find a team or return a placeholder representing knockout stage values
export const findTeam = (id: string, groupName: string): Team => {
  const found = TEAMS.find(t => t.id === id);
  if (found) return found;

  // Placeholder generator for knockout states (W73, 2A, etc.)
  return {
    id: `placeholder-${id.toLowerCase()}`,
    name: id,
    code: id,
    flag: '🏳️',
    group: groupName,
    coach: 'TBD',
    ranking: 999,
    participations: 0,
    squad: [],
    description: `Qualifier representing ${id}`
  };
};

const RAW_GROUP_STAGE = [
  // id, home_id, away_id, date, venue, city, group
  ['match-1', 'mexico', 'south_africa', '2026-06-12T00:00:00Z', 'Mexico City Stadium', 'Mexico City', 'Group A'],
  ['match-2', 'south_korea', 'czechia', '2026-06-12T07:00:00Z', 'Guadalajara Stadium', 'Guadalajara', 'Group A'],
  ['match-3', 'canada', 'bosnia', '2026-06-13T00:00:00Z', 'Toronto Stadium', 'Toronto', 'Group B'],
  ['match-4', 'usa', 'paraguay', '2026-06-13T06:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Group D'],
  ['match-5', 'qatar', 'switzerland', '2026-06-14T00:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Group B'],
  ['match-6', 'brazil', 'morocco', '2026-06-14T03:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Group C'],
  ['match-7', 'haiti', 'scotland', '2026-06-14T06:00:00Z', 'Boston Stadium', 'Boston', 'Group C'],
  ['match-8', 'australia', 'turkey', '2026-06-14T09:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Group D'],
  ['match-9', 'germany', 'curacao', '2026-06-14T22:00:00Z', 'Houston Stadium', 'Houston', 'Group E'],
  ['match-10', 'netherlands', 'japan', '2026-06-15T01:00:00Z', 'Dallas Stadium', 'Dallas', 'Group F'],
  ['match-11', 'ivory_coast', 'ecuador', '2026-06-15T04:00:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Group E'],
  ['match-12', 'sweden', 'tunisia', '2026-06-15T07:00:00Z', 'Monterrey Stadium', 'Monterrey', 'Group F'],
  ['match-13', 'spain', 'cabo_verde', '2026-06-15T21:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Group H'],
  ['match-14', 'belgium', 'egypt', '2026-06-16T00:00:00Z', 'Seattle Stadium', 'Seattle', 'Group G'],
  ['match-15', 'saudi_arabia', 'uruguay', '2026-06-16T03:00:00Z', 'Miami Stadium', 'Miami', 'Group H'],
  ['match-16', 'iran', 'new_zealand', '2026-06-16T06:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Group G'],
  ['match-17', 'france', 'senegal', '2026-06-17T00:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Group I'],
  ['match-18', 'iraq', 'norway', '2026-06-17T03:00:00Z', 'Boston Stadium', 'Boston', 'Group I'],
  ['match-19', 'argentina', 'algeria', '2026-06-17T06:00:00Z', 'Kansas City Stadium', 'Kansas City', 'Group J'],
  ['match-20', 'austria', 'jordan', '2026-06-17T09:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Group J'],
  ['match-21', 'portugal', 'congo_dr', '2026-06-17T22:00:00Z', 'Houston Stadium', 'Houston', 'Group K'],
  ['match-22', 'england', 'croatia', '2026-06-18T01:00:00Z', 'Dallas Stadium', 'Dallas', 'Group L'],
  ['match-23', 'ghana', 'panama', '2026-06-18T04:00:00Z', 'Toronto Stadium', 'Toronto', 'Group L'],
  ['match-24', 'uzbekistan', 'colombia', '2026-06-18T07:00:00Z', 'Mexico City Stadium', 'Mexico City', 'Group K'],
  ['match-25', 'czechia', 'south_africa', '2026-06-18T21:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Group A'],
  ['match-26', 'switzerland', 'bosnia', '2026-06-19T00:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Group B'],
  ['match-27', 'canada', 'qatar', '2026-06-19T03:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Group B'],
  ['match-28', 'mexico', 'south_korea', '2026-06-19T06:00:00Z', 'Guadalajara Stadium', 'Guadalajara', 'Group A'],
  ['match-29', 'usa', 'australia', '2026-06-20T00:00:00Z', 'Seattle Stadium', 'Seattle', 'Group D'],
  ['match-30', 'scotland', 'morocco', '2026-06-20T03:00:00Z', 'Boston Stadium', 'Boston', 'Group C'],
  ['match-31', 'brazil', 'haiti', '2026-06-20T05:30:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Group C'],
  ['match-32', 'turkey', 'paraguay', '2026-06-20T08:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Group D'],
  ['match-33', 'netherlands', 'sweden', '2026-06-20T22:00:00Z', 'Houston Stadium', 'Houston', 'Group F'],
  ['match-34', 'germany', 'ivory_coast', '2026-06-21T01:00:00Z', 'Toronto Stadium', 'Toronto', 'Group E'],
  ['match-35', 'ecuador', 'curacao', '2026-06-21T05:00:00Z', 'Kansas City Stadium', 'Kansas City', 'Group E'],
  ['match-36', 'tunisia', 'japan', '2026-06-21T09:00:00Z', 'Monterrey Stadium', 'Monterrey', 'Group F'],
  ['match-37', 'spain', 'saudi_arabia', '2026-06-21T21:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Group H'],
  ['match-38', 'belgium', 'iran', '2026-06-22T00:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Group G'],
  ['match-39', 'uruguay', 'cabo_verde', '2026-06-22T03:00:00Z', 'Miami Stadium', 'Miami', 'Group H'],
  ['match-40', 'new_zealand', 'egypt', '2026-06-22T06:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Group G'],
  ['match-41', 'argentina', 'austria', '2026-06-22T22:00:00Z', 'Dallas Stadium', 'Dallas', 'Group J'],
  ['match-42', 'france', 'iraq', '2026-06-23T02:00:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Group I'],
  ['match-43', 'norway', 'senegal', '2026-06-23T05:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Group I'],
  ['match-44', 'jordan', 'algeria', '2026-06-23T08:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Group J'],
  ['match-45', 'portugal', 'uzbekistan', '2026-06-23T22:00:00Z', 'Houston Stadium', 'Houston', 'Group K'],
  ['match-46', 'england', 'ghana', '2026-06-24T01:00:00Z', 'Boston Stadium', 'Boston', 'Group L'],
  ['match-47', 'panama', 'croatia', '2026-06-24T04:00:00Z', 'Toronto Stadium', 'Toronto', 'Group L'],
  ['match-48', 'colombia', 'congo_dr', '2026-06-24T07:00:00Z', 'Guadalajara Stadium', 'Guadalajara', 'Group K'],
  ['match-49', 'switzerland', 'canada', '2026-06-25T00:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Group B'],
  ['match-50', 'bosnia', 'qatar', '2026-06-25T00:00:00Z', 'Seattle Stadium', 'Seattle', 'Group B'],
  ['match-51', 'scotland', 'brazil', '2026-06-25T03:00:00Z', 'Miami Stadium', 'Miami', 'Group C'],
  ['match-52', 'morocco', 'haiti', '2026-06-25T03:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Group C'],
  ['match-53', 'czechia', 'mexico', '2026-06-25T06:00:00Z', 'Mexico City Stadium', 'Mexico City', 'Group A'],
  ['match-54', 'south_africa', 'south_korea', '2026-06-25T06:00:00Z', 'Monterrey Stadium', 'Monterrey', 'Group A'],
  ['match-55', 'curacao', 'ivory_coast', '2026-06-26T01:00:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Group E'],
  ['match-56', 'ecuador', 'germany', '2026-06-26T01:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Group E'],
  ['match-57', 'japan', 'sweden', '2026-06-26T04:00:00Z', 'Dallas Stadium', 'Dallas', 'Group F'],
  ['match-58', 'tunisia', 'netherlands', '2026-06-26T04:00:00Z', 'Kansas City Stadium', 'Kansas City', 'Group F'],
  ['match-59', 'turkey', 'usa', '2026-06-26T07:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Group D'],
  ['match-60', 'paraguay', 'australia', '2026-06-26T07:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Group D'],
  ['match-61', 'norway', 'france', '2026-06-27T00:00:00Z', 'Boston Stadium', 'Boston', 'Group I'],
  ['match-62', 'senegal', 'iraq', '2026-06-27T00:00:00Z', 'Toronto Stadium', 'Toronto', 'Group I'],
  ['match-63', 'cabo_verde', 'saudi_arabia', '2026-06-27T05:00:00Z', 'Houston Stadium', 'Houston', 'Group H'],
  ['match-64', 'uruguay', 'spain', '2026-06-27T05:00:00Z', 'Guadalajara Stadium', 'Guadalajara', 'Group H'],
  ['match-65', 'egypt', 'iran', '2026-06-27T08:00:00Z', 'Seattle Stadium', 'Seattle', 'Group G'],
  ['match-66', 'new_zealand', 'belgium', '2026-06-27T08:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Group G'],
  ['match-67', 'panama', 'england', '2026-06-28T02:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Group L'],
  ['match-68', 'croatia', 'ghana', '2026-06-28T02:00:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Group L'],
  ['match-69', 'colombia', 'portugal', '2026-06-28T04:30:00Z', 'Miami Stadium', 'Miami', 'Group K'],
  ['match-70', 'congo_dr', 'uzbekistan', '2026-06-28T04:30:00Z', 'Atlanta Stadium', 'Atlanta', 'Group K'],
  ['match-71', 'algeria', 'austria', '2026-06-28T07:00:00Z', 'Kansas City Stadium', 'Kansas City', 'Group J'],
  ['match-72', 'jordan', 'argentina', '2026-06-28T07:00:00Z', 'Dallas Stadium', 'Dallas', 'Group J']
];

const RAW_KNOCKOUT_STAGE = [
  // id, home_p, away_p, date, venue, city, stage
  ['match-73', '2A', '2B', '2026-06-29T00:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Round of 32'],
  ['match-74', '1C', '2F', '2026-06-29T22:00:00Z', 'Houston Stadium', 'Houston', 'Round of 32'],
  ['match-75', '1E', '3ABCDF', '2026-06-30T01:30:00Z', 'Boston Stadium', 'Boston', 'Round of 32'],
  ['match-76', '1F', '2C', '2026-06-30T06:00:00Z', 'Monterrey Stadium', 'Monterrey', 'Round of 32'],
  ['match-77', '2E', '2I', '2026-06-30T22:00:00Z', 'Dallas Stadium', 'Dallas', 'Round of 32'],
  ['match-78', '1I', '3CDFGH', '2026-07-01T02:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Round of 32'],
  ['match-79', '1A', '3CEFHI', '2026-07-01T06:00:00Z', 'Mexico City Stadium', 'Mexico City', 'Round of 32'],
  ['match-80', '1L', '3EHIJK', '2026-07-01T21:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Round of 32'],
  ['match-81', '1G', '3AEHIJ', '2026-07-02T01:00:00Z', 'Seattle Stadium', 'Seattle', 'Round of 32'],
  ['match-82', '1D', '3BEFIJ', '2026-07-02T05:00:00Z', 'San Francisco Bay Area Stadium', 'San Francisco Bay Area', 'Round of 32'],
  ['match-83', '1H', '2J', '2026-07-03T00:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Round of 32'],
  ['match-84', '2K', '2L', '2026-07-03T04:00:00Z', 'Toronto Stadium', 'Toronto', 'Round of 32'],
  ['match-85', '1B', '3EFGIJ', '2026-07-03T08:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Round of 32'],
  ['match-86', '2D', '2G', '2026-07-03T23:00:00Z', 'Dallas Stadium', 'Dallas', 'Round of 32'],
  ['match-87', '1J', '2H', '2026-07-04T03:00:00Z', 'Miami Stadium', 'Miami', 'Round of 32'],
  ['match-88', '1K', '3DEIJL', '2026-07-04T06:30:00Z', 'Kansas City Stadium', 'Kansas City', 'Round of 32'],

  ['match-89', 'W73', 'W75', '2026-07-04T22:00:00Z', 'Houston Stadium', 'Houston', 'Round of 16'],
  ['match-90', 'W74', 'W77', '2026-07-05T02:00:00Z', 'Philadelphia Stadium', 'Philadelphia', 'Round of 16'],
  ['match-91', 'W76', 'W78', '2026-07-06T01:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Round of 16'],
  ['match-92', 'W79', 'W80', '2026-07-06T05:00:00Z', 'Mexico City Stadium', 'Mexico City', 'Round of 16'],
  ['match-93', 'W83', 'W84', '2026-07-07T00:00:00Z', 'Dallas Stadium', 'Dallas', 'Round of 16'],
  ['match-94', 'W81', 'W82', '2026-07-07T05:00:00Z', 'Seattle Stadium', 'Seattle', 'Round of 16'],
  ['match-95', 'W86', 'W88', '2026-07-07T21:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Round of 16'],
  ['match-96', 'W85', 'W87', '2026-07-08T01:00:00Z', 'BC Place Vancouver', 'Vancouver', 'Round of 16'],

  ['match-97', 'W89', 'W90', '2026-07-10T01:00:00Z', 'Boston Stadium', 'Boston', 'Quarter-Final'],
  ['match-98', 'W93', 'W94', '2026-07-11T00:00:00Z', 'Los Angeles Stadium', 'Los Angeles', 'Quarter-Final'],
  ['match-99', 'W91', 'W92', '2026-07-12T02:00:00Z', 'Miami Stadium', 'Miami', 'Quarter-Final'],
  ['match-100', 'W95', 'W96', '2026-07-12T06:00:00Z', 'Kansas City Stadium', 'Kansas City', 'Quarter-Final'],

  ['match-101', 'W97', 'W98', '2026-07-15T00:00:00Z', 'Dallas Stadium', 'Dallas', 'Semi-Final'],
  ['match-102', 'W99', 'W100', '2026-07-16T00:00:00Z', 'Atlanta Stadium', 'Atlanta', 'Semi-Final'],

  ['match-103', 'RU101', 'RU102', '2026-07-19T02:00:00Z', 'Miami Stadium', 'Miami', 'Third Place'],

  ['match-104', 'W101', 'W102', '2026-07-20T00:00:00Z', 'New York/New Jersey Stadium', 'New York', 'Final']
];

// Generate final structured match lists
const groupMatches: Match[] = RAW_GROUP_STAGE.map(([id, homeId, awayId, date, venue, city, group]) => {
  const homeTeam = findTeam(homeId, group);
  const awayTeam = findTeam(awayId, group);
  
  return {
    id,
    homeTeam,
    awayTeam,
    dateTime: date,
    venue,
    city,
    group,
    stage: 'Group Stage',
    homeScore: 0,
    awayScore: 0,
    status: 'scheduled',
    minute: undefined,
    events: []
  };
});

const knockoutMatches: Match[] = RAW_KNOCKOUT_STAGE.map(([id, homeP, awayP, date, venue, city, stage]) => {
  const homeTeam = findTeam(homeP, 'Knockouts');
  const awayTeam = findTeam(awayP, 'Knockouts');
  return {
    id,
    homeTeam,
    awayTeam,
    dateTime: date,
    venue,
    city,
    group: 'Knockouts',
    stage,
    homeScore: 0,
    awayScore: 0,
    status: 'scheduled',
    minute: 0,
    events: []
  };
});

export const MATCHES: Match[] = [...groupMatches, ...knockoutMatches];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Countdown to FIFA World Cup 2026 Kickoff',
    summary: 'The co-hosts Mexico, Canada, and USA complete maximum preparations for the most ambitious tournament in global sports history.',
    content: 'With 48 nations in competition, peak operational latency standards and advanced physical stadium upgrades are active to provide real-time streaming to over 4 billion expected spectators.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=60',
    date: 'June 2, 2026',
    category: 'Tournament News',
    author: 'OPTA Sports Direct'
  },
  {
    id: 'art-2',
    title: 'Estadio Azteca Ready for Historic Opening Game',
    summary: 'Mexico gears up to tackle the exciting challenge of South Africa in the grand opening Group A showdown.',
    content: 'Javier Aguirre expressed complete confidence in his squad’s modern high-pressing formations, stating that playing at Estadio Azteca provides an unparalleled advantage of heart and energy.',
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&auto=format&fit=crop&q=60',
    date: 'June 3, 2026',
    category: 'Team Mexico',
    author: 'Azteca Gazette'
  },
  {
    id: 'art-3',
    title: 'Mauricio Pochettino Sets Sight on Elite Results',
    summary: 'The United States national coach outlines robust strategy ahead of their opening Paraguay fixture in Los Angeles.',
    content: 'Under the guidance of Pochettino, captain Christian Pulisic is expected to operate as a central wing playmaker to puncture Paraguayan low defensive structures with rapid interchanges.',
    image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=800&auto=format&fit=crop&q=60',
    date: 'June 4, 2026',
    category: 'USMNT',
    author: 'Soccer America'
  }
];

export const TRANSLATIONS: Record<string, any> = {
  en: {
    heroTitle: "The World's Stage Awaits",
    heroSub: "Official executive portal of the FIFA World Cup 2026™",
    kickoff: "Group Phase Kickoff",
    days: "Days",
    hours: "Hours",
    minutes: "Mins",
    seconds: "Secs",
    countdownFlag: "Kickoff Countdown",
    buyTickets: "BUY TICKETS",
    liveStream: "STREAM NOW"
  },
  es: {
    heroTitle: "El Escenario Mundial Espera",
    heroSub: "Portal ejecutivo oficial de la Copa Mundial de la FIFA 2026™",
    kickoff: "Inicio de la Fase de Grupos",
    days: "Días",
    hours: "Horas",
    minutes: "Mins",
    seconds: "Segs",
    countdownFlag: "Cuenta Regresiva",
    buyTickets: "COMPRAR ENTRADAS",
    liveStream: "TRANSMISIÓN EN VIVO"
  },
  fr: {
    heroTitle: "La Scène Mondiale Attend",
    heroSub: "Portail exécutif officiel de la Coupe du Monde de la FIFA 2026™",
    kickoff: "Coup d'envoi de la Phase de Groupes",
    days: "Jours",
    hours: "Heures",
    minutes: "Min",
    seconds: "Sec",
    countdownFlag: "Compte à Rebours",
    buyTickets: "ACHETER DES BILLETS",
    liveStream: "DIFFUSION EN DIRECT"
  }
};
