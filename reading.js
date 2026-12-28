// ===== Reading section (ages 6 & 8 — Grades 1 & 2) =====

const READING_TOPICS = [
  { id: 'phonics', name: 'Phonics & Sounds', icon: '🔤', ages: 'Sounds & blends' },
  { id: 'sight', name: 'Sight Words', icon: '👀', ages: 'Flashcards & quiz' },
  { id: 'rhyme', name: 'Rhyming Words', icon: '🎵', ages: 'Sound-alike fun' },
  { id: 'spell', name: 'Build a Word', icon: '✏️', ages: 'Missing letters' },
  { id: 'stories', name: 'Short Stories', icon: '📖', ages: 'Read & understand' },
];

const PHONICS_Q = [
  { lvl: 1, e: '🍎', q: 'Which letter starts the word “apple”?', c: ['A', 'B', 'P', 'T'], hint: 'Say “aaa-pple”!' },
  { lvl: 1, e: '🐶', q: 'Which letter starts the word “dog”?', c: ['D', 'B', 'G', 'L'], hint: 'Say “duh-og”!' },
  { lvl: 1, e: '☀️', q: 'Which letter starts the word “sun”?', c: ['S', 'C', 'Z', 'N'], hint: 'It makes a hissing “sss” sound.' },
  { lvl: 1, e: '🐸', q: 'Which letter starts the word “frog”?', c: ['F', 'V', 'R', 'P'], hint: 'Say “fff-rog”!' },
  { lvl: 1, e: '🐱', q: 'Which word starts with the same sound as “cat”?', c: ['Cup', 'Dog', 'Sun', 'Pen'], hint: 'Both start with the hard /k/ sound!' },
  { lvl: 1, e: '🐝', q: 'Which word starts with the same sound as “bee”?', c: ['Ball', 'Hat', 'Pig', 'Car'], hint: 'Listen for the /b/ sound.' },
  { lvl: 1, e: '🐟', q: 'What sound does “fish” end with?', c: ['sh', 'ch', 'th', 'ck'], hint: 'Put your finger to your lips: “shhh”!' },
  { lvl: 2, e: '🧀', q: 'Which blend starts the word “cheese”?', c: ['ch', 'sh', 'th', 'wh'], hint: 'Think of a train: “ch-ch-ch”!' },
  { lvl: 2, e: '🦈', q: 'Which blend starts the word “shark”?', c: ['sh', 'ch', 'th', 'sp'], hint: 'Same sound as “shoe” and “shell”.' },
  { lvl: 2, e: '👍', q: 'Which blend starts the word “thumb”?', c: ['th', 'sh', 'ph', 'ch'], hint: 'Your tongue gently touches your teeth.' },
  { lvl: 2, e: '🎂', q: 'The word “cake” has a…', c: ['Long A sound', 'Short A sound', 'Long E sound', 'Short O sound'], hint: 'The magic E at the end makes A say its name!' },
  { lvl: 2, e: '🚲', q: 'The word “bike” has a…', c: ['Long I sound', 'Short I sound', 'Long O sound', 'Short U sound'], hint: 'Magic E makes I say “eye”!' },
  { lvl: 2, e: '⭐', q: 'Which word has the “st” blend?', c: ['Star', 'Car', 'Far', 'Jar'], hint: 'Listen to the very beginning.' },
  { lvl: 2, e: '🌳', q: 'Which word starts with the “tr” blend?', c: ['Tree', 'Bee', 'See', 'Key'], hint: 'Say “t-r-ee” slowly.' },
  { lvl: 1, e: '🌙', q: 'Which letter starts the word “moon”?', c: ['M', 'N', 'W', 'L'], hint: 'Humming “mmm-oon”!' },
  { lvl: 1, e: '🐰', q: 'Which letter starts the word “rabbit”?', c: ['R', 'P', 'B', 'K'], hint: 'Say “rrr-abbit”!' },
  { lvl: 1, e: '🦆', q: 'What sound does “duck” end with?', c: ['ck', 'sh', 'th', 'ng'], hint: 'Both c and k make one /k/ sound!' },
  { lvl: 2, e: '🐳', q: 'Which blend starts the word “whale”?', c: ['wh', 'sh', 'th', 'ch'], hint: 'Like “what”, “when”, and “where”!' },
  { lvl: 2, e: '🐸', q: 'Which blend starts the word “frog”?', c: ['fr', 'fl', 'tr', 'gr'], hint: 'Blend /f/ and /r/ together!' },
  { lvl: 2, e: '🏠', q: 'The word “home” has a…', c: ['Long O sound', 'Short O sound', 'Long U sound', 'Short A sound'], hint: 'Magic E makes O say its name!' },
];

const SIGHT_WORDS = {
  1: [
    ['the', 'The cat sleeps.'],
    ['and', 'Mom and Dad smile.'],
    ['you', 'I like to play with you.'],
    ['said', 'She said hello!'],
    ['look', 'Look at the rainbow.'],
    ['here', 'Come over here!'],
    ['play', 'Let us play outside.'],
    ['come', 'Please come inside.'],
    ['little', 'A little frog jumped.'],
    ['where', 'Where is my hat?'],
    ['make', 'Let us make a card.'],
    ['help', 'Can you help me please?'],
    ['jump', 'Watch the bunny jump!'],
    ['good', 'You did a good job!'],
    ['with', 'Come sing with us!'],
  ],
  2: [
    ['because', 'I smiled because it is sunny.'],
    ['friend', 'You are a good friend.'],
    ['always', 'We always wash our hands.'],
    ['before', 'Brush your teeth before bed.'],
    ['around', 'Walk around the puddle.'],
    ['every', 'I read every single day.'],
    ['again', 'Let us read that again!'],
    ['would', 'Would you like an apple?'],
    ['their', 'The birds built their nest.'],
    ['thought', 'I thought of a great idea!'],
    ['through', 'We walked through the forest.'],
    ['another', 'May I read another story?'],
    ['enough', 'We have enough blocks for a tower.'],
    ['between', 'Sit between your two friends.'],
    ['together', 'We love learning together!'],
  ],
};

const RHYME_Q = [
  { lvl: 1, e: '🐱', w: 'CAT', c: ['Hat', 'Dog', 'Sun', 'Cup'], hint: 'They both end in “-at”!' },
  { lvl: 1, e: '🐸', w: 'FROG', c: ['Log', 'Fish', 'Ant', 'Bed'], hint: 'They both end in “-og”!' },
  { lvl: 1, e: '☀️', w: 'SUN', c: ['Run', 'Box', 'Pig', 'Map'], hint: 'They both end in “-un”!' },
  { lvl: 1, e: '🐝', w: 'BEE', c: ['Tree', 'Cat', 'Nut', 'Pen'], hint: 'They both end in “-ee”!' },
  { lvl: 1, e: '🎂', w: 'CAKE', c: ['Lake', 'Milk', 'Door', 'Leaf'], hint: 'They both end in “-ake”!' },
  { lvl: 1, e: '⭐', w: 'STAR', c: ['Car', 'Book', 'Hand', 'Boat'], hint: 'They both end in “-ar”!' },
  { lvl: 2, e: '🌙', w: 'MOON', c: ['Spoon', 'Bed', 'Bird', 'Ring'], hint: 'They both end in “-oon”!' },
  { lvl: 2, e: '🚂', w: 'TRAIN', c: ['Rain', 'Frog', 'Cup', 'Desk'], hint: 'They both end in “-ain”!' },
  { lvl: 2, e: '🌸', w: 'FLOWER', c: ['Tower', 'Grass', 'Cloud', 'Seed'], hint: 'They both end in “-ower”!' },
  { lvl: 2, e: '💡', w: 'LIGHT', c: ['Night', 'Lamp', 'Dark', 'Sun'], hint: 'They both end in “-ight”!' },
  { lvl: 2, e: '👑', w: 'KING', c: ['Ring', 'Gold', 'Hat', 'Flag'], hint: 'They both end in “-ing”!' },
  { lvl: 2, e: '🐻', w: 'BEAR', c: ['Pear', 'Cave', 'Paw', 'Snow'], hint: 'They both sound like “-air”!' },
  { lvl: 1, e: '🐶', w: 'DOG', c: ['Log', 'Cat', 'Cup', 'Hat'], hint: 'Both end in “-og”!' },
  { lvl: 1, e: '🐟', w: 'FISH', c: ['Dish', 'Pond', 'Boat', 'Tail'], hint: 'Both end in “-ish”!' },
  { lvl: 1, e: '🎩', w: 'HAT', c: ['Bat', 'Bed', 'Box', 'Bug'], hint: 'Both end in “-at”!' },
  { lvl: 2, e: '⛵', w: 'BOAT', c: ['Coat', 'Ship', 'Wave', 'Sail'], hint: 'Both end in “-oat”!' },
  { lvl: 2, e: '🌧️', w: 'RAIN', c: ['Train', 'Cloud', 'Drop', 'Wet'], hint: 'Both end in “-ain”!' },
  { lvl: 2, e: '🎵', w: 'SONG', c: ['Long', 'Note', 'Drum', 'Sing'], hint: 'Both end in “-ong”!' },
];

const SPELL_Q = [
  { lvl: 1, e: '🐱', word: 'c_t', missing: 'a', full: 'cat', c: ['a', 'e', 'i', 'o'] },
  { lvl: 1, e: '🐶', word: 'd_g', missing: 'o', full: 'dog', c: ['o', 'a', 'u', 'e'] },
  { lvl: 1, e: '🐷', word: 'p_g', missing: 'i', full: 'pig', c: ['i', 'o', 'a', 'u'] },
  { lvl: 1, e: '☀️', word: 's_n', missing: 'u', full: 'sun', c: ['u', 'a', 'e', 'o'] },
  { lvl: 1, e: '🛏️', word: 'b_d', missing: 'e', full: 'bed', c: ['e', 'a', 'i', 'u'] },
  { lvl: 1, e: '🎩', word: 'h_t', missing: 'a', full: 'hat', c: ['a', 'i', 'o', 'u'] },
  { lvl: 2, e: '🐸', word: 'fr_g', missing: 'o', full: 'frog', c: ['o', 'a', 'e', 'u'] },
  { lvl: 2, e: '⭐', word: 'st_r', missing: 'a', full: 'star', c: ['a', 'e', 'o', 'i'] },
  { lvl: 2, e: '🐟', word: 'f_sh', missing: 'i', full: 'fish', c: ['i', 'a', 'e', 'u'] },
  { lvl: 2, e: '⛵', word: 'b__t', missing: 'oa', full: 'boat', c: ['oa', 'ee', 'ai', 'oo'] },
  { lvl: 2, e: '🌧️', word: 'r__n', missing: 'ai', full: 'rain', c: ['ai', 'ea', 'oo', 'ue'] },
  { lvl: 2, e: '🌳', word: 'tr__', missing: 'ee', full: 'tree', c: ['ee', 'oa', 'ai', 'ow'] },
  { lvl: 1, e: '📦', word: 'b_x', missing: 'o', full: 'box', c: ['o', 'a', 'i', 'e'] },
  { lvl: 1, e: '🥤', word: 'c_p', missing: 'u', full: 'cup', c: ['u', 'o', 'e', 'i'] },
  { lvl: 1, e: '🗺️', word: 'm_p', missing: 'a', full: 'map', c: ['a', 'u', 'i', 'o'] },
  { lvl: 2, e: '🦆', word: 'd_ck', missing: 'u', full: 'duck', c: ['u', 'a', 'o', 'e'] },
  { lvl: 2, e: '🌙', word: 'm__n', missing: 'oo', full: 'moon', c: ['oo', 'ee', 'ai', 'oa'] },
  { lvl: 2, e: '📖', word: 'b__k', missing: 'oo', full: 'book', c: ['oo', 'ea', 'ai', 'ue'] },
];

const SHORT_STORIES = [
  {
    id: 'max-hat', lvl: 1, title: 'Max and the Red Hat', icon: '🧢',
    text: 'Max the puppy found a big red hat in the yard. He put it on his head and ran to Mom. Mom laughed and gave Max a crunchy bone. Max wagged his tail all day!',
    questions: [
      { q: 'What color was the hat?', c: ['Red', 'Blue', 'Green', 'Yellow'] },
      { q: 'What did Mom give Max?', c: ['A bone', 'A ball', 'A shoe', 'An apple'] },
    ]
  },
  {
    id: 'pip-frog', lvl: 1, title: 'Pip the Little Frog', icon: '🐸',
    text: 'Pip is a green frog who lives near a quiet pond. Every morning he jumps onto a big lily pad to watch the sunrise. Today, a yellow butterfly landed right on his nose!',
    questions: [
      { q: 'Where does Pip live?', c: ['Near a pond', 'In a cave', 'On a farm', 'In a tree'] },
      { q: 'What landed on Pip’s nose?', c: ['A butterfly', 'A bee', 'A leaf', 'A raindrop'] },
    ]
  },
  {
    id: 'sun-kite', lvl: 1, title: 'The Windy Day Kite', icon: '🪁',
    text: 'It was a breezy Saturday. Maya took her bright orange kite to the park. She ran fast across the grass until the kite flew high up beside the fluffy white clouds.',
    questions: [
      { q: 'Where did Maya fly her kite?', c: ['The park', 'Her bedroom', 'The store', 'A boat'] },
      { q: 'What color was the kite?', c: ['Orange', 'Purple', 'Black', 'Pink'] },
    ]
  },
  {
    id: 'lantern', lvl: 2, title: 'The Secret Treehouse', icon: '🏡',
    text: 'Ben and Zara built a cozy treehouse behind the old oak tree. They painted the door blue and brought up a jar of books, two flashlights, and peanut butter sandwiches. Whenever it rained, they listened to the drops tap on the roof while reading adventure stories together.',
    questions: [
      { q: 'What color did they paint the door?', c: ['Blue', 'Yellow', 'Green', 'Red'] },
      { q: 'What did they do when it rained?', c: ['Read stories', 'Swam outside', 'Went shopping', 'Flew a kite'] },
    ]
  },
  {
    id: 'robot', lvl: 2, title: 'Lina’s Helper Robot', icon: '🤖',
    text: 'Lina loved inventing things from cardboard boxes. On Sunday she made a silver robot named Beep. Beep could not really walk, so Lina added wheels on the bottom. She pushed Beep around the living room to deliver socks and crayons to her little brother!',
    questions: [
      { q: 'What was the robot’s name?', c: ['Beep', 'Spark', 'Zoom', 'Bolt'] },
      { q: 'Why did Lina add wheels?', c: ['So Beep could move around', 'To make it fly', 'To change its color', 'To make music'] },
    ]
  },
  {
    id: 'garden', lvl: 2, title: 'The Seed That Waited', icon: '🌻',
    text: 'Omar planted a sunflower seed in a clay pot on his window sill. For ten days, nothing happened, and he felt a little worried. He kept giving it warm sunlight and just enough water. On day eleven, a tiny green sprout peeked through the soil — and Omar cheered!',
    questions: [
      { q: 'Where did Omar keep his clay pot?', c: ['On a window sill', 'Under his bed', 'In the fridge', 'Inside a backpack'] },
      { q: 'When did the sprout finally appear?', c: ['On day eleven', 'On day one', 'After one year', 'It never grew'] },
    ]
  },
  {
    id: 'bake-day', lvl: 1, title: 'Pancake Morning', icon: '🥞',
    text: 'On Sunday morning, Nora helped Dad mix flour, milk, and two eggs in a big yellow bowl. Dad flipped three round pancakes on the pan. Nora added sweet blueberries on top and shared them with everyone at the table!',
    questions: [
      { q: 'What did Nora put on top of the pancakes?', c: ['Blueberries', 'Carrots', 'Cheese', 'Peppers'] },
      { q: 'How many eggs did they use?', c: ['Two', 'Ten', 'Five', 'One'] },
    ]
  },
  {
    id: 'star-camp', lvl: 2, title: 'Backyard Star Watch', icon: '⛺',
    text: 'Tariq and his sister pitched a green tent in their backyard on a warm Friday night. They brought cozy blankets and a flashlight to read before bedtime. When they turned off the light and looked up, the dark sky twinkled with hundreds of bright stars and a glowing crescent moon.',
    questions: [
      { q: 'What color was their tent?', c: ['Green', 'Red', 'Purple', 'Orange'] },
      { q: 'What did they see after turning off the flashlight?', c: ['Stars and the moon', 'Rain clouds', 'Airplanes only', 'Snowflakes'] },
    ]
  },
];
