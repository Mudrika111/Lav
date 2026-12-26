// Edit this file to change packages. price = rupees per person, Standard stay.
// months = months of the year it runs (1 = January).
export const KINDS = [
  { id: 'chardham', name: 'Char Dham' },
  { id: 'kedarnath', name: 'Kedarnath' },
  { id: 'trek', name: 'Treks' },
  { id: 'camp', name: 'Camps' },
  { id: 'hotel', name: 'Hotels' },
]

export const STAYS = [
  { id: 'standard', name: 'Standard', add: 0, note: 'Clean, simple rooms or shared tents' },
  { id: 'comfort', name: 'Comfort', add: 0.3, note: 'Better rooms, attached bath where available' },
  { id: 'premium', name: 'Premium', add: 0.65, note: 'The best stay on each stop, private vehicle' },
]

const YATRA = [5, 6, 9, 10]
// Start dates we accept for temple trips (month-day). Update each year once the temple committees announce the dates.
export const YATRA_WINDOW = { from: '05-15', to: '10-15', text: '15 May to 15 October' }
const YATRA_INCLUDES = ['Shared vehicle from Haridwar', 'Stay on twin sharing', 'Breakfast and dinner', 'Help with yatra registration', 'Trip leader']
const YATRA_EXCLUDES = ['Pony, palki or helicopter', 'Lunch and snacks', 'Special puja fees']
const TREK_INCLUDES = ['Trek leader and local guide', 'Tents and sleeping bags', 'All meals on the trek', 'Permits and forest fees', 'First-aid kit and oxygen']
const TREK_EXCLUDES = ['Personal trekking gear', 'Travel insurance', 'Porter for your own bag']
const HOTEL_INCLUDES = ['Hotel on twin sharing', 'Daily breakfast', 'Local sightseeing by car', 'Station or airport pickup in Dehradun or Kathgodam']
const HOTEL_EXCLUDES = ['Lunch and dinner', 'Entry tickets and activities', 'Train or air fare']

export const PACKAGES = [
  {
    id: 'char-dham-classic', kind: 'chardham', name: 'Char Dham Yatra', photo: 'badrinath', gallery: ['yamunotri', 'gangotri', 'kedarnath'],
    price: 24900, start: 'Haridwar', months: YATRA, level: 'Moderate', high: 3583,
    about: 'All four dhams in the traditional order, west to east: Yamunotri, Gangotri, Kedarnath, Badrinath.',
    days: ['Haridwar to Barkot by road', 'Yamunotri darshan: walk about 6 km each way from Janki Chatti', 'Barkot to Uttarkashi', 'Gangotri darshan and back to Uttarkashi', 'Uttarkashi to Guptkashi', 'Walk from Gaurikund to Kedarnath, about 16 km', 'Morning darshan, walk down to Guptkashi', 'Guptkashi to Badrinath, evening darshan', 'Mana village, then drive to Rudraprayag', 'Devprayag stop and return to Haridwar'],
    includes: YATRA_INCLUDES, excludes: YATRA_EXCLUDES,
  },
  {
    id: 'char-dham-relaxed', kind: 'chardham', name: 'Char Dham at an easy pace', photo: 'gangotri', gallery: ['gangotri-river', 'badrinath-steps', 'kedarnath-temple'],
    price: 34500, start: 'Haridwar', months: YATRA, level: 'Moderate', high: 3583,
    about: 'The same four temples with two rest days and shorter drives. Made for parents and first-time yatris.',
    days: ['Haridwar to Mussoorie', 'Mussoorie to Barkot', 'Yamunotri darshan from Janki Chatti', 'Barkot to Uttarkashi', 'Gangotri darshan, night at Harsil', 'Harsil to Uttarkashi, rest', 'Uttarkashi to Guptkashi', 'Gaurikund to Kedarnath on foot or by pony', 'Darshan and return to Guptkashi', 'Rest day at Guptkashi, Ukhimath temple', 'Guptkashi to Badrinath', 'Mana village, drive to Rudraprayag', 'Return to Haridwar'],
    includes: YATRA_INCLUDES, excludes: YATRA_EXCLUDES,
  },
  {
    id: 'do-dham', kind: 'chardham', name: 'Kedarnath and Badrinath', photo: 'badrinath-steps', gallery: ['kedarnath-temple', 'badrinath', 'kedarnath-peaks'],
    price: 15900, start: 'Haridwar', months: YATRA, level: 'Moderate', high: 3583,
    about: 'Two dhams in under a week, with a night beside each temple.',
    days: ['Haridwar to Guptkashi', 'Walk from Gaurikund to Kedarnath', 'Morning darshan, return to Guptkashi', 'Guptkashi to Badrinath through Joshimath', 'Mana village, drive to Rudraprayag', 'Return to Haridwar'],
    includes: YATRA_INCLUDES, excludes: YATRA_EXCLUDES,
  },
  {
    id: 'yamunotri-gangotri', kind: 'chardham', name: 'Yamunotri and Gangotri', photo: 'yamunotri', gallery: ['gangotri', 'gangotri-river'],
    price: 12900, start: 'Haridwar', months: YATRA, level: 'Easy', high: 3293,
    about: 'The sources of the Yamuna and the Ganga, with quiet nights at Barkot and Uttarkashi.',
    days: ['Haridwar to Barkot', 'Yamunotri darshan from Janki Chatti', 'Barkot to Uttarkashi', 'Gangotri darshan, back to Uttarkashi', 'Return to Haridwar'],
    includes: YATRA_INCLUDES, excludes: YATRA_EXCLUDES,
  },
  {
    id: 'kedarnath-yatra', kind: 'kedarnath', name: 'Kedarnath Yatra', photo: 'kedarnath', gallery: ['kedarnath-temple', 'kedarnath-peaks'],
    price: 9900, start: 'Haridwar', months: YATRA, level: 'Moderate', high: 3583,
    about: 'Walk up from Gaurikund, sleep near the temple and be in line for the first darshan of the day.',
    days: ['Haridwar to Guptkashi by road', 'Walk from Gaurikund to Kedarnath, about 16 km', 'Morning darshan and Bhairavnath temple, walk down', 'Return to Haridwar'],
    includes: YATRA_INCLUDES, excludes: YATRA_EXCLUDES,
  },
  {
    id: 'kedarnath-camp', kind: 'kedarnath', name: 'Kedarnath with a tent stay', photo: 'kedarnath-peaks', gallery: ['kedarnath', 'kedarnath-temple'],
    price: 7900, start: 'Guptkashi', months: YATRA, level: 'Moderate', high: 3583,
    about: 'A shorter, lower-cost Kedarnath trip for groups who are happy to sleep in shared tents.',
    days: ['Reach Guptkashi, briefing and rest', 'Walk from Gaurikund to Kedarnath, night in tents', 'Darshan, walk down and finish at Guptkashi'],
    includes: ['Shared tents with bedding', 'Dinner and breakfast', 'Shuttle to Gaurikund', 'Help with yatra registration'], excludes: ['Travel to Guptkashi', ...YATRA_EXCLUDES],
  },
  {
    id: 'kedarkantha', kind: 'trek', name: 'Kedarkantha winter trek', photo: 'kedarkantha', gallery: ['camp', 'harkidun'],
    price: 9500, start: 'Dehradun', months: [12, 1, 2, 3, 4], level: 'Easy to moderate', high: 3800,
    about: 'Snow camps, pine forest and a sunrise summit. A good first Himalayan trek.',
    days: ['Dehradun to Sankri by road', 'Sankri to Juda ka Talab', 'Juda ka Talab to Kedarkantha base', 'Summit at sunrise, down to Hargaon', 'Hargaon to Sankri', 'Return to Dehradun'],
    includes: TREK_INCLUDES, excludes: TREK_EXCLUDES,
  },
  {
    id: 'har-ki-dun', kind: 'trek', name: 'Har Ki Dun valley trek', photo: 'harkidun', gallery: ['kedarkantha', 'camp'],
    price: 11500, start: 'Dehradun', months: [4, 5, 6, 9, 10, 11], level: 'Moderate', high: 3566,
    about: 'A river walk past old wooden villages into a wide valley below Swargarohini.',
    days: ['Dehradun to Sankri', 'Drive to Taluka, walk to Osla', 'Osla to Har Ki Dun', 'Free day for Jaundhar glacier or Morinda Tal', 'Har Ki Dun to Osla', 'Osla to Sankri', 'Return to Dehradun'],
    includes: TREK_INCLUDES, excludes: TREK_EXCLUDES,
  },
  {
    id: 'valley-of-flowers', kind: 'trek', name: 'Valley of Flowers and Hemkund', photo: 'flowers', gallery: ['badrinath', 'auli'],
    price: 12900, start: 'Rishikesh', months: [7, 8, 9], level: 'Moderate', high: 4329,
    about: 'Monsoon meadows in bloom, then the steep climb to the lake and gurdwara at Hemkund Sahib.',
    days: ['Rishikesh to Govindghat', 'Walk to Ghangaria', 'Day in the Valley of Flowers', 'Hemkund Sahib and back to Ghangaria', 'Walk down, drive to Badrinath or Joshimath', 'Return to Rishikesh'],
    includes: TREK_INCLUDES, excludes: TREK_EXCLUDES,
  },
  {
    id: 'deoria-chandrashila', kind: 'trek', name: 'Deoria Tal and Chandrashila', photo: 'deoria', gallery: ['camp', 'kedarnath-peaks'],
    price: 7900, start: 'Rishikesh', months: [3, 4, 5, 10, 11, 12], level: 'Easy to moderate', high: 4000,
    about: 'A lake that mirrors Chaukhamba, the high Shiva temple at Tungnath and a wide summit view.',
    days: ['Rishikesh to Sari village', 'Walk to Deoria Tal, camp near the lake', 'Drive to Chopta, climb Tungnath and Chandrashila', 'Return to Rishikesh'],
    includes: TREK_INCLUDES, excludes: TREK_EXCLUDES,
  },
  {
    id: 'sankri-camp', kind: 'camp', name: 'Sankri mountain camp', photo: 'camp', gallery: ['kedarkantha', 'harkidun'],
    price: 5400, start: 'Dehradun', months: [3, 4, 5, 6, 10, 11, 12], level: 'Easy', high: 2700,
    about: 'Two nights in tents above Sankri, with a bonfire, short forest walks and no summit to chase.',
    days: ['Dehradun to Sankri, walk to camp', 'Forest walk to Juda ka Talab and back', 'Breakfast, village walk, return to Dehradun'],
    includes: ['Tents and sleeping bags', 'All meals at camp', 'Bonfire where allowed', 'Local guide', 'Shared vehicle'], excludes: TREK_EXCLUDES,
  },
  {
    id: 'rishikesh-camp', kind: 'camp', name: 'Rishikesh river camp and rafting', photo: 'rishikesh', gallery: ['aarti'],
    price: 2900, start: 'Rishikesh', months: [1, 2, 3, 4, 5, 6, 10, 11, 12], level: 'Easy', high: 400,
    about: 'One night at a camp near the Ganga and a guided raft run down to Rishikesh.',
    days: ['Reach camp by noon, river walk, bonfire and dinner', 'Guided rafting to Rishikesh, trip ends by afternoon'],
    includes: ['Tent on twin sharing', 'All meals at camp', 'Rafting with guide and safety gear'], excludes: ['Travel to Rishikesh', 'Rafting video', 'Personal expenses'],
  },
  {
    id: 'auli-stay', kind: 'hotel', name: 'Auli snow holiday', photo: 'auli', gallery: ['badrinath-steps', 'flowers'],
    price: 13900, start: 'Haridwar', months: [12, 1, 2, 3], level: 'Easy', high: 2800,
    about: 'Two nights by the ski slopes, with peak views and time for a first ski lesson.',
    days: ['Haridwar to Joshimath', 'Up to Auli, afternoon on the slopes', 'Free day: ski lesson or Gorson meadow walk', 'Joshimath to Haridwar'],
    includes: HOTEL_INCLUDES.slice(0, 3).concat('Vehicle from Haridwar'), excludes: HOTEL_EXCLUDES,
  },
  {
    id: 'nainital-stay', kind: 'hotel', name: 'Nainital lake stay', photo: 'nainital', gallery: ['mussoorie'],
    price: 8500, start: 'Kathgodam', months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], level: 'Easy', high: 2084,
    about: 'A hotel close to the lake, a day of boating and viewpoints, and a loop to Bhimtal.',
    days: ['Kathgodam to Nainital, evening on Mall Road', 'Boating, Naina Devi temple and Snow View', 'Bhimtal and Sattal, drop at Kathgodam'],
    includes: HOTEL_INCLUDES, excludes: HOTEL_EXCLUDES,
  },
  {
    id: 'mussoorie-stay', kind: 'hotel', name: 'Mussoorie and Landour stay', photo: 'mussoorie', gallery: ['rishikesh'],
    price: 7900, start: 'Dehradun', months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], level: 'Easy', high: 2005,
    about: 'Hill-town hotel, a slow walk around Landour and an easy drive back to Dehradun.',
    days: ['Dehradun to Mussoorie, Camel’s Back Road', 'Landour walk, Lal Tibba and Kempty Falls', 'Breakfast and drop at Dehradun'],
    includes: HOTEL_INCLUDES, excludes: HOTEL_EXCLUDES,
  },
  {
    id: 'haridwar-rishikesh', kind: 'hotel', name: 'Haridwar and Rishikesh stay', photo: 'aarti', gallery: ['rishikesh'],
    price: 6900, start: 'Haridwar', months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], level: 'Easy', high: 400,
    about: 'Evening aarti at Har Ki Pauri, a night by the Ganga in Rishikesh and time for the ghats.',
    days: ['Reach Haridwar, evening Ganga aarti', 'Drive to Rishikesh, bridges and ashrams', 'Morning at the ghat, drop at Haridwar'],
    includes: HOTEL_INCLUDES.slice(0, 3).concat('Haridwar station pickup'), excludes: HOTEL_EXCLUDES,
  },
]

export const DHAMS = [
  { name: 'Yamunotri', photo: 'yamunotri', height: 'about 3,290 m', deity: 'Goddess Yamuna', reach: 'Walk about 6 km from Janki Chatti', pkg: 'yamunotri-gangotri' },
  { name: 'Gangotri', photo: 'gangotri', height: 'about 3,100 m', deity: 'Goddess Ganga', reach: 'Road goes up to the town', pkg: 'yamunotri-gangotri' },
  { name: 'Kedarnath', photo: 'kedarnath-temple', height: '3,583 m', deity: 'Shiva', reach: 'Walk about 16 km from Gaurikund', pkg: 'kedarnath-yatra' },
  { name: 'Badrinath', photo: 'badrinath', height: 'about 3,100 m', deity: 'Vishnu', reach: 'Road goes up to the town', pkg: 'do-dham' },
]
