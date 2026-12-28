// ===== Concept Guides: What It Is, Why It's Useful & Real-Life Examples =====
// Covers Math, Science, Reading, and Languages in kid-friendly language for ages 6 & 8.

const CONCEPT_GUIDES = {
  math: [
    {
      id: 'bonds', icon: '🔗', title: 'Number Bonds',
      what: 'A number bond shows how one big number (the whole) splits into two smaller numbers (the parts), like 10 = 6 + 4.',
      why: 'Once you know number bonds by heart, adding and subtracting in your head becomes super fast — no counting on fingers every time!',
      example: 'You have 10 stickers and give 3 to your sister. Because you know 3 and 7 bond to make 10, you immediately know you have 7 left!'
    },
    {
      id: 'addition', icon: '➕', title: 'Visual Addition',
      what: 'Addition means putting two or more groups together to find out how many you have in total.',
      why: 'It helps you keep score in games, count snacks, save money, and combine things fairly.',
      example: 'At a lemonade stand, you earn 24 coins in the morning and 13 coins after lunch. Adding them (24 + 13 = 37) tells you your total!'
    },
    {
      id: 'subtraction', icon: '➖', title: 'Visual Subtraction (1–100)',
      what: 'Subtraction means taking away from a group or finding the difference between two numbers.',
      why: 'You use it every time you spend money, share toys, eat snacks, or measure how much farther you need to go.',
      example: 'A book costs 65 coins and you hand the cashier 100 coins. Subtracting 100 − 65 = 35 tells you how much change you should get back!'
    },
    {
      id: 'multiplication', icon: '✖️', title: 'Multiplication (1–10)',
      what: 'Multiplication is super-fast repeated addition — equal rows or equal groups added together (like 3 × 4 = 4 + 4 + 4).',
      why: 'Instead of counting huge piles one by one, multiplication lets you find totals in seconds.',
      example: 'You invite 6 friends to a party and each friend gets 4 cupcakes. Instead of counting 24 cupcakes one by one, 6 × 4 = 24 instantly!'
    },
    {
      id: 'division', icon: '➗', title: 'Division (÷1 to ÷10)',
      what: 'Division means splitting a total into equal groups so everyone gets the exact same fair share.',
      why: 'It helps you share snacks, split teams evenly, and organize things neatly without leaving anyone out.',
      example: 'There are 20 strawberries and 4 bowls. Dividing 20 ÷ 4 = 5 guarantees every bowl gets 5 strawberries fairly!'
    },
    {
      id: 'oddEven', icon: '👯', title: 'Odd & Even Numbers',
      what: 'Even numbers (0, 2, 4, 6, 8…) can be split into perfect pairs with zero left over. Odd numbers (1, 3, 5, 7, 9…) always have 1 left alone.',
      why: 'Knowing odd vs. even helps you spot patterns, pair up partners, and tell quickly if something splits evenly between two people.',
      example: 'When grabbing socks or shoes, you need an EVEN number so every foot has a match. If you have 7 socks, 1 lonely sock has no pair!'
    },
    {
      id: 'prime', icon: '💎', title: 'Prime & Composite Numbers',
      what: 'A prime number (like 2, 3, 5, 7, 11) is greater than 1 and can only make ONE rectangle: 1 × itself. A composite number (like 6 or 12) can make extra rectangles.',
      why: 'Prime numbers are the building blocks of all math numbers — like LEGO bricks — and computers even use huge primes to keep passwords and messages safe!',
      example: 'You want to arrange 12 chairs into neat equal rows: you can do 3×4 or 2×6. If you have 7 chairs, you can only put them in 1 long line of 7!'
    },
    {
      id: 'placeValue', icon: '🧱', title: 'Place Value (Tens & Ones)',
      what: 'Every digit has a value depending on where it sits. In 47, the 4 means 4 tens (40) and the 7 means 7 ones.',
      why: 'It makes reading big numbers, comparing prices, and adding/subtracting with regrouping easy to picture.',
      example: 'A game costs 58 coins: you can pay with 5 stacks of ten coins and 8 single coins instead of counting 58 loose coins!'
    },
    {
      id: 'compare', icon: '🐊', title: 'Comparing (>  <  =)',
      what: 'Comparing tells us if one number is greater than (>), less than (<), or equal to (=) another.',
      why: 'It helps you make smart choices when comparing prices, distances, times, and scores.',
      example: 'Toy A costs 29 coins and Toy B costs 45 coins. Since 29 < 45, Toy A is the better deal if you want to save money!'
    },
    {
      id: 'patterns', icon: '🧩', title: 'Number Patterns & Skip Counting',
      what: 'A pattern follows a steady rule (like +2, +5, or +10 each step).',
      why: 'Patterns help your brain predict what comes next and get you ready for multiplication tables and counting money.',
      example: 'Counting nickels (5¢, 10¢, 15¢, 20¢) or clock minutes around a watch (5, 10, 15, 20…) uses skip counting by 5s!'
    },
    {
      id: 'shapes', icon: '🔷', title: 'Shapes & Geometry',
      what: 'Geometry studies flat shapes (circles, triangles, hexagons) and their sides and corners.',
      why: 'Everything built around us — houses, bridges, wheels, and art — is made from shapes working together.',
      example: 'Wheels are circles so bikes roll smoothly, roofs use triangles because they are super strong, and honeycombs use hexagons to fit with zero gaps!'
    },
    {
      id: 'time', icon: '🕒', title: 'Telling Time',
      what: 'A clock measures hours (short hand) and minutes (long hand) passing during the day.',
      why: 'Telling time helps you know when school starts, when dinner is ready, and how long you get to play.',
      example: 'Your soccer game starts at 3:30. Looking at the clock shows when it is 3:00 so you have 30 minutes to put on your cleats!'
    },
    {
      id: 'wordProblems', icon: '📖', title: 'Word Problems',
      what: 'Word problems turn everyday stories into math clues so you decide whether to add, subtract, multiply, or divide.',
      why: 'Real life never prints a worksheet — problems come wrapped inside stories and questions!',
      example: 'Deciding how many slices of pizza to order when 5 friends each want 2 slices is a real-world word problem (5 × 2 = 10 slices)!'
    },
    {
      id: 'counting', icon: '🔢', title: 'Counting',
      what: 'Counting matches one number word to each object, one at a time, to find how many there are.',
      why: 'Counting is the very first superpower of math — every other math skill grows on top of it.',
      example: 'Checking that all 12 crayons are back inside the box before putting them away uses careful counting!'
    },
  ],

  science: [
    {
      id: 'animals', icon: '🦁', title: 'Animals & Habitats',
      what: 'Animals are living creatures grouped into mammals, birds, fish, reptiles, insects, and more — each adapted to its home (habitat).',
      why: 'Learning about animals teaches us how to care for pets, protect wild nature, and understand how all living things depend on each other.',
      example: 'When you see a bee on a flower, you know not to swat it — it is carrying pollen so apples, berries, and flowers can grow!'
    },
    {
      id: 'body', icon: '🫀', title: 'My Body & Health',
      what: 'Your body works like an amazing team: your brain thinks, your heart pumps blood, your lungs breathe, and your bones hold you up.',
      why: 'Understanding how your body works helps you stay strong, fight germs, eat smart foods, and sleep well.',
      example: 'When you run fast and feel your heart beating quickly, you know it is pumping extra oxygen to your muscles to keep you moving!'
    },
    {
      id: 'plants', icon: '🌱', title: 'Plants & Growing',
      what: 'Plants use sunlight, water, air, and soil to make their own food (photosynthesis) and release fresh oxygen for us to breathe.',
      why: 'Plants give us fruits, vegetables, shade, wood, and clean air — we could not live on Earth without them!',
      example: 'Watering a potted tomato plant on a sunny window sill and watching its roots drink helps you grow real food at home!'
    },
    {
      id: 'space', icon: '🚀', title: 'Space & Solar System',
      what: 'Earth is one of 8 planets orbiting our closest star, the Sun. Earth spinning gives us day and night!',
      why: 'Space science explains seasons, eclipses, satellites, GPS maps, and helps us understand how special our planet Earth is.',
      example: 'When you see the bright Moon at night, you are watching sunlight bouncing off the Moon’s rocky surface like a giant mirror!'
    },
    {
      id: 'weather', icon: '⛅', title: 'Weather & Seasons',
      what: 'Weather is what the air and sky are doing right now — sunny, rainy, windy, snowy, hot, or cold — changing through 4 seasons.',
      why: 'Reading weather clues helps you stay safe, dry, and comfortable every single day.',
      example: 'Checking a thermometer and spotting dark rain clouds before leaving for school tells you to grab a jacket and an umbrella!'
    },
    {
      id: 'matter', icon: '🧪', title: 'Science Lab (Matter & Forces)',
      what: 'Everything around us is a solid, liquid, or gas, and invisible forces like gravity and magnetism push and pull on things.',
      why: 'Understanding matter and forces explains cooking, building toys, floating boats, and making music.',
      example: 'When water boils on the stove into steam, or ice cubes melt in juice, you are watching matter change state right in your kitchen!'
    },
  ],

  reading: [
    {
      id: 'phonics', icon: '🔤', title: 'Phonics & Letter Sounds',
      what: 'Phonics connects written letters and blends (like sh, ch, th, st, magic E) to the exact sounds we hear and speak.',
      why: 'Once you know letter sounds, you can decode and read thousands of brand-new words all by yourself!',
      example: 'Seeing the sign “STOP” or sounding out “sh-a-r-k” on an aquarium tank lets you read new places without asking an adult.'
    },
    {
      id: 'sight', icon: '👀', title: 'Sight Words',
      what: 'Sight words (like “the”, “because”, “friend”, “where”) appear in almost every sentence and don’t always follow simple sounding-out rules.',
      why: 'Recognizing them in a blink makes reading smoother and faster so you can enjoy the story instead of pausing on every word.',
      example: 'When reading a bedtime book, knowing “the”, “and”, “said”, and “because” instantly lets you glide through full sentences!'
    },
    {
      id: 'rhyme', icon: '🎵', title: 'Rhyming Words',
      what: 'Rhyming words end with the exact same sound (like cat/hat, star/car, moon/spoon).',
      why: 'Listening for rhymes builds ear skills for spelling word families, writing poems, and enjoying songs.',
      example: 'When you can spell “light”, rhyming helps you immediately read and spell “night”, “bright”, “sight”, and “flight”!'
    },
    {
      id: 'spell', icon: '✏️', title: 'Build a Word (Spelling)',
      what: 'Spelling puts letters and vowel teams (like oa, ai, ee) in the right order so everyone understands what you write.',
      why: 'Good spelling lets you write birthday cards, stories, grocery lists, and messages others can read clearly.',
      example: 'Writing a note to Mom saying “Can we go by boat?” uses vowel team “oa” so she knows you didn’t mean “boot” or “bat”!'
    },
    {
      id: 'stories', icon: '📖', title: 'Short Stories & Comprehension',
      what: 'Comprehension means understanding what you read — who is in the story, where it happens, and why things happen.',
      why: 'Reading isn’t just saying words aloud — it is unlocking adventures, instructions, and ideas from pages!',
      example: 'Following the directions on a LEGO manual, a baking recipe, or a chapter book requires reading comprehension!'
    },
  ],

  languages: [
    {
      id: 'fr', icon: '🇫🇷', title: 'French (Français)',
      what: 'French is a musical language spoken in France, Canada, Belgium, Switzerland, and across Africa and the Caribbean.',
      why: 'Learning French connects you to over 300 million speakers and helps you learn many English words that came from French!',
      example: 'Saying “Bonjour !” and “Merci” politely at a bakery or greeting a French-speaking classmate makes an instant new friend.'
    },
    {
      id: 'es', icon: '🇪🇸', title: 'Spanish (Español)',
      what: 'Spanish is spoken by over 500 million people across Spain, Mexico, Central and South America, and the United States.',
      why: 'It is one of the most useful languages in the world for travel, music, friendships, and future jobs.',
      example: 'Ordering “una manzana” (an apple) or counting “uno, dos, tres” when playing soccer with Spanish-speaking friends!'
    },
    {
      id: 'it', icon: '🇮🇹', title: 'Italian (Italiano)',
      what: 'Italian is the warm, expressive language of Italy — home to famous food, music, art, and inventions.',
      why: 'Many words in music (piano, forte) and food (gelato, pizza, pasta) come straight from Italian!',
      example: 'Saying “Grazie!” and asking for “gelato” at an ice-cream shop or recognizing “Ciao!” in Italian cartoons and songs.'
    },
    {
      id: 'de', icon: '🇩🇪', title: 'German (Deutsch)',
      what: 'German is spoken in Germany, Austria, and Switzerland, and shares deep family roots with English (Apple / Apfel, Water / Wasser).',
      why: 'Spotting word cousins makes both English and German easier, and Germany is famous for science, books, and engineering!',
      example: 'Notice how “Hund” sounds like “hound” and “Milch” sounds like “milk” — great for building language detective skills!'
    },
    {
      id: 'why-multi', icon: '🧠', title: 'Why Learning Languages Early Is a Superpower',
      what: 'Young brains ages 6–8 absorb new sounds, accents, and words more naturally than adults!',
      why: 'Speaking more than one language strengthens memory, focus, creativity, and empathy for other cultures.',
      example: 'When traveling on vacation, reading menus, signs, or saying “Please / Thank you” in the local language brings huge smiles!'
    },
  ],
  geography: [
    {
      id: 'geo-universe', icon: '🌌', title: 'The Universe & Galaxies', grade: '3–6',
      what: 'The Universe contains everything — billions of galaxies, stars, planets, light, and space itself — expanding since the Big Bang ~13.8 billion years ago.',
      why: 'It puts our home planet in perspective and sparks curiosity about physics, astronomy, and space exploration.',
      example: 'Looking up at the glowing Milky Way band on a dark camping night shows billions of stars in our own galaxy.'
    },
    {
      id: 'geo-solar', icon: '🪐', title: 'The Solar System', grade: '1–2',
      what: 'Our Solar System includes the Sun, 8 orbiting planets (Mercury to Neptune), moons, dwarf planets, asteroids, and comets.',
      why: 'It explains Earth’s day/night cycle, seasons, eclipses, ocean tides, and why Earth supports life.',
      example: 'Watching a lunar eclipse or seeing Jupiter’s bright dot in the night sky connects you directly to planetary orbits!'
    },
    {
      id: 'geo-earth', icon: '🌍', title: 'Planet Earth’s Systems', grade: '1–2',
      what: 'Earth has 4 rocky/iron layers, tectonic plates, 7 continents, 5 oceans, a protective atmosphere, water cycle, and diverse biomes.',
      why: 'Knowing how Earth works helps communities prepare for weather, protect clean water, and care for forests and wildlife.',
      example: 'Rain falling on your roof came from ocean evaporation and clouds — the water cycle happening right outside your window!'
    },
    {
      id: 'geo-capitals', icon: '🗺️', title: 'Countries & Capital Cities', grade: '1–2',
      what: 'Countries are sovereign regions with their own governments, and capital cities serve as the seat of national leadership and laws.',
      why: 'Maps, countries, and capitals help you understand world news, travel, sports tournaments, and pen pals.',
      example: 'Checking a globe to find Brasília (Brazil), Abuja (Nigeria), Ottawa (Canada), or Tokyo (Japan) brings world stories to life.'
    },
    {
      id: 'geo-economy', icon: '🏙️', title: 'Global Economic Cities', grade: '3–6',
      what: 'Economic cities (like New York, London, Tokyo, Singapore, Lagos, Frankfurt, and São Paulo) specialize in trade, ports, banking, and innovation.',
      why: 'Sometimes a country’s biggest economic hub is different from its capital — understanding both explains how the world economy runs.',
      example: 'Your phone’s parts may be designed in San Francisco, manufactured in East Asia, and shipped through Singapore!'
    },
  ],
  history: [
    {
      id: 'hist-humanity', icon: '🏺', title: 'The Story of Humanity', grade: '1–2',
      what: 'History traces humanity from early migrations out of Africa through farming, writing, ancient civilizations, golden ages of science, industry, and the digital world.',
      why: 'Studying the past helps us appreciate how knowledge grew step by step — and make wiser choices for the future.',
      example: 'The numbers 0–9 you write in math today traveled from ancient India through the Islamic Golden Age to Europe and the world!'
    },
    {
      id: 'hist-nations', icon: '🏛️', title: 'Nations, Rights & Cooperation', grade: '3–6',
      what: 'Over centuries, societies formed city-states, kingdoms, republics, constitutions, and international bodies like the United Nations.',
      why: 'It teaches how fair laws, voting, diplomacy, and teamwork keep communities peaceful and thriving.',
      example: 'Student councils and classroom agreements work like mini-constitutions that help everyone share voices fairly.'
    },
    {
      id: 'hist-culture', icon: '🎭', title: 'Culture & Traditions', grade: '1–2',
      what: 'Culture includes language, music, art, food, clothing, festivals, storytelling, and inventions passed across generations.',
      why: 'Celebrating traditions helps families stay connected to their roots while sharing beauty with neighbors.',
      example: 'Enjoying tacos, ramen, pasta, jollof rice, or croissants is tasting history and geography on one plate!'
    },
    {
      id: 'hist-diversity', icon: '🤝', title: 'Diversity & Shared Humanity', grade: '1–2',
      what: 'All humans share over 99.9% of our DNA while speaking 7,000+ languages and expressing life in rich, creative ways.',
      why: 'Respecting different perspectives builds empathy, kindness, and stronger teams in school and life.',
      example: 'Group projects shine brightest when classmates bring different strengths, languages, and ideas together.'
    },
    {
      id: 'hist-heritage', icon: '🗿', title: 'Population & World Heritage', grade: '3–6',
      what: 'Human population grew from ~5M in 10,000 BCE to ~8.2B today, leaving cherished landmarks like Giza, Machu Picchu, the Great Wall, and Great Zimbabwe.',
      why: 'Heritage sites protect irreplaceable human memory and natural wonders for every future generation.',
      example: 'Visiting a local museum, national park, or historic library helps keep your own community’s heritage alive!'
    },
  ],
};
