// ===== Science question bank =====
// lvl 1 = great for age 6, lvl 2 = a bit harder (age 8). Answer is always choices[0]; choices get shuffled.

const SCIENCE_TOPICS = [
  {
    id: 'animals', name: 'Animals', icon: '🦁', questions: [
      { lvl: 1, e: '🐄', q: 'What sound does a cow make?', c: ['Moo', 'Woof', 'Quack', 'Meow'], fact: 'Cows moo to talk to their friends and babies!' },
      { lvl: 1, e: '🐸', q: 'Where does a frog like to live?', c: ['Near a pond', 'In the desert', 'On the moon', 'In a cloud'], fact: 'Frogs need water — they start life as tadpoles in ponds!' },
      { lvl: 1, e: '🐦', q: 'What covers a bird’s body?', c: ['Feathers', 'Fur', 'Scales', 'Shells'], fact: 'Feathers keep birds warm and help them fly.' },
      { lvl: 1, e: '🐟', q: 'What do fish use to breathe underwater?', c: ['Gills', 'Noses', 'Ears', 'Fins'], fact: 'Gills take oxygen out of the water.' },
      { lvl: 1, e: '🐣', q: 'What do baby chickens hatch from?', c: ['Eggs', 'Flowers', 'Rocks', 'Leaves'], fact: 'A chick grows inside an egg for about 21 days!' },
      { lvl: 1, e: '🕷️', q: 'How many legs does a spider have?', c: ['8', '6', '4', '10'], fact: 'Spiders have 8 legs. Insects have 6!' },
      { lvl: 1, e: '🐻', q: 'What do bears do in winter?', c: ['Hibernate (long sleep)', 'Go swimming', 'Build snowmen', 'Fly south'], fact: 'Many bears sleep through the cold winter in a cozy den.' },
      { lvl: 2, e: '🦋', q: 'What is a baby butterfly called?', c: ['Caterpillar', 'Tadpole', 'Cub', 'Kitten'], fact: 'A caterpillar makes a chrysalis and turns into a butterfly!' },
      { lvl: 2, e: '🐋', q: 'A whale is a…', c: ['Mammal', 'Fish', 'Reptile', 'Bird'], fact: 'Whales breathe air and feed their babies milk, just like us!' },
      { lvl: 2, e: '🦎', q: 'Which animal is a reptile?', c: ['Lizard', 'Dog', 'Eagle', 'Frog'], fact: 'Reptiles have dry, scaly skin. Frogs are amphibians!' },
      { lvl: 2, e: '🦁', q: 'An animal that eats only meat is a…', c: ['Carnivore', 'Herbivore', 'Omnivore', 'Dinosaur'], fact: 'Lions are carnivores. Cows are herbivores — they eat plants!' },
      { lvl: 2, e: '🐪', q: 'What does a camel store in its hump?', c: ['Fat', 'Water', 'Sand', 'Babies'], fact: 'The fat in a camel’s hump gives it energy when there’s no food.' },
      { lvl: 2, e: '🐝', q: 'What do bees make from flower nectar?', c: ['Honey', 'Milk', 'Silk', 'Wax crayons'], fact: 'Bees also help flowers make seeds by carrying pollen!' },
      { lvl: 1, e: '🐧', q: 'Which bird cannot fly but is a great swimmer?', c: ['Penguin', 'Eagle', 'Sparrow', 'Owl'], fact: 'Penguins use their wings like flippers underwater!' },
      { lvl: 1, e: '🦒', q: 'Which animal has the longest neck?', c: ['Giraffe', 'Elephant', 'Cat', 'Rabbit'], fact: 'A giraffe’s long neck helps it reach leaves high up in trees!' },
      { lvl: 2, e: '🐢', q: 'What protects a turtle’s soft body?', c: ['A hard shell', 'Sharp teeth', 'Feathers', 'Big ears'], fact: 'A turtle’s shell is actually connected to its skeleton!' },
      { lvl: 2, e: '🐙', q: 'How many arms does an octopus have?', c: ['8', '6', '4', '12'], fact: 'Octopuses also have three hearts and blue blood!' },
    ]
  },
  {
    id: 'body', name: 'My Body', icon: '🫀', questions: [
      { lvl: 1, e: '👃', q: 'Which part of your body do you smell with?', c: ['Nose', 'Ears', 'Elbow', 'Knees'], fact: 'Your nose can smell over 1 trillion different smells!' },
      { lvl: 1, e: '👀', q: 'Which body part helps you see?', c: ['Eyes', 'Tongue', 'Toes', 'Hair'], fact: 'You blink about 15 times every minute.' },
      { lvl: 1, e: '🦷', q: 'How often should you brush your teeth?', c: ['Twice a day', 'Once a year', 'Never', 'Only on birthdays'], fact: 'Brushing morning and night keeps sugar bugs away!' },
      { lvl: 1, e: '🧼', q: 'Why do we wash our hands?', c: ['To wash away germs', 'To make them bigger', 'To change their color', 'To make them sticky'], fact: 'Wash for 20 seconds — about as long as singing “Happy Birthday” twice!' },
      { lvl: 1, e: '👅', q: 'What do you taste with?', c: ['Tongue', 'Nose', 'Fingers', 'Ears'], fact: 'Your tongue has thousands of tiny taste buds.' },
      { lvl: 2, e: '❤️', q: 'What does your heart do?', c: ['Pumps blood', 'Helps you think', 'Digests food', 'Makes you see'], fact: 'Your heart beats about 100,000 times every day!' },
      { lvl: 2, e: '🧠', q: 'Which organ helps you think and remember?', c: ['Brain', 'Stomach', 'Lungs', 'Heart'], fact: 'Your brain sends messages through your whole body super fast.' },
      { lvl: 2, e: '🫁', q: 'What do your lungs help you do?', c: ['Breathe', 'Walk', 'Hear', 'Taste'], fact: 'Your lungs take in oxygen from the air.' },
      { lvl: 2, e: '🦴', q: 'What holds your body up and protects your insides?', c: ['Skeleton (bones)', 'Hair', 'Skin', 'Nails'], fact: 'Grown-ups have 206 bones. Babies have about 300!' },
      { lvl: 2, e: '🥦', q: 'Which food helps your body grow strong?', c: ['Vegetables', 'Candy', 'Soda', 'Chips'], fact: 'Veggies have vitamins that help you grow and stay healthy.' },
      { lvl: 1, e: '👂', q: 'Which body part helps you hear music?', c: ['Ears', 'Eyes', 'Nose', 'Knees'], fact: 'Sound waves travel into your ears to your brain!' },
      { lvl: 1, e: '😴', q: 'Why does your body need sleep every night?', c: ['To rest and grow', 'To get hungry', 'To lose hair', 'To turn blue'], fact: 'Kids ages 6–8 need about 9 to 12 hours of sleep each night!' },
      { lvl: 2, e: '💧', q: 'Which drink is best for keeping your body hydrated?', c: ['Water', 'Soda', 'Syrup', 'Vinegar'], fact: 'More than half of your body is made of water!' },
      { lvl: 2, e: '🩸', q: 'What covers and protects the outside of your whole body?', c: ['Skin', 'Bones', 'Hair only', 'Teeth'], fact: 'Your skin is the largest organ on your body!' },
    ]
  },
  {
    id: 'plants', name: 'Plants', icon: '🌱', questions: [
      { lvl: 1, e: '🌻', q: 'What do plants need to grow?', c: ['Water and sunlight', 'Candy and toys', 'Ice cream', 'Darkness only'], fact: 'Plants also need air and soil to grow big!' },
      { lvl: 1, e: '🌳', q: 'Which part of a plant grows under the ground?', c: ['Roots', 'Flowers', 'Leaves', 'Fruit'], fact: 'Roots drink up water and hold the plant in place.' },
      { lvl: 1, e: '🍎', q: 'Where do apples grow?', c: ['On trees', 'Under rocks', 'In the ocean', 'In the sky'], fact: 'An apple tree can grow hundreds of apples each year!' },
      { lvl: 1, e: '🌰', q: 'What does a plant grow from?', c: ['A seed', 'A stone', 'A shoe', 'A spoon'], fact: 'A tiny seed can grow into a giant tree!' },
      { lvl: 1, e: '🍂', q: 'What happens to many leaves in autumn?', c: ['They change color and fall', 'They turn into birds', 'They grow bigger', 'They melt'], fact: 'Leaves turn red, orange and yellow before they fall.' },
      { lvl: 2, e: '🍃', q: 'Plants make their own food using sunlight. This is called…', c: ['Photosynthesis', 'Hibernation', 'Evaporation', 'Migration'], fact: 'Plants use sunlight, water and air to make sugar for food.' },
      { lvl: 2, e: '🌸', q: 'Which insect helps flowers by carrying pollen?', c: ['Bee', 'Ant', 'Mosquito', 'Beetle'], fact: 'Pollen helps flowers make seeds for new plants.' },
      { lvl: 2, e: '🌵', q: 'Where do cactuses usually grow?', c: ['Desert', 'Ocean', 'Arctic ice', 'Rainforest floor'], fact: 'Cactuses store water inside their thick stems.' },
      { lvl: 2, e: '🌿', q: 'What gas do plants give out that we breathe?', c: ['Oxygen', 'Smoke', 'Helium', 'Steam'], fact: 'Plants and trees help keep our air fresh!' },
      { lvl: 1, e: '🥕', q: 'Which part of a carrot plant do we eat?', c: ['The root', 'The flower', 'The leaf', 'The seed'], fact: 'Carrots, potatoes, and radishes grow underground!' },
      { lvl: 1, e: '🌼', q: 'Which part of a plant makes seeds and looks colorful?', c: ['Flower', 'Root', 'Bark', 'Trunk'], fact: 'Bright colors attract bees and butterflies to visit!' },
      { lvl: 2, e: '🌲', q: 'A tree that stays green all winter is called…', c: ['Evergreen', 'Deciduous', 'Cactus', 'Moss'], fact: 'Pine trees and fir trees keep their needle leaves all year.' },
      { lvl: 2, e: '💨', q: 'How do dandelion seeds travel to new places?', c: ['The wind blows them', 'They swim', 'They drive', 'They burrow'], fact: 'Each tiny dandelion seed has a fluffy parachute!' },
    ]
  },
  {
    id: 'space', name: 'Space', icon: '🚀', questions: [
      { lvl: 1, e: '☀️', q: 'What is the Sun?', c: ['A star', 'A planet', 'A moon', 'A cloud'], fact: 'The Sun is a giant ball of hot gas — the closest star to Earth!' },
      { lvl: 1, e: '🌍', q: 'What planet do we live on?', c: ['Earth', 'Mars', 'Jupiter', 'Saturn'], fact: 'Earth is the only planet we know that has life.' },
      { lvl: 1, e: '🌙', q: 'What shines in the night sky and goes around the Earth?', c: ['The Moon', 'A rainbow', 'The Sun', 'An airplane'], fact: 'The Moon doesn’t make its own light — it reflects the Sun’s light!' },
      { lvl: 1, e: '👩‍🚀', q: 'What do we call a person who travels to space?', c: ['Astronaut', 'Chef', 'Pilot', 'Farmer'], fact: 'Astronauts float in space because of very low gravity.' },
      { lvl: 2, e: '🪐', q: 'Which planet has big beautiful rings?', c: ['Saturn', 'Earth', 'Mercury', 'Mars'], fact: 'Saturn’s rings are made of ice and rock!' },
      { lvl: 2, e: '🔴', q: 'Which planet is called the Red Planet?', c: ['Mars', 'Venus', 'Neptune', 'Jupiter'], fact: 'Mars looks red because of rusty dust on its ground.' },
      { lvl: 2, e: '🪐', q: 'What is the biggest planet?', c: ['Jupiter', 'Earth', 'Mars', 'Mercury'], fact: 'More than 1,000 Earths could fit inside Jupiter!' },
      { lvl: 2, e: '🌞', q: 'How many planets are in our solar system?', c: ['8', '5', '12', '3'], fact: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune!' },
      { lvl: 2, e: '🌗', q: 'Why do we have day and night?', c: ['The Earth spins', 'The Sun turns off', 'Clouds cover the Sun', 'The Moon eats the Sun'], fact: 'Earth spins all the way around once every 24 hours.' },
      { lvl: 1, e: '✨', q: 'When is the best time to see stars?', c: ['At night', 'At noon', 'Inside a closet', 'During breakfast'], fact: 'Stars are always there, but the bright Sun hides them during the day!' },
      { lvl: 1, e: '🚀', q: 'What helps astronauts blast off into space?', c: ['A rocket', 'A bicycle', 'A boat', 'A balloon'], fact: 'Rockets carry powerful engines to escape Earth’s gravity!' },
      { lvl: 2, e: '🔥', q: 'Which planet is closest to the Sun?', c: ['Mercury', 'Neptune', 'Earth', 'Saturn'], fact: 'Mercury zooms around the Sun in just 88 Earth days!' },
      { lvl: 2, e: '🔭', q: 'What tool helps us see faraway planets and stars?', c: ['Telescope', 'Microscope', 'Spoon', 'Compass'], fact: 'Telescopes gather light from millions of miles away!' },
    ]
  },
  {
    id: 'weather', name: 'Weather', icon: '⛅', questions: [
      { lvl: 1, e: '🌧️', q: 'What falls from clouds when it rains?', c: ['Water drops', 'Sand', 'Leaves', 'Cookies'], fact: 'Rain comes from tiny water drops that join together in clouds.' },
      { lvl: 1, e: '❄️', q: 'What is snow made of?', c: ['Frozen water', 'Cotton', 'Sugar', 'Paper'], fact: 'No two snowflakes are exactly the same!' },
      { lvl: 1, e: '🌈', q: 'What do you need to see a rainbow?', c: ['Sun and rain', 'Only darkness', 'Snow and wind', 'A flashlight'], fact: 'Rainbows have 7 colors: red, orange, yellow, green, blue, indigo, violet.' },
      { lvl: 1, e: '☂️', q: 'What should you take outside on a rainy day?', c: ['Umbrella', 'Sunglasses only', 'Swimsuit', 'Sled'], fact: 'Raincoats and boots help keep you dry too!' },
      { lvl: 2, e: '🗓️', q: 'Which season comes after winter?', c: ['Spring', 'Summer', 'Autumn', 'Winter again'], fact: 'The 4 seasons are spring, summer, autumn (fall) and winter.' },
      { lvl: 2, e: '⚡', q: 'What do we hear after we see lightning?', c: ['Thunder', 'Music', 'Birds', 'Silence'], fact: 'Light travels faster than sound — that’s why thunder comes later!' },
      { lvl: 2, e: '🌡️', q: 'What tool measures how hot or cold it is?', c: ['Thermometer', 'Ruler', 'Clock', 'Magnet'], fact: 'Thermometers measure temperature in degrees.' },
      { lvl: 2, e: '💨', q: 'What do we call moving air?', c: ['Wind', 'Fog', 'Hail', 'Steam'], fact: 'Wind can turn windmills to make electricity!' },
      { lvl: 1, e: '☀️', q: 'What helps protect your eyes on a very sunny day?', c: ['Sunglasses', 'Mittens', 'Rain boots', 'A scarf'], fact: 'Never look directly at the bright Sun!' },
      { lvl: 1, e: '🌫️', q: 'What is a cloud that floats right down near the ground?', c: ['Fog', 'Snow', 'Thunder', 'Wind'], fact: 'Walking through fog is just like walking through a cloud!' },
      { lvl: 2, e: '🧊', q: 'What are hard balls of ice that fall during a storm?', c: ['Hail', 'Fog', 'Dew', 'Breeze'], fact: 'Strong winds toss frozen raindrops up and down inside storm clouds!' },
      { lvl: 2, e: '🍂', q: 'Which season comes right after summer?', c: ['Autumn (Fall)', 'Spring', 'Winter', 'Summer again'], fact: 'Days slowly get shorter and cooler in autumn.' },
    ]
  },
  {
    id: 'matter', name: 'Science Lab', icon: '🧪', questions: [
      { lvl: 1, e: '🧊', q: 'What happens to ice when it gets warm?', c: ['It melts into water', 'It gets bigger', 'It turns into wood', 'Nothing'], fact: 'Ice is just water that got really cold!' },
      { lvl: 1, e: '🧲', q: 'What does a magnet stick to?', c: ['Some metals', 'Paper', 'Wood', 'Plastic'], fact: 'Magnets pull on iron and steel things.' },
      { lvl: 1, e: '🪨', q: 'Will a heavy rock sink or float in water?', c: ['Sink', 'Float', 'Fly', 'Bounce'], fact: 'Things that are heavy for their size usually sink.' },
      { lvl: 1, e: '🔦', q: 'What makes a shadow?', c: ['Something blocking light', 'Rain', 'Loud sounds', 'Wind'], fact: 'Your shadow is longest in the morning and evening!' },
      { lvl: 2, e: '💧', q: 'Water, ice and steam: which one is a gas?', c: ['Steam', 'Ice', 'Water', 'None of them'], fact: 'The 3 states of matter are solid, liquid and gas.' },
      { lvl: 2, e: '🫖', q: 'What happens when water boils?', c: ['It turns into steam', 'It turns into ice', 'It turns into juice', 'It turns into sand'], fact: 'Water boils at 100°C (212°F).' },
      { lvl: 2, e: '🧱', q: 'A brick is a…', c: ['Solid', 'Liquid', 'Gas', 'Rainbow'], fact: 'Solids keep their shape. Liquids take the shape of their container.' },
      { lvl: 2, e: '🍎', q: 'What force makes an apple fall to the ground?', c: ['Gravity', 'Magnetism', 'Wind', 'Music'], fact: 'Gravity pulls everything toward the Earth.' },
      { lvl: 2, e: '🔊', q: 'Sound is made by things that…', c: ['Vibrate (shake)', 'Melt', 'Freeze', 'Glow'], fact: 'Touch your throat when you hum — you can feel it vibrate!' },
      { lvl: 1, e: '⛵', q: 'Will a wooden stick usually sink or float in water?', c: ['Float', 'Sink', 'Explode', 'Freeze'], fact: 'That is why old ships were built out of wood!' },
      { lvl: 1, e: '🔥', q: 'What happens when you rub your hands together fast?', c: ['They get warm', 'They freeze', 'They glow blue', 'They disappear'], fact: 'Rubbing creates friction, which makes heat!' },
      { lvl: 2, e: '🧃', q: 'Orange juice is a…', c: ['Liquid', 'Solid', 'Gas', 'Magnet'], fact: 'Liquids flow and take the shape of their cup!' },
      { lvl: 2, e: '⚡', q: 'What gives a flashlight energy to shine?', c: ['Batteries (electricity)', 'Water', 'Sand', 'Paper'], fact: 'Batteries store chemical energy and turn it into electricity!' },
    ]
  },
];

// ===== Languages =====
const LANGUAGES = [
  { id: 'fr', name: 'French', native: 'Français', voice: 'fr-FR', flag: 'fr', hello: 'Bonjour !' },
  { id: 'es', name: 'Spanish', native: 'Español', voice: 'es-ES', flag: 'es', hello: '¡Hola!' },
  { id: 'it', name: 'Italian', native: 'Italiano', voice: 'it-IT', flag: 'it', hello: 'Ciao!' },
  { id: 'de', name: 'German', native: 'Deutsch', voice: 'de-DE', flag: 'de', hello: 'Hallo!' },
];

// Each word: [emoji, english, french, spanish, italian, german]
const VOCAB = [
  {
    id: 'greetings', name: 'Hello!', icon: '👋', words: [
      ['👋', 'Hello', 'Bonjour', 'Hola', 'Ciao', 'Hallo'],
      ['🙋', 'Goodbye', 'Au revoir', 'Adiós', 'Arrivederci', 'Tschüss'],
      ['🙏', 'Please', 'S’il te plaît', 'Por favor', 'Per favore', 'Bitte'],
      ['💐', 'Thank you', 'Merci', 'Gracias', 'Grazie', 'Danke'],
      ['👍', 'Yes', 'Oui', 'Sí', 'Sì', 'Ja'],
      ['👎', 'No', 'Non', 'No', 'No', 'Nein'],
      ['🌅', 'Good morning', 'Bonjour', 'Buenos días', 'Buongiorno', 'Guten Morgen'],
      ['🌙', 'Good night', 'Bonne nuit', 'Buenas noches', 'Buonanotte', 'Gute Nacht'],
      ['😊', 'Sorry', 'Pardon', 'Lo siento', 'Scusa', 'Entschuldigung'],
      ['🫶', 'I love you', 'Je t’aime', 'Te quiero', 'Ti amo', 'Ich hab dich lieb'],
    ]
  },
  {
    id: 'numbers', name: 'Numbers', icon: '🔢', words: [
      ['1️⃣', 'One', 'Un', 'Uno', 'Uno', 'Eins'],
      ['2️⃣', 'Two', 'Deux', 'Dos', 'Due', 'Zwei'],
      ['3️⃣', 'Three', 'Trois', 'Tres', 'Tre', 'Drei'],
      ['4️⃣', 'Four', 'Quatre', 'Cuatro', 'Quattro', 'Vier'],
      ['5️⃣', 'Five', 'Cinq', 'Cinco', 'Cinque', 'Fünf'],
      ['6️⃣', 'Six', 'Six', 'Seis', 'Sei', 'Sechs'],
      ['7️⃣', 'Seven', 'Sept', 'Siete', 'Sette', 'Sieben'],
      ['8️⃣', 'Eight', 'Huit', 'Ocho', 'Otto', 'Acht'],
      ['9️⃣', 'Nine', 'Neuf', 'Nueve', 'Nove', 'Neun'],
      ['🔟', 'Ten', 'Dix', 'Diez', 'Dieci', 'Zehn'],
    ]
  },
  {
    id: 'colors', name: 'Colors', icon: '🎨', words: [
      ['🔴', 'Red', 'Rouge', 'Rojo', 'Rosso', 'Rot'],
      ['🔵', 'Blue', 'Bleu', 'Azul', 'Blu', 'Blau'],
      ['🟢', 'Green', 'Vert', 'Verde', 'Verde', 'Grün'],
      ['🟡', 'Yellow', 'Jaune', 'Amarillo', 'Giallo', 'Gelb'],
      ['🟠', 'Orange', 'Orange', 'Naranja', 'Arancione', 'Orange'],
      ['🟣', 'Purple', 'Violet', 'Morado', 'Viola', 'Lila'],
      ['⚫', 'Black', 'Noir', 'Negro', 'Nero', 'Schwarz'],
      ['⚪', 'White', 'Blanc', 'Blanco', 'Bianco', 'Weiß'],
      ['🩷', 'Pink', 'Rose', 'Rosa', 'Rosa', 'Rosa'],
      ['🟤', 'Brown', 'Marron', 'Marrón', 'Marrone', 'Braun'],
    ]
  },
  {
    id: 'animals', name: 'Animals', icon: '🐶', words: [
      ['🐶', 'Dog', 'Chien', 'Perro', 'Cane', 'Hund'],
      ['🐱', 'Cat', 'Chat', 'Gato', 'Gatto', 'Katze'],
      ['🐦', 'Bird', 'Oiseau', 'Pájaro', 'Uccello', 'Vogel'],
      ['🐟', 'Fish', 'Poisson', 'Pez', 'Pesce', 'Fisch'],
      ['🐴', 'Horse', 'Cheval', 'Caballo', 'Cavallo', 'Pferd'],
      ['🐄', 'Cow', 'Vache', 'Vaca', 'Mucca', 'Kuh'],
      ['🐰', 'Rabbit', 'Lapin', 'Conejo', 'Coniglio', 'Hase'],
      ['🦁', 'Lion', 'Lion', 'León', 'Leone', 'Löwe'],
      ['🐘', 'Elephant', 'Éléphant', 'Elefante', 'Elefante', 'Elefant'],
      ['🐵', 'Monkey', 'Singe', 'Mono', 'Scimmia', 'Affe'],
    ]
  },
  {
    id: 'food', name: 'Food', icon: '🍎', words: [
      ['🍎', 'Apple', 'Pomme', 'Manzana', 'Mela', 'Apfel'],
      ['🍌', 'Banana', 'Banane', 'Plátano', 'Banana', 'Banane'],
      ['🍞', 'Bread', 'Pain', 'Pan', 'Pane', 'Brot'],
      ['🥛', 'Milk', 'Lait', 'Leche', 'Latte', 'Milch'],
      ['💧', 'Water', 'Eau', 'Agua', 'Acqua', 'Wasser'],
      ['🧀', 'Cheese', 'Fromage', 'Queso', 'Formaggio', 'Käse'],
      ['🥚', 'Egg', 'Œuf', 'Huevo', 'Uovo', 'Ei'],
      ['🍦', 'Ice cream', 'Glace', 'Helado', 'Gelato', 'Eis'],
      ['🍓', 'Strawberry', 'Fraise', 'Fresa', 'Fragola', 'Erdbeere'],
      ['🥕', 'Carrot', 'Carotte', 'Zanahoria', 'Carota', 'Karotte'],
    ]
  },
  {
    id: 'family', name: 'Family', icon: '👨‍👩‍👧‍👦', words: [
      ['👩', 'Mom', 'Maman', 'Mamá', 'Mamma', 'Mama'],
      ['👨', 'Dad', 'Papa', 'Papá', 'Papà', 'Papa'],
      ['👦', 'Brother', 'Frère', 'Hermano', 'Fratello', 'Bruder'],
      ['👧', 'Sister', 'Sœur', 'Hermana', 'Sorella', 'Schwester'],
      ['👵', 'Grandma', 'Mamie', 'Abuela', 'Nonna', 'Oma'],
      ['👴', 'Grandpa', 'Papi', 'Abuelo', 'Nonno', 'Opa'],
      ['👶', 'Baby', 'Bébé', 'Bebé', 'Bambino', 'Baby'],
      ['🧑‍🤝‍🧑', 'Friend', 'Ami', 'Amigo', 'Amico', 'Freund'],
      ['🏠', 'Home', 'Maison', 'Casa', 'Casa', 'Haus'],
      ['❤️', 'Love', 'Amour', 'Amor', 'Amore', 'Liebe'],
    ]
  },
  {
    id: 'body', name: 'Body', icon: '🖐️', words: [
      ['👀', 'Eyes', 'Yeux', 'Ojos', 'Occhi', 'Augen'],
      ['👃', 'Nose', 'Nez', 'Nariz', 'Naso', 'Nase'],
      ['👄', 'Mouth', 'Bouche', 'Boca', 'Bocca', 'Mund'],
      ['👂', 'Ear', 'Oreille', 'Oreja', 'Orecchio', 'Ohr'],
      ['✋', 'Hand', 'Main', 'Mano', 'Mano', 'Hand'],
      ['🦶', 'Foot', 'Pied', 'Pie', 'Piede', 'Fuß'],
      ['🦷', 'Tooth', 'Dent', 'Diente', 'Dente', 'Zahn'],
      ['💇', 'Hair', 'Cheveux', 'Pelo', 'Capelli', 'Haare'],
      ['❤️', 'Heart', 'Cœur', 'Corazón', 'Cuore', 'Herz'],
      ['💪', 'Arm', 'Bras', 'Brazo', 'Braccio', 'Arm'],
    ]
  },
  {
    id: 'school', name: 'School', icon: '🎒', words: [
      ['📚', 'Book', 'Livre', 'Libro', 'Libro', 'Buch'],
      ['✏️', 'Pencil', 'Crayon', 'Lápiz', 'Matita', 'Bleistift'],
      ['🏫', 'School', 'École', 'Escuela', 'Scuola', 'Schule'],
      ['👩‍🏫', 'Teacher', 'Professeur', 'Maestro', 'Maestro', 'Lehrer'],
      ['🎒', 'Backpack', 'Sac à dos', 'Mochila', 'Zaino', 'Rucksack'],
      ['📄', 'Paper', 'Papier', 'Papel', 'Carta', 'Papier'],
      ['🎨', 'Paint', 'Peinture', 'Pintura', 'Pittura', 'Farbe'],
      ['⭐', 'Star', 'Étoile', 'Estrella', 'Stella', 'Stern'],
    ]
  },
];

const LANG_INDEX = { fr: 2, es: 3, it: 4, de: 5 };

// Stickers earned for every 10 stars
const STICKERS = ['🦄', '🐉', '🦖', '🚀', '🌈', '🏆', '🦊', '🐼', '🎸', '👑', '🐙', '🦜', '🍩', '⚡', '🧸', '🎡', '🐬', '🌋', '🛸', '💎'];
