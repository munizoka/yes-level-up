export const BANK=[
{type:'choice',section:'Warm up',skill:'Colors',visual:'🟣',prompt:'What color is it?',options:['Red','Purple','Green','Yellow'],answer:'Purple'},
{type:'choice',section:'Warm up',skill:'Numbers',visual:'🔢',prompt:'Which number is twelve?',options:['10','17','12','20'],answer:'12'},
{type:'choice',section:'Picture match',skill:'Fruit',visual:'🍉',prompt:'What is this?',options:['Papaya','Grapes','Melon','Watermelon'],answer:'Watermelon'},
{type:'letters',section:'Word rush',skill:'School objects',visual:'✏️',prompt:'Build the word!',answer:'PENCIL',letters:['N','L','P','I','E','C']},
{type:'choice',section:'Picture match',skill:'School objects',visual:'🖍️',prompt:'What are these?',options:['Crayons','Spoons','Flowers','Grapes'],answer:'Crayons'},
{type:'choice',section:'Mini dialogue',skill:'Verb to be',visual:'👋',prompt:'Nice to ___ you!',options:['have','meet','see a','are'],answer:'meet'},
{type:'choice',section:'Mini dialogue',skill:'Verb to be',visual:'💬',prompt:'Is she Emma? No, she ___.',options:['aren’t','am not','isn’t','are'],answer:'isn’t'},
{type:'choice',section:'Grammar detective',skill:'Questions',visual:'🎂',prompt:'___ old are you?',options:['Where','How','What','Who'],answer:'How'},
{type:'choice',section:'Grammar detective',skill:'Prepositions',visual:'🪑 🌳',prompt:'The chair is ___ the tree.',options:['under','in','next to','on'],answer:'next to'},
{type:'letters',section:'Final challenge',skill:'Vocabulary',visual:'🌷',prompt:'Build the word!',answer:'TULIP',letters:['P','T','I','L','U']},
{type:'social',section:'Meet the team',skill:'Speaking',visual:'🎨',prompt:'What’s your favorite color?',options:['Blue','Pink','Green','Another color'],tip:'Tell a classmate: My favorite color is…'},
{type:'social',section:'Meet the team',skill:'Speaking',visual:'🍕',prompt:'What’s your favorite food?',options:['Pizza','Hamburger','Pasta','Something else'],tip:'Ask a classmate the same question!'}
];
export const FACES=['🦊','🐼','🐱','🐸','🦄','🐙','🐯','🐨'];

// Finders 1 — original question sets based on the supplied final review.
export const PACKS={
  "finders1-a": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Colors",
      "visual": "🟨",
      "prompt": "What color is it?",
      "options": [
        "Blue",
        "Green",
        "Yellow",
        "Red"
      ],
      "answer": "Yellow"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Numbers",
      "visual": "🔢",
      "prompt": "Which number is seventeen?",
      "options": [
        "7",
        "12",
        "17",
        "10"
      ],
      "answer": "17"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "Fruit",
      "visual": "🍽️",
      "prompt": "Orange inside, with black seeds. What fruit is it?",
      "options": [
        "Melon",
        "Watermelon",
        "Papaya",
        "Grapes"
      ],
      "answer": "Papaya"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "At the table",
      "visual": "🥄",
      "prompt": "What is this?",
      "options": [
        "A fork",
        "A spoon",
        "A glass",
        "A napkin"
      ],
      "answer": "A spoon"
    },
    {
      "type": "letters",
      "section": "Word rush",
      "skill": "School objects",
      "visual": "🖍️",
      "prompt": "Build the word!",
      "answer": "CRAYONS",
      "letters": [
        "S",
        "N",
        "O",
        "Y",
        "A",
        "R",
        "C"
      ]
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Greetings",
      "visual": "👋",
      "prompt": "Nice to ___ you!",
      "options": [
        "meet",
        "is",
        "old",
        "are"
      ],
      "answer": "meet"
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Verb to be",
      "visual": "💬",
      "prompt": "Is she a gymnast? No, ___.",
      "options": [
        "she is",
        "she isn't",
        "they aren't",
        "I am"
      ],
      "answer": "she isn't"
    },
    {
      "type": "choice",
      "section": "Grammar detective",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "___ old is he? He is eight.",
      "options": [
        "Who",
        "How",
        "Where",
        "What"
      ],
      "answer": "How"
    },
    {
      "type": "choice",
      "section": "Grammar detective",
      "skill": "There is / There are",
      "visual": "✏️ ✏️",
      "prompt": "___ two pencils in my pencil case.",
      "options": [
        "There is",
        "There are",
        "It is",
        "She is"
      ],
      "answer": "There are"
    },
    {
      "type": "choice",
      "section": "Final challenge",
      "skill": "Prepositions",
      "visual": "🧒 🌳",
      "prompt": "The child is ___ the tree.",
      "options": [
        "in",
        "on",
        "next to",
        "inside"
      ],
      "answer": "next to"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎨",
      "prompt": "What's your favorite color?",
      "options": [
        "Blue",
        "Pink",
        "Green",
        "Another color"
      ],
      "tip": "Tell a classmate: My favorite color is…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "👋",
      "prompt": "How are you today?",
      "options": [
        "Great!",
        "Happy",
        "Good",
        "A little shy"
      ],
      "tip": "Ask a classmate: How are you?"
    }
  ],
  "finders1-b": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Colors",
      "visual": "🟦",
      "prompt": "What color is it?",
      "options": [
        "Pink",
        "Blue",
        "Red",
        "Green"
      ],
      "answer": "Blue"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Numbers",
      "visual": "🔢",
      "prompt": "Which word means 12?",
      "options": [
        "Ten",
        "Twelve",
        "Twenty",
        "Seventeen"
      ],
      "answer": "Twelve"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "Fruit",
      "visual": "🟢 🍇",
      "prompt": "What are these?",
      "options": [
        "Green grapes",
        "Red grapes",
        "Melons",
        "Papayas"
      ],
      "answer": "Green grapes"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "At the table",
      "visual": "🍽️",
      "prompt": "What has four points and helps you eat?",
      "options": [
        "A spoon",
        "A fork",
        "A napkin",
        "A glass"
      ],
      "answer": "A fork"
    },
    {
      "type": "letters",
      "section": "Word rush",
      "skill": "School objects",
      "visual": "📚",
      "prompt": "Build the word! It removes pencil marks.",
      "answer": "ERASER",
      "letters": [
        "R",
        "E",
        "S",
        "A",
        "R",
        "E"
      ]
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Greetings",
      "visual": "🤝",
      "prompt": "Hello! My name ___ Alex.",
      "options": [
        "am",
        "is",
        "are",
        "be"
      ],
      "answer": "is"
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Verb to be",
      "visual": "💬",
      "prompt": "Are they gymnasts? No, ___.",
      "options": [
        "he isn't",
        "they are",
        "they aren't",
        "she isn't"
      ],
      "answer": "they aren't"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "Furniture",
      "visual": "🛋️",
      "prompt": "What is that?",
      "options": [
        "It's a sofa",
        "It's a mirror",
        "It's a table",
        "It's a sink"
      ],
      "answer": "It's a sofa"
    },
    {
      "type": "choice",
      "section": "Grammar detective",
      "skill": "There is / There are",
      "visual": "✏️",
      "prompt": "___ a pencil in my pencil case.",
      "options": [
        "There are",
        "There is",
        "They are",
        "You are"
      ],
      "answer": "There is"
    },
    {
      "type": "letters",
      "section": "Final challenge",
      "skill": "Flowers",
      "visual": "🌻",
      "prompt": "Build the word!",
      "answer": "SUNFLOWER",
      "letters": [
        "R",
        "E",
        "W",
        "O",
        "L",
        "F",
        "N",
        "U",
        "S"
      ]
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎒",
      "prompt": "What do you have in your pencil case?",
      "options": [
        "Pencils",
        "An eraser",
        "Crayons",
        "Something else"
      ],
      "tip": "Tell a classmate: I have…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🍇",
      "prompt": "What's your favorite fruit?",
      "options": [
        "Watermelon",
        "Grapes",
        "Melon",
        "Another fruit"
      ],
      "tip": "Ask a classmate the same question!"
    }
  ],
  "finders1-c": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Colors",
      "visual": "🟥",
      "prompt": "What color is it?",
      "options": [
        "Blue",
        "Pink",
        "Red",
        "Green"
      ],
      "answer": "Red"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Numbers",
      "visual": "🔢",
      "prompt": "Which word means 10?",
      "options": [
        "Ten",
        "Two",
        "Twelve",
        "Seventeen"
      ],
      "answer": "Ten"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "Fruit",
      "visual": "🍈",
      "prompt": "What is this?",
      "options": [
        "Watermelon",
        "Grapes",
        "Melon",
        "Papaya"
      ],
      "answer": "Melon"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "At home",
      "visual": "🪞",
      "prompt": "What is this?",
      "options": [
        "A mirror",
        "A spoon",
        "A sofa",
        "A napkin"
      ],
      "answer": "A mirror"
    },
    {
      "type": "letters",
      "section": "Word rush",
      "skill": "School objects",
      "visual": "📚",
      "prompt": "Build the word! It sticks paper together.",
      "answer": "GLUE",
      "letters": [
        "E",
        "U",
        "L",
        "G"
      ]
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Greetings",
      "visual": "👋",
      "prompt": "This is Sam. Nice to meet ___.",
      "options": [
        "you",
        "I",
        "am",
        "are"
      ],
      "answer": "you"
    },
    {
      "type": "choice",
      "section": "Mini dialogue",
      "skill": "Verb to be",
      "visual": "💬",
      "prompt": "Is he ten years old? Yes, ___.",
      "options": [
        "he is",
        "he isn't",
        "they are",
        "I am"
      ],
      "answer": "he is"
    },
    {
      "type": "choice",
      "section": "Grammar detective",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "How old are you?",
      "options": [
        "I'm fine",
        "I'm ten years old",
        "It's red",
        "I'm a pencil"
      ],
      "answer": "I'm ten years old"
    },
    {
      "type": "choice",
      "section": "Picture match",
      "skill": "Vocabulary",
      "visual": "🍽️",
      "prompt": "What do you use to clean your mouth?",
      "options": [
        "A napkin",
        "A pencil",
        "A flower",
        "A mirror"
      ],
      "answer": "A napkin"
    },
    {
      "type": "letters",
      "section": "Final challenge",
      "skill": "Flowers",
      "visual": "🌷",
      "prompt": "Build the word!",
      "answer": "TULIP",
      "letters": [
        "P",
        "I",
        "L",
        "U",
        "T"
      ]
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🌈",
      "prompt": "Pick a color for your team!",
      "options": [
        "Red",
        "Yellow",
        "Blue",
        "Green"
      ],
      "tip": "Tell your team: Our color is…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🏫",
      "prompt": "What do you like to do in English class?",
      "options": [
        "Play games",
        "Draw",
        "Speak English",
        "Sing"
      ],
      "tip": "Tell a classmate: I like to…"
    }
  ]
};
export const PACK_LABELS={"finders1-a":"Round A · Welcome back","finders1-b":"Round B · School & friends","finders1-c":"Round C · Everyday English","legacy":"Piloto original (compatibilidade)"};
export const bankFor=pack=>PACKS[pack]||BANK;

// Finders 2 — open responses, word building and oral participation.
Object.assign(PACKS, {
  "finders2-a": [
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Colors",
      "visual": "🟦",
      "prompt": "What color is it? Write the word.",
      "answer": "blue",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Numbers",
      "visual": "🔢",
      "prompt": "Write the number 25 in English.",
      "answer": "twenty-five",
      "aliases": [
        "twenty five"
      ]
    },
    {
      "type": "letters",
      "section": "Word scramble",
      "skill": "School objects",
      "visual": "📏",
      "prompt": "Unscramble the word!",
      "answer": "RULER",
      "letters": [
        "R",
        "U",
        "L",
        "E",
        "R"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "School objects",
      "visual": "✂️",
      "prompt": "What are these? Write the word in English.",
      "answer": "scissors",
      "aliases": [
        "a pair of scissors"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Feelings",
      "visual": "😊",
      "prompt": "Mia is smiling. She is ___ today.",
      "answer": "happy",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Months",
      "visual": "📅",
      "prompt": "What month comes after May?",
      "answer": "June",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Have / need",
      "visual": "🎒",
      "prompt": "This backpack is mine. I ___ a backpack.",
      "answer": "have",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Have / need",
      "visual": "✏️",
      "prompt": "I don't have a pencil. I ___ one.",
      "answer": "need",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "___ is your birthday? It's in July.",
      "answer": "When",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Sentence builder",
      "skill": "Word order",
      "visual": "💬",
      "prompt": "Put the words in order: is / name / My / Max.",
      "answer": "My name is Max",
      "aliases": [
        "My name's Max"
      ]
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "👋",
      "prompt": "Introduce yourself to a classmate.",
      "tip": "Say: My name is… Nice to meet you!"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎂",
      "prompt": "When is your birthday?",
      "tip": "Tell a classmate the month. Ask them the same question."
    }
  ],
  "finders2-b": [
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Feelings",
      "visual": "😢",
      "prompt": "How does this person feel? Write one word.",
      "answer": "sad",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Months",
      "visual": "🎄",
      "prompt": "What month is Christmas in?",
      "answer": "December",
      "aliases": [
        "in December",
        "it's in December",
        "it is in December"
      ]
    },
    {
      "type": "letters",
      "section": "Word scramble",
      "skill": "Family",
      "visual": "👧",
      "prompt": "Unscramble: a female sibling.",
      "answer": "SISTER",
      "letters": [
        "S",
        "I",
        "S",
        "T",
        "E",
        "R"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Family",
      "visual": "👨‍👩‍👧‍👦",
      "prompt": "My mother's mother is my ___.",
      "answer": "grandmother",
      "aliases": [
        "grandma",
        "grandmum"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Likes",
      "visual": "⚽",
      "prompt": "Soccer is my favorite! I ___ playing soccer.",
      "answer": "love",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Dislikes",
      "visual": "🎮",
      "prompt": "Video games are boring. I ___ like them.",
      "answer": "don't",
      "aliases": [
        "do not"
      ]
    },
    {
      "type": "text",
      "section": "Sentence builder",
      "skill": "Have",
      "visual": "🚲",
      "prompt": "Put the words in order: bike / I / a / have.",
      "answer": "I have a bike",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Read & answer",
      "skill": "Reading",
      "visual": "🎸",
      "prompt": "Nina's brother is Ben. He plays guitar. What's his name?",
      "answer": "Ben",
      "aliases": [
        "his name is Ben",
        "it's Ben",
        "it is Ben"
      ]
    },
    {
      "type": "text",
      "section": "Read & answer",
      "skill": "Reading",
      "visual": "🍕",
      "prompt": "Leo likes pizza and orange juice. What does he drink?",
      "answer": "orange juice",
      "aliases": [
        "it's orange juice",
        "it is orange juice"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "___ old are you? I'm ten years old.",
      "answer": "How",
      "aliases": []
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎵",
      "prompt": "What do you love doing?",
      "tip": "Tell your group: I love playing… / I love listening to…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🐶",
      "prompt": "Ask a classmate about pets.",
      "tip": "Ask: Do you have a pet? Answer: Yes, I do. / No, I don't."
    }
  ],
  "finders2-c": [
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Places",
      "visual": "🛒",
      "prompt": "Where can you buy food and groceries? Write one word.",
      "answer": "supermarket",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Warm up",
      "skill": "Places",
      "visual": "🏫",
      "prompt": "Where do students go for lessons? Write one word.",
      "answer": "school",
      "aliases": [
        "a school"
      ]
    },
    {
      "type": "letters",
      "section": "Word scramble",
      "skill": "School objects",
      "visual": "📓",
      "prompt": "Unscramble the word!",
      "answer": "NOTEBOOK",
      "letters": [
        "N",
        "O",
        "T",
        "E",
        "B",
        "O",
        "O",
        "K"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "School objects",
      "visual": "🖊️",
      "prompt": "What is this? Write one word in English.",
      "answer": "pen",
      "aliases": [
        "a pen"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Prepositions",
      "visual": "🏫 🌳",
      "prompt": "The park is beside the school. It's ___ the school.",
      "answer": "next to",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Questions",
      "visual": "🗺️",
      "prompt": "___ is the mall? It's near the park.",
      "answer": "Where",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Food",
      "visual": "🍔",
      "prompt": "What is this? Write the English word.",
      "answer": "hamburger",
      "aliases": [
        "burger",
        "a hamburger",
        "a burger"
      ]
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Drinks",
      "visual": "🍍 🧃",
      "prompt": "What drink is made from this fruit? Write its name.",
      "answer": "pineapple juice",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Demonstratives",
      "visual": "🚲",
      "prompt": "Is ___ your bike over there?",
      "answer": "that",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Sentence builder",
      "skill": "Word order",
      "visual": "📚",
      "prompt": "Put the words in order: need / two / I / notebooks.",
      "answer": "I need two notebooks",
      "aliases": []
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🍴",
      "prompt": "What's your favorite food?",
      "tip": "Tell a classmate: My favorite food is…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🏙️",
      "prompt": "Where do you like going with your family?",
      "tip": "Say: I like going to… Then ask a friend."
    }
  ]
});
Object.assign(PACK_LABELS, {"finders2-a":"Round A · Back to school","finders2-b":"Round B · Friends & family","finders2-c":"Round C · Around town"});
// Multiple choice: Finders 2 through Connect 2 (new rounds). Legacy packs remain for rooms already created.
Object.assign(PACKS, {
  "finders2-a-mc": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Colors",
      "visual": "🟦",
      "prompt": "What color is it?",
      "options": [
        "Blue",
        "Red",
        "Yellow",
        "Green"
      ],
      "answer": "Blue"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Numbers",
      "visual": "🔢",
      "prompt": "How do you say 25?",
      "options": [
        "Twenty-five",
        "Twenty-two",
        "Fifteen",
        "Fifty-two"
      ],
      "answer": "Twenty-five"
    },
    {
      "type": "choice",
      "section": "Word check",
      "skill": "School objects",
      "visual": "📏",
      "prompt": "Choose the correct spelling.",
      "options": [
        "RULER",
        "RULLER",
        "RULOR",
        "RULRE"
      ],
      "answer": "RULER"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "School objects",
      "visual": "✂️",
      "prompt": "What are these?",
      "options": [
        "Scissors",
        "Rulers",
        "Pencils",
        "Notebooks"
      ],
      "answer": "Scissors"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Feelings",
      "visual": "😊",
      "prompt": "Mia is smiling. She is ___ today.",
      "options": [
        "happy",
        "sad",
        "angry",
        "tired"
      ],
      "answer": "happy"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Months",
      "visual": "📅",
      "prompt": "What month comes after May?",
      "options": [
        "June",
        "May",
        "July",
        "April"
      ],
      "answer": "June"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Have / need",
      "visual": "🎒",
      "prompt": "This backpack is mine. I ___ a backpack.",
      "options": [
        "have",
        "need",
        "love",
        "want"
      ],
      "answer": "have"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Have / need",
      "visual": "✏️",
      "prompt": "I don't have a pencil. I ___ one.",
      "options": [
        "need",
        "have",
        "like",
        "love"
      ],
      "answer": "need"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "___ is your birthday? It's in July.",
      "options": [
        "When",
        "Where",
        "What",
        "How"
      ],
      "answer": "When"
    },
    {
      "type": "choice",
      "section": "Final challenge",
      "skill": "Word order",
      "visual": "💬",
      "prompt": "Choose the right sentence.",
      "options": [
        "My name is Max",
        "Name my is Max",
        "Is my Max name",
        "My Max name is"
      ],
      "answer": "My name is Max"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "👋",
      "prompt": "What can you ask a new friend?",
      "options": [
        "What's your name?",
        "How are you?",
        "What's your favorite color?",
        "What's your favorite food?"
      ],
      "tip": "Ask your chosen question aloud. Then introduce yourself!"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎂",
      "prompt": "What's your favorite month?",
      "options": [
        "January",
        "June",
        "December",
        "Another month"
      ],
      "tip": "Say: My favorite month is… Then ask a classmate."
    }
  ],
  "finders2-b-mc": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Feelings",
      "visual": "😢",
      "prompt": "How does this person feel?",
      "options": [
        "sad",
        "happy",
        "tired",
        "angry"
      ],
      "answer": "sad"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Months",
      "visual": "🎄",
      "prompt": "What month is Christmas in?",
      "options": [
        "December",
        "June",
        "January",
        "October"
      ],
      "answer": "December"
    },
    {
      "type": "choice",
      "section": "Word check",
      "skill": "Family",
      "visual": "👧",
      "prompt": "My mom's other daughter is my ___.",
      "options": [
        "SISTER",
        "BROTHER",
        "MOTHER",
        "COUSIN"
      ],
      "answer": "SISTER"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Family",
      "visual": "👨‍👩‍👧‍👦",
      "prompt": "My mother's mother is my ___.",
      "options": [
        "grandmother",
        "mother",
        "sister",
        "aunt"
      ],
      "answer": "grandmother"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Likes",
      "visual": "⚽",
      "prompt": "Soccer is my favorite! I ___ playing soccer.",
      "options": [
        "love",
        "need",
        "have",
        "hate"
      ],
      "answer": "love"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Dislikes",
      "visual": "🎮",
      "prompt": "Video games are boring. I ___ like them.",
      "options": [
        "don't",
        "doesn't",
        "am not",
        "isn't"
      ],
      "answer": "don't"
    },
    {
      "type": "choice",
      "section": "Sentence builder",
      "skill": "Have",
      "visual": "🚲",
      "prompt": "Choose the right sentence.",
      "options": [
        "I have a bike",
        "Have I bike a",
        "I a bike have",
        "Bike I have a"
      ],
      "answer": "I have a bike"
    },
    {
      "type": "choice",
      "section": "Read & answer",
      "skill": "Reading",
      "visual": "🎸",
      "prompt": "Nina's brother is Ben. He plays guitar. What's his name?",
      "options": [
        "Ben",
        "Leo",
        "Max",
        "Tom"
      ],
      "answer": "Ben"
    },
    {
      "type": "choice",
      "section": "Read & answer",
      "skill": "Reading",
      "visual": "🍕",
      "prompt": "Leo likes pizza and orange juice. What does he drink?",
      "options": [
        "orange juice",
        "apple juice",
        "milk",
        "water"
      ],
      "answer": "orange juice"
    },
    {
      "type": "choice",
      "section": "Final challenge",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "___ old are you? I'm ten years old.",
      "options": [
        "How",
        "Where",
        "Who",
        "When"
      ],
      "answer": "How"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🎵",
      "prompt": "What do you love doing?",
      "options": [
        "Playing soccer",
        "Listening to music",
        "Drawing",
        "Something else"
      ],
      "tip": "Tell your group: I love playing… / I love listening to…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🐶",
      "prompt": "Do you have a pet?",
      "options": [
        "Yes, I do",
        "No, I don't",
        "I'd like one",
        "I prefer not to say"
      ],
      "tip": "Ask: Do you have a pet? Answer: Yes, I do. / No, I don't."
    }
  ],
  "finders2-c-mc": [
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Places",
      "visual": "🛒",
      "prompt": "Where can you buy food?",
      "options": [
        "supermarket",
        "mall",
        "school",
        "park"
      ],
      "answer": "supermarket"
    },
    {
      "type": "choice",
      "section": "Warm up",
      "skill": "Places",
      "visual": "🏫",
      "prompt": "Where do you go to study?",
      "options": [
        "school",
        "park",
        "supermarket",
        "restaurant"
      ],
      "answer": "school"
    },
    {
      "type": "choice",
      "section": "Word check",
      "skill": "School objects",
      "visual": "📓",
      "prompt": "Choose the correct spelling.",
      "options": [
        "NOTEBOOK",
        "NOTBOOK",
        "NOTEBOCK",
        "NOTEBOK"
      ],
      "answer": "NOTEBOOK"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "School objects",
      "visual": "🖊️",
      "prompt": "What is this?",
      "options": [
        "pen",
        "pencil",
        "ruler",
        "eraser"
      ],
      "answer": "pen"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Prepositions",
      "visual": "🏫 🌳",
      "prompt": "The park is beside the school. It's ___ the school.",
      "options": [
        "next to",
        "on",
        "under",
        "in"
      ],
      "answer": "next to"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Questions",
      "visual": "🗺️",
      "prompt": "___ is the mall? It's near the park.",
      "options": [
        "Where",
        "When",
        "Who",
        "How"
      ],
      "answer": "Where"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Food",
      "visual": "🍔",
      "prompt": "What is this?",
      "options": [
        "hamburger",
        "pizza",
        "sandwich",
        "salad"
      ],
      "answer": "hamburger"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Drinks",
      "visual": "🍍 🧃",
      "prompt": "What juice is this?",
      "options": [
        "pineapple juice",
        "orange juice",
        "apple juice",
        "grape juice"
      ],
      "answer": "pineapple juice"
    },
    {
      "type": "choice",
      "section": "Choose the answer",
      "skill": "Demonstratives",
      "visual": "🚲",
      "prompt": "Is ___ your bike over there?",
      "options": [
        "that",
        "this",
        "these",
        "those"
      ],
      "answer": "that"
    },
    {
      "type": "choice",
      "section": "Final challenge",
      "skill": "Word order",
      "visual": "📚",
      "prompt": "Choose the right sentence.",
      "options": [
        "I need two notebooks",
        "I two need notebooks",
        "Need I notebooks two",
        "I need notebooks two"
      ],
      "answer": "I need two notebooks"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🍴",
      "prompt": "What's your favorite food?",
      "options": [
        "Pizza",
        "Hamburger",
        "Pasta",
        "Something else"
      ],
      "tip": "Tell a classmate: My favorite food is…"
    },
    {
      "type": "social",
      "section": "Meet the team",
      "skill": "Speaking",
      "visual": "🏙️",
      "prompt": "Where do you like going with your family?",
      "options": [
        "The park",
        "The mall",
        "The beach",
        "Somewhere else"
      ],
      "tip": "Say: I like going to… Then ask a friend."
    }
  ]
});
Object.assign(PACK_LABELS, {"finders2-a-mc":"Round A · Back to school","finders2-b-mc":"Round B · Friends & family","finders2-c-mc":"Round C · Around town"});
// Original questions aligned with the midterm and final review topics.
Object.assign(PACKS, {
"explorers1-a": [
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"👋","prompt":"How are you today?","options":["I'm great, thanks!","I'm ten years old.","My name is Mia.","I'm from Canada."],"answer":"I'm great, thanks!"},
{"type":"choice","section":"Warm up","skill":"Animals","visual":"🐢","prompt":"What animal is this?","options":["A tortoise","A parrot","A dolphin","A horse"],"answer":"A tortoise"},
{"type":"choice","section":"Choose the answer","skill":"Family","visual":"👨‍👩‍👧‍👦","prompt":"My father's sister is my ___.","options":["aunt","uncle","cousin","brother"],"answer":"aunt"},
{"type":"choice","section":"Choose the answer","skill":"Family","visual":"👦","prompt":"My aunt's son is my ___.","options":["cousin","father","uncle","grandfather"],"answer":"cousin"},
{"type":"choice","section":"Choose the answer","skill":"Description","visual":"📏","prompt":"Sam is tall. His brother is much smaller. He's ___.","options":["short","tall","old","blonde"],"answer":"short"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"💬","prompt":"Are your friends at school? Yes, ___.","options":["they are","he is","we is","it is"],"answer":"they are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"👫","prompt":"___ are those people? They're my parents.","options":["Who","Where","How old","What color"],"answer":"Who"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"📚","prompt":"Look over there! ___ are my books.","options":["Those","This","That","It"],"answer":"Those"},
{"type":"choice","section":"Choose the answer","skill":"Collections","visual":"🐚","prompt":"What do I collect at the beach?","options":["Seashells","Stamps","Coins","Toys"],"answer":"Seashells"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Lily is nine. She loves green. What's her favorite color?","options":["Green","Pink","Red","Blue"],"answer":"Green"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎨","prompt":"What's your favorite color?","options":["Blue","Purple","Green","Another color"],"tip":"Tell your classmates: My favorite color is…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🫂","prompt":"What do you like doing with friends?","options":["Playing games","Drawing","Talking","Something else"],"tip":"Ask a new friend the same question."}
],
"explorers1-b": [
{"type":"choice","section":"Warm up","skill":"Home","visual":"🛏️","prompt":"Where do you sleep at home?","options":["In the bedroom","In the kitchen","In the garden","In the garage"],"answer":"In the bedroom"},
{"type":"choice","section":"Warm up","skill":"Furniture","visual":"📺","prompt":"What do you watch shows on?","options":["A TV","A desk","A chair","A mirror"],"answer":"A TV"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🪑 🪑","prompt":"___ two chairs in the room.","options":["There are","There is","It is","He is"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"📚","prompt":"The book is on the desk. Where is it?","options":["On the desk","Under the desk","Inside the desk","Behind the desk"],"answer":"On the desk"},
{"type":"choice","section":"Choose the answer","skill":"Adjectives","visual":"🧹","prompt":"The room is neat. It is ___.","options":["tidy","messy","hungry","thirsty"],"answer":"tidy"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🏊","prompt":"A fish ___ swim.","options":["can","can't","is","are"],"answer":"can"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🐕","prompt":"A dog ___ fly like a bird.","options":["can't","can","is","has"],"answer":"can't"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🎤","prompt":"Can you sing? Yes, ___.","options":["I can","he can","I am","you do"],"answer":"I can"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🎸","prompt":"___ can you do? I can play the guitar.","options":["What","Who","Where","When"],"answer":"What"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🏠","prompt":"Tom has a bed and a lamp. What's in his room?","options":["A lamp","A fridge","A bathtub","A stove"],"answer":"A lamp"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌟","prompt":"Which talent would you like to show?","options":["Dancing","Singing","Drawing","Another talent"],"tip":"Say: I can… or I want to learn to…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏡","prompt":"Where do you like to relax?","options":["My bedroom","The living room","The garden","Somewhere else"],"tip":"Tell a partner why you like that place."}
],
"explorers1-c": [
{"type":"choice","section":"Warm up","skill":"Vegetables","visual":"🥕","prompt":"What vegetable is this?","options":["A carrot","A tomato","A potato","An onion"],"answer":"A carrot"},
{"type":"choice","section":"Warm up","skill":"Vegetables","visual":"🥦","prompt":"What vegetable is this?","options":["Broccoli","Lettuce","Corn","A pepper"],"answer":"Broccoli"},
{"type":"choice","section":"Choose the answer","skill":"Numbers","visual":"🌽 🌽 🌽","prompt":"How many ears of corn are there?","options":["Three","Two","Four","Five"],"answer":"Three"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🍅","prompt":"___ one tomato in the basket.","options":["There is","There are","They are","I am"],"answer":"There is"},
{"type":"choice","section":"Choose the answer","skill":"Food","visual":"🥬","prompt":"What green food is this?","options":["Lettuce","Chocolate","Bread","Rice"],"answer":"Lettuce"},
{"type":"choice","section":"Choose the answer","skill":"Likes","visual":"🍎","prompt":"Do you like apples? No, ___.","options":["I don't","I can't","I am not","I doesn't"],"answer":"I don't"},
{"type":"choice","section":"Choose the answer","skill":"Daily habits","visual":"🪥","prompt":"What do you use to clean your teeth?","options":["A toothbrush","A ruler","A comb","A spoon"],"answer":"A toothbrush"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🍳","prompt":"Sofia makes food. She can ___.","options":["cook","fly","skate","sleep"],"answer":"cook"},
{"type":"choice","section":"Choose the answer","skill":"Description","visual":"💇","prompt":"What do we call light yellow hair?","options":["Blonde","Dark","Red","Blue"],"answer":"Blonde"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Noah likes carrots. He can ride a bike. What can he do?","options":["Ride a bike","Play the piano","Cook dinner","Swim"],"answer":"Ride a bike"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🥗","prompt":"What's your favorite healthy snack?","options":["Fruit","Carrots","Yogurt","Something else"],"tip":"Tell a classmate: My favorite snack is…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🚲","prompt":"What would you like to do after class?","options":["Ride a bike","Play outside","Read a book","Something else"],"tip":"Ask a friend: Can you…?"}
],
"explorers2-a": [
{"type":"choice","section":"Warm up","skill":"School","visual":"🎒","prompt":"I carry my books in a ___.","options":["backpack","cup","plate","shoe"],"answer":"backpack"},
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"🤝","prompt":"Say hello to a new student.","options":["Welcome to our class!","Happy birthday!","Good night!","See you yesterday!"],"answer":"Welcome to our class!"},
{"type":"choice","section":"Choose the answer","skill":"Personal information","visual":"💬","prompt":"Ask for a first and last name.","options":["What's your full name?","How old are you?","Where are you?","How are you?"],"answer":"What's your full name?"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"🏫","prompt":"You and your friend ___ in group B.","options":["are","is","am","be"],"answer":"are"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦉","prompt":"Which bird is this?","options":["An owl","An eagle","A flamingo","A parakeet"],"answer":"An owl"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦩","prompt":"Which bird has long pink legs?","options":["A flamingo","An owl","A penguin","An eagle"],"answer":"A flamingo"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦜","prompt":"Which bird can copy sounds?","options":["A parrot","An ostrich","A penguin","A chicken"],"answer":"A parrot"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"🐦 🐦","prompt":"Look! ___ birds near us are small.","options":["These","This","That","It"],"answer":"These"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🦅","prompt":"An eagle can ___.","options":["fly","drive a car","read a book","play chess"],"answer":"fly"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Ava sees a toucan and an owl. Which has a big, colorful beak?","options":["A toucan","An owl","A duck","A swan"],"answer":"A toucan"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🐦","prompt":"Which bird would you like to see?","options":["Toucan","Owl","Flamingo","Another bird"],"tip":"Say: I'd like to see…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📚","prompt":"What's your favorite school activity?","options":["Reading","Drawing","Playing games","Something else"],"tip":"Ask your classmate about their favorite activity."}
],
"explorers2-b": [
{"type":"choice","section":"Warm up","skill":"Places","visual":"🏥","prompt":"Where do doctors work?","options":["A hospital","A library","A bank","A cinema"],"answer":"A hospital"},
{"type":"choice","section":"Warm up","skill":"Places","visual":"📚","prompt":"Where can you borrow books?","options":["A library","A restaurant","A police station","A bakery"],"answer":"A library"},
{"type":"choice","section":"Choose the answer","skill":"Places","visual":"✉️","prompt":"Where can you send a letter?","options":["A post office","A zoo","A school","A gym"],"answer":"A post office"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🏦 📚 🏪","prompt":"The library is ___ the bank and the store.","options":["between","under","inside","on"],"answer":"between"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🛣️","prompt":"The street is between the school and park. The school is ___ the park.","options":["across from","inside","under","between"],"answer":"across from"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🗺️","prompt":"___ is the restaurant? It's near the library.","options":["Where","Who","When","How old"],"answer":"Where"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🏠 🏠","prompt":"___ two houses next to the park.","options":["There are","There is","It is","I am"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Space","visual":"🌍","prompt":"Which planet do we live on?","options":["Earth","Mars","Jupiter","Saturn"],"answer":"Earth"},
{"type":"choice","section":"Choose the answer","skill":"Adjectives","visual":"🥶","prompt":"It's -5°C. It's ___.","options":["cold","hot","big","tall"],"answer":"cold"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🚀","prompt":"Zog lives on Mars. Where does he live?","options":["On Mars","On Earth","On the Moon","On Saturn"],"answer":"On Mars"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"👽","prompt":"You're an alien! What's your planet?","options":["Earth","Mars","Saturn","A made-up planet"],"tip":"Introduce your imaginary alien to the class."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏙️","prompt":"Where would you like to go this weekend?","options":["The library","The cinema","The park","Somewhere else"],"tip":"Ask your partner: Where would you like to go?"}
],
"explorers2-c": [
{"type":"choice","section":"Warm up","skill":"Food","visual":"🍔","prompt":"What's this?","options":["A hamburger","A salad","A pizza","A sandwich"],"answer":"A hamburger"},
{"type":"choice","section":"Warm up","skill":"Drinks","visual":"🍋","prompt":"What drink is made with lemons?","options":["Lemonade","Milk","Orange juice","Hot chocolate"],"answer":"Lemonade"},
{"type":"choice","section":"Choose the answer","skill":"Food","visual":"🥚","prompt":"What comes from a chicken?","options":["An egg","An apple","A carrot","A potato"],"answer":"An egg"},
{"type":"choice","section":"Choose the answer","skill":"Ordinal numbers","visual":"📅","prompt":"How do you say 21st?","options":["Twenty-first","Twelfth","Second","Twenty-second"],"answer":"Twenty-first"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🍳","prompt":"Look! Dad ___ dinner right now.","options":["is cooking","are cooking","am cooking","cook"],"answer":"is cooking"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"📺","prompt":"The children ___ TV at the moment.","options":["are watching","is watching","am watching","watches"],"answer":"are watching"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🎂","prompt":"Are they making a cake? Yes, ___.","options":["they are","they do","he is","I am"],"answer":"they are"},
{"type":"choice","section":"Choose the answer","skill":"Likes","visual":"🎨","prompt":"I love ___ pictures in my free time.","options":["painting","painted","paints","am paint"],"answer":"painting"},
{"type":"choice","section":"Choose the answer","skill":"Store sections","visual":"📖","prompt":"Which books tell stories about robots and space?","options":["Science fiction","Cookbooks","Sports magazines","Dictionaries"],"answer":"Science fiction"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🍽️","prompt":"Maya is cooking. Leo is making lemonade. What's Leo making?","options":["Lemonade","Chicken","Cake","Hamburgers"],"answer":"Lemonade"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎮","prompt":"What do you like doing after school?","options":["Playing video games","Reading","Cooking","Something else"],"tip":"Tell your partner: I like…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🍴","prompt":"What would you bring to a picnic?","options":["Sandwiches","Fruit","Cake","Something else"],"tip":"Ask a classmate what they would bring."}
],
"techteam1-a": [
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"👋","prompt":"Nice to meet you! What do you say?","options":["Nice to meet you, too!","It's Monday.","I'm eleven.","At school."],"answer":"Nice to meet you, too!"},
{"type":"choice","section":"Warm up","skill":"Personal information","visual":"🪪","prompt":"Mia Parker. What's her last name?","options":["Parker","Mia","Mia Parker","Miss"],"answer":"Parker"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🌎","prompt":"___ are you from? I'm from Canada.","options":["Where","What","Who","How old"],"answer":"Where"},
{"type":"choice","section":"Choose the answer","skill":"Nationalities","visual":"🇮🇹","prompt":"Leo is from Italy. He's ___.","options":["Italian","French","Brazilian","Canadian"],"answer":"Italian"},
{"type":"choice","section":"Choose the answer","skill":"Occupations","visual":"🎤","prompt":"A person who sings is a ___.","options":["singer","doctor","driver","scientist"],"answer":"singer"},
{"type":"choice","section":"Choose the answer","skill":"Personality","visual":"😂","prompt":"Ben makes us laugh. He's ___.","options":["funny","shy","quiet","sad"],"answer":"funny"},
{"type":"choice","section":"Choose the answer","skill":"Personality","visual":"💬","prompt":"Ella talks a lot. She's ___.","options":["talkative","silent","shy","sleepy"],"answer":"talkative"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"👫","prompt":"Are you and your friend in the club? Yes, ___.","options":["we are","they is","I is","he are"],"answer":"we are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🤔","prompt":"Ask what your friend is like.","options":["What's your friend like?","Where is your friend?","How old is your friend?","What's your friend's name?"],"answer":"What's your friend like?"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Jay is eleven. He loves music. How old is he?","options":["Eleven","Ten","Twelve","Thirteen"],"answer":"Eleven"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎭","prompt":"Which talent would you like to have?","options":["Singing","Acting","Dancing","Coding"],"tip":"Say: I'd like to be good at…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🤝","prompt":"What makes a good friend?","options":["Kindness","Humor","Honesty","Helping others"],"tip":"Tell the class what you value in a friend."}
],
"techteam1-b": [
{"type":"choice","section":"Warm up","skill":"Rooms","visual":"🍳","prompt":"Where do you cook?","options":["The kitchen","The bedroom","The garage","The bathroom"],"answer":"The kitchen"},
{"type":"choice","section":"Warm up","skill":"Rooms","visual":"🛋️","prompt":"Where do you watch TV at home?","options":["The living room","The bathroom","The kitchen","The attic"],"answer":"The living room"},
{"type":"choice","section":"Choose the answer","skill":"Rooms","visual":"🚿","prompt":"Where do you take a shower?","options":["In the bathroom","In the garden","In the hall","In the living room"],"answer":"In the bathroom"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🏠","prompt":"___ a big dining room in the house.","options":["There is","There are","They are","It has"],"answer":"There is"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🛏️ 🛏️","prompt":"___ two bedrooms upstairs.","options":["There are","There is","It is","This is"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🏡","prompt":"Is there a garage? No, ___.","options":["there isn't","there aren't","it isn't","I don't"],"answer":"there isn't"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🌳","prompt":"Are there trees in the park? Yes, ___.","options":["there are","there is","it is","we do"],"answer":"there are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🛏️","prompt":"___ bedrooms are there? There are four.","options":["How many","How much","How old","When"],"answer":"How many"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"📺","prompt":"The TV faces the sofa. It's ___ the sofa.","options":["in front of","under","inside","on top of"],"answer":"in front of"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Dan has one kitchen and three bedrooms. How many bedrooms?","options":["Three","One","Two","Four"],"answer":"Three"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏠","prompt":"Which place at home do you like most?","options":["My bedroom","The living room","The kitchen","The garden"],"tip":"Explain: I like… because…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🪴","prompt":"What would you put in your dream bedroom?","options":["A gaming desk","A bookshelf","Plants","Something else"],"tip":"Share your idea with a classmate."}
],
"techteam1-c": [
{"type":"choice","section":"Warm up","skill":"Days","visual":"📅","prompt":"Which day comes after Wednesday?","options":["Thursday","Tuesday","Friday","Monday"],"answer":"Thursday"},
{"type":"choice","section":"Warm up","skill":"Time of day","visual":"🌅","prompt":"When do we usually eat breakfast?","options":["In the morning","At midnight","In the evening","At night"],"answer":"In the morning"},
{"type":"choice","section":"Choose the answer","skill":"Routine","visual":"🪥","prompt":"I ___ my teeth every morning.","options":["brush","sweep","cook","watch"],"answer":"brush"},
{"type":"choice","section":"Choose the answer","skill":"Chores","visual":"🧹","prompt":"What do you do with a broom?","options":["Sweep the floor","Wash the dishes","Make the bed","Water the plants"],"answer":"Sweep the floor"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"🎸","prompt":"My brother ___ the guitar on Fridays.","options":["plays","play","playing","are play"],"answer":"plays"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"🏄","prompt":"We ___ surfing lessons on Saturdays.","options":["have","has","having","is have"],"answer":"have"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"💬","prompt":"Does Emma study English? Yes, ___.","options":["she does","she do","she is","he does"],"answer":"she does"},
{"type":"choice","section":"Choose the answer","skill":"Adverbs","visual":"📆","prompt":"I read before bed every day. I ___ read before bed.","options":["always","never","sometimes","rarely"],"answer":"always"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🕒","prompt":"___ does your class start? At six o'clock.","options":["What time","Where","Who","How many"],"answer":"What time"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Olivia plays piano on Friday and tennis on Tuesday. What does she do on Friday?","options":["She plays the piano.","She plays tennis.","She swims.","She sings."],"answer":"She plays the piano."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎵","prompt":"Which class would you like to take?","options":["Music","Dance","Sports","Art"],"tip":"Tell a friend what day you would like to have it."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌟","prompt":"What do you usually do on Sundays?","options":["Relax","Visit family","Play sports","Something else"],"tip":"Ask a partner: What do you do on Sundays?"}
],
"techteam2-a": [
{"type":"choice","section":"Warm up","skill":"Technology","visual":"⌨️","prompt":"What do you use to type on a computer?","options":["A keyboard","A webcam","A speaker","A microphone"],"answer":"A keyboard"},
{"type":"choice","section":"Warm up","skill":"Technology","visual":"🎙️","prompt":"What records your voice?","options":["A microphone","A monitor","A keyboard","A mouse"],"answer":"A microphone"},
{"type":"choice","section":"Choose the answer","skill":"Technology","visual":"🎮","prompt":"What do you use to play video games?","options":["A joystick","A printer","A speaker","A light bulb"],"answer":"A joystick"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"🖱️ 🖱️","prompt":"___ two mice here are for sale.","options":["These","This","That","It"],"answer":"These"},
{"type":"choice","section":"Choose the answer","skill":"Quantities","visual":"🛒","prompt":"Look at all these products! There are ___ items.","options":["a lot of","any","one","a little"],"answer":"a lot of"},
{"type":"choice","section":"Choose the answer","skill":"Some / any","visual":"🎧","prompt":"Are there ___ headphones in the store?","options":["any","a","an","much"],"answer":"any"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"📦","prompt":"There ___ three boxes on the shelf.","options":["are","is","am","be"],"answer":"are"},
{"type":"choice","section":"Choose the answer","skill":"Prices","visual":"💵","prompt":"___ is this tablet? It's $120.","options":["How much","How many","How old","What time"],"answer":"How much"},
{"type":"choice","section":"Choose the answer","skill":"Recycling","visual":"♻️","prompt":"What helps the planet?","options":["Recycle paper.","Throw trash in rivers.","Waste water.","Break glass in the street."],"answer":"Recycle paper."},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🛍️","prompt":"Mouse: $15. Webcam: $40. How much is the webcam?","options":["$40","$15","$55","$25"],"answer":"$40"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"💻","prompt":"Which device would you like to have?","options":["A tablet","A laptop","A webcam","Something else"],"tip":"Explain what you would use it for."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"♻️","prompt":"Which good habit can you try?","options":["Recycle paper","Reuse a bottle","Save water","Save electricity"],"tip":"Tell a partner which habit you choose."}
],
"techteam2-b": [
{"type":"choice","section":"Warm up","skill":"Telling time","visual":"⏰","prompt":"What time is 8:15?","options":["A quarter past eight","A quarter to eight","Half past eight","Eight o'clock"],"answer":"A quarter past eight"},
{"type":"choice","section":"Warm up","skill":"Telling time","visual":"⏰","prompt":"What time is 3:45?","options":["A quarter to four","A quarter past four","Half past three","Four o'clock"],"answer":"A quarter to four"},
{"type":"choice","section":"Choose the answer","skill":"Telling time","visual":"⏰","prompt":"What time is 10:30?","options":["Half past ten","A quarter past ten","A quarter to ten","Ten o'clock"],"answer":"Half past ten"},
{"type":"choice","section":"Choose the answer","skill":"Telling time","visual":"⏰","prompt":"What time is 6:10?","options":["Ten past six","Ten to six","Six thirty","Six o'clock"],"answer":"Ten past six"},
{"type":"choice","section":"Choose the answer","skill":"Schedules","visual":"📅","prompt":"My swimming lesson is ___ Monday.","options":["on","in","at","to"],"answer":"on"},
{"type":"choice","section":"Choose the answer","skill":"Schedules","visual":"⏱️","prompt":"The dance lesson starts ___ five o'clock.","options":["at","on","in","from"],"answer":"at"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"🎸","prompt":"___ your sister play the guitar?","options":["Does","Do","Is","Are"],"answer":"Does"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🏀","prompt":"Do you play basketball? Yes, ___.","options":["I do","I does","I am","you do"],"answer":"I do"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🖌️","prompt":"Look! She ___ a picture right now.","options":["is painting","paints","are painting","paint"],"answer":"is painting"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Lunch is at noon. The game starts at 4 p.m. When is the game?","options":["At four in the afternoon","At noon","At four in the morning","At midnight"],"answer":"At four in the afternoon"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🕒","prompt":"What's your favorite time of day?","options":["Morning","Afternoon","Evening","Night"],"tip":"Tell the class why."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏅","prompt":"What would you do on Friday?","options":["Swimming","Dance","Soccer","Something else"],"tip":"Say: My… class is on Friday at…"}
],
"techteam2-c": [
{"type":"choice","section":"Warm up","skill":"Farm animals","visual":"🐄","prompt":"Which animal gives us milk?","options":["A cow","A rooster","A horse","A sheepdog"],"answer":"A cow"},
{"type":"choice","section":"Warm up","skill":"Zoo animals","visual":"🦓","prompt":"Which animal has black and white stripes?","options":["A zebra","A tiger","A giraffe","A lion"],"answer":"A zebra"},
{"type":"choice","section":"Choose the answer","skill":"Zoo animals","visual":"🦒","prompt":"Which animal has a very long neck?","options":["A giraffe","An elephant","A bear","A monkey"],"answer":"A giraffe"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🐎","prompt":"What can you do with a horse?","options":["Ride it","Fly with it","Drive it like a car","Read with it"],"answer":"Ride it"},
{"type":"choice","section":"Choose the answer","skill":"Food & drinks","visual":"🧃","prompt":"I'm thirsty. I want ___, please.","options":["some juice","a hamburger","a pencil","some bread"],"answer":"some juice"},
{"type":"choice","section":"Choose the answer","skill":"Quantities","visual":"🍎 🍎 🍎","prompt":"Look! There are ___ apples.","options":["some","any","a","an"],"answer":"some"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🍕","prompt":"Look at the boy! He ___ pizza now.","options":["is eating","are eating","eat","eats"],"answer":"is eating"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🥤","prompt":"The girls ___ water right now.","options":["are drinking","is drinking","drinks","drink"],"answer":"are drinking"},
{"type":"choice","section":"Choose the answer","skill":"Preferences","visual":"🍓","prompt":"I like strawberries more than bananas. I ___ strawberries.","options":["prefer","hate","can't","am"],"answer":"prefer"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Rosa is feeding chickens. Max is riding a horse. What's Rosa doing?","options":["Feeding chickens","Riding a horse","Milking a cow","Playing soccer"],"answer":"Feeding chickens"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🐘","prompt":"What animal would you like to see?","options":["Elephant","Giraffe","Zebra","Another animal"],"tip":"Say: I'd like to see… and ask a classmate."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎡","prompt":"What would you like to do with your family?","options":["Visit a farm","Go to a park","Have a picnic","Something else"],"tip":"Tell your partner about a fun family activity."}
]
});
Object.assign(PACK_LABELS, {"explorers1-a":"Round A · Friends & family","explorers1-b":"Round B · My home & talents","explorers1-c":"Round C · Healthy habits","explorers2-a":"Round A · Back to school & birds","explorers2-b":"Round B · Around town & space","explorers2-c":"Round C · Food & free time","techteam1-a":"Round A · Meet the club","techteam1-b":"Round B · Home & neighborhood","techteam1-c":"Round C · My busy week","techteam2-a":"Round A · At the tech store","techteam2-b":"Round B · Time & activities","techteam2-c":"Round C · Animals & family fun"});
Object.assign(PACKS, {"jumpin-a":[{"type":"choice","section":"Warm up","skill":"Clothes","visual":"👕","prompt":"What is it?","answer":"A T-shirt","options":["A dress","A T-shirt","A coat","A skirt"]},{"type":"choice","section":"Warm up","skill":"Clothes","visual":"🕶️","prompt":"What are these?","answer":"Sunglasses","options":["Gloves","Sunglasses","Sneakers","Shorts"]},{"type":"choice","section":"Choose the answer","skill":"Clothes","visual":"🧥","prompt":"It's cold. What should I wear?","answer":"A coat","options":["Sandals","A swimsuit","A coat","Sunglasses"]},{"type":"choice","section":"Choose the answer","skill":"Colors","visual":"🧢","prompt":"What is it?","answer":"A cap","options":["A cap","A sweater","A belt","A sock"]},{"type":"choice","section":"Choose the answer","skill":"Appearance","visual":"👧","prompt":"Mia has long hair. Her hair isn't ___.","answer":"short","options":["long","dark","short","brown"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"👟","prompt":"She ___ sneakers today.","answer":"is wearing","options":["wear","is wearing","am wearing","are wearing"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🎂","prompt":"Max is twelve. How old is Max?","answer":"Twelve","options":["At home","On Monday","Twelve","Fine"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"📖","prompt":"Look! Ben ___ a book.","answer":"is reading","options":["read","is reading","are reading","reads"]},{"type":"choice","section":"Choose the answer","skill":"Appearance","visual":"👓","prompt":"What does Leo look like?","answer":"He's tall.","options":["He's hungry.","He likes soccer.","He's at school.","He's tall."]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"👗","prompt":"Anna has a red dress and black shoes. What color are her shoes?","answer":"Black","options":["Blue","Black","White","Red"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"👚","prompt":"What do you like to wear?","tip":"Describe your favorite outfit.","options":["Jeans","A T-shirt","A dress","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"👫","prompt":"Describe a friend.","tip":"Say two things about a friend.","options":["Tall","Short","Long hair","Curly hair"]}],"jumpin-b":[{"type":"choice","section":"Warm up","skill":"Home","visual":"🛏️","prompt":"Where do you sleep?","answer":"Bedroom","options":["Garden","Garage","Bedroom","Kitchen"]},{"type":"choice","section":"Warm up","skill":"Home","visual":"🛋️","prompt":"Where is the sofa?","answer":"Living room","options":["Garage","Kitchen","Living room","Bathroom"]},{"type":"choice","section":"Choose the answer","skill":"Home","visual":"🍽️","prompt":"Where do you eat dinner?","answer":"Dining room","options":["Bedroom","Bathroom","Dining room","Garage"]},{"type":"choice","section":"Choose the answer","skill":"There is / are","visual":"🛏️","prompt":"There ___ two beds upstairs.","answer":"are","options":["are","is","be","am"]},{"type":"choice","section":"Choose the answer","skill":"There is / are","visual":"🚿","prompt":"There ___ one bathroom downstairs.","answer":"is","options":["is","am","are","have"]},{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"📦","prompt":"The toy is inside the box. It's ___ the box.","answer":"in","options":["under","on","in","next to"]},{"type":"choice","section":"Choose the answer","skill":"Frequency","visual":"📅","prompt":"I study English every day. I ___ study English.","answer":"always","options":["never","always","once","rarely"]},{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🎨","prompt":"I'm good at ___.","answer":"drawing","options":["am draw","draw","draws","drawing"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🏞️","prompt":"___ is your favorite place?","answer":"What","options":["Who","How many","What","When"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🏠","prompt":"Sam's house has two bedrooms and one garage. How many bedrooms?","answer":"Two","options":["Two","Three","Four","One"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏡","prompt":"What's in your bedroom?","tip":"Describe your room.","options":["A bed","A desk","A wardrobe","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎸","prompt":"What are you good at?","tip":"Tell a friend what you can do.","options":["Music","Sports","Art","Something else"]}],"jumpin-c":[{"type":"choice","section":"Warm up","skill":"Food","visual":"🍝","prompt":"What is it?","answer":"Pasta","options":["Soup","Pasta","Bread","Rice"]},{"type":"choice","section":"Warm up","skill":"Food","visual":"🍉","prompt":"Which is a fruit?","answer":"Watermelon","options":["Watermelon","Bread","Chicken","Cheese"]},{"type":"choice","section":"Choose the answer","skill":"Drinks","visual":"🥛","prompt":"What is it?","answer":"Milk","options":["Juice","Milk","Tea","Coffee"]},{"type":"choice","section":"Choose the answer","skill":"Dessert","visual":"🍦","prompt":"Which is a dessert?","answer":"Ice cream","options":["Ice cream","Rice","Salad","Soup"]},{"type":"choice","section":"Choose the answer","skill":"Requests","visual":"🍞","prompt":"Can you pass the bread, please?","answer":"Here you are.","options":["Here you are.","I'm nine.","It's Monday.","No, I'm not."]},{"type":"choice","section":"Choose the answer","skill":"Offers","visual":"🍋","prompt":"Would you like some lemonade?","answer":"Yes, please.","options":["Yes, I am.","I can swim.","It's yellow.","Yes, please."]},{"type":"choice","section":"Choose the answer","skill":"Food","visual":"🧃","prompt":"I'd like some juice, ___.","answer":"please","options":["there","yesterday","please","never"]},{"type":"choice","section":"Choose the answer","skill":"Preferences","visual":"🍕","prompt":"What's your favorite food?","answer":"Pizza","options":["At night","At home","Ten","Pizza"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🍰","prompt":"What would you like for dessert?","answer":"Some cake.","options":["A pencil.","Some cake.","A glass of water.","A sandwich bag."]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🍽️","prompt":"Tom wants rice and beans. Lily wants soup. What does Lily want?","answer":"Soup","options":["Beans","Soup","Rice","Pizza"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🥗","prompt":"What would you like for lunch?","tip":"Order your lunch politely.","options":["Salad","Pasta","Rice and beans","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🥤","prompt":"What's your favorite drink?","tip":"Ask a partner the same question.","options":["Water","Juice","Milk","Something else"]}],"runup-a":[{"type":"choice","section":"Warm up","skill":"Sports","visual":"🏐","prompt":"What sport is it?","answer":"Volleyball","options":["Tennis","Judo","Volleyball","Soccer"]},{"type":"choice","section":"Warm up","skill":"Activities","visual":"🧗","prompt":"What activity is this?","answer":"Climbing","options":["Dancing","Swimming","Climbing","Skating"]},{"type":"choice","section":"Choose the answer","skill":"Activities","visual":"🤿","prompt":"What do you do with a mask underwater?","answer":"Snorkel","options":["Skate","Run","Snorkel","Climb"]},{"type":"choice","section":"Choose the answer","skill":"Nature","visual":"🥾","prompt":"What shoes are best for a long hike?","answer":"Hiking boots","options":["Hiking boots","Swim fins","A tie","Slippers"]},{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🏊","prompt":"Can you swim? Yes, I ___.","answer":"can","options":["am","have","do","can"]},{"type":"choice","section":"Choose the answer","skill":"Sports","visual":"⚽","prompt":"He ___ soccer on Saturdays.","answer":"plays","options":["playing","plays","is play","play"]},{"type":"choice","section":"Choose the answer","skill":"Activities","visual":"♻️","prompt":"What can we recycle?","answer":"Paper","options":["Sunlight","Paper","Wind","Smoke"]},{"type":"choice","section":"Choose the answer","skill":"Requests","visual":"🎾","prompt":"Let's play tennis!","answer":"Great idea!","options":["Great idea!","It's a desk.","I'm ten.","It's blue."]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🚴","prompt":"Look! They're ___ bikes.","answer":"riding","options":["ride","rode","riding","rides"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🏕️","prompt":"Nina likes trekking. Dan likes judo. Who likes walking in nature?","answer":"Nina","options":["Dan","Both","Nina","Neither"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏅","prompt":"Which sport do you enjoy?","tip":"Explain why you like it.","options":["Soccer","Volleyball","Swimming","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌳","prompt":"What can we do outdoors?","tip":"Invite a friend to join you.","options":["Hike","Ride a bike","Play games","Observe nature"]}],"runup-b":[{"type":"choice","section":"Warm up","skill":"Simple past","visual":"📅","prompt":"Yesterday I ___ my aunt. (visit)","answer":"visited","options":["visits","visiting","visited","visit"]},{"type":"choice","section":"Warm up","skill":"Simple past","visual":"🚗","prompt":"We ___ the car last Sunday. (wash)","answer":"washed","options":["wash","washes","washing","washed"]},{"type":"choice","section":"Choose the answer","skill":"Simple past","visual":"🚶","prompt":"He ___ to school yesterday. (walk)","answer":"walked","options":["walking","walks","walk","walked"]},{"type":"choice","section":"Choose the answer","skill":"Past negative","visual":"📺","prompt":"I ___ watch TV last night.","answer":"didn't","options":["don't","am not","didn't","doesn't"]},{"type":"choice","section":"Choose the answer","skill":"Past questions","visual":"🏠","prompt":"___ you stay home yesterday?","answer":"Did","options":["Did","Does","Are","Do"]},{"type":"choice","section":"Choose the answer","skill":"Past short answers","visual":"🎮","prompt":"Did Mia play games? Yes, she ___.","answer":"did","options":["is","does","can","did"]},{"type":"choice","section":"Choose the answer","skill":"There is / are","visual":"🎁","prompt":"There ___ a prize for the winner.","answer":"is","options":["is","are","be","am"]},{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"📺","prompt":"The show ___ every Friday.","answer":"starts","options":["start","started","starts","starting"]},{"type":"choice","section":"Choose the answer","skill":"Time","visual":"⏰","prompt":"What time is 7:30?","answer":"Half past seven","options":["Half past seven","A quarter to seven","Seven o'clock","Half past eight"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"On Tuesday, Eva visited a museum. On Friday, she stayed home. When did she visit the museum?","answer":"Tuesday","options":["Friday","Tuesday","Monday","Sunday"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📅","prompt":"What did you do yesterday?","tip":"Use a past-tense sentence.","options":["Played games","Studied","Visited family","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎁","prompt":"What would you like to win?","tip":"Tell your group why.","options":["A book","A game","A medal","Something else"]}],"runup-c":[{"type":"choice","section":"Warm up","skill":"Routines","visual":"🛏️","prompt":"I ___ up at seven every day.","answer":"wake","options":["eat","play","wear","wake"]},{"type":"choice","section":"Warm up","skill":"Time","visual":"☀️","prompt":"My class starts at 8 a.m. When is it?","answer":"In the morning","options":["At midnight","In the morning","In the evening","At noon"]},{"type":"choice","section":"Choose the answer","skill":"Obligation","visual":"📚","prompt":"I have a test tomorrow. I have to ___.","answer":"study","options":["sleep all day","study","lose my book","skip school"]},{"type":"choice","section":"Choose the answer","skill":"Schedules","visual":"📅","prompt":"I have English ___ Tuesdays.","answer":"on","options":["at","on","to","in"]},{"type":"choice","section":"Choose the answer","skill":"Schedules","visual":"🕓","prompt":"The class ends ___ four.","answer":"at","options":["at","in","on","of"]},{"type":"choice","section":"Choose the answer","skill":"Clothes","visual":"👖","prompt":"What are these?","answer":"Jeans","options":["Gloves","Shoes","Jeans","Socks"]},{"type":"choice","section":"Choose the answer","skill":"Clothes","visual":"👗","prompt":"What is it?","answer":"A dress","options":["A shirt","A dress","A cap","A jacket"]},{"type":"choice","section":"Choose the answer","skill":"Free time","visual":"🎬","prompt":"We ___ movies in our free time.","answer":"watch","options":["ride","watch","wear","listen"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🏫","prompt":"Where do you study?","answer":"At school.","options":["At seven.","On Monday.","I'm fine.","At school."]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🕒","prompt":"Max has lunch at 12:00 and soccer at 3:00. When does he play soccer?","answer":"At three","options":["At noon","At six","At three","At ten"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🚲","prompt":"What do you do after school?","tip":"Describe your afternoon.","options":["Ride a bike","Read","Play soccer","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎢","prompt":"Where would you like to go on vacation?","tip":"Tell a friend your plan.","options":["Theme park","Beach","Mountains","Something else"]}],"connect1-a":[{"type":"choice","section":"Warm up","skill":"Short answers","visual":"🎸","prompt":"Can you play the guitar? Yes, ___.","answer":"I can","options":["I have","I can","I am","I do"]},{"type":"choice","section":"Warm up","skill":"Short answers","visual":"🎤","prompt":"Does Ava sing? Yes, she ___.","answer":"does","options":["can","is","does","do"]},{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"💃","prompt":"Are they dancing? No, they ___.","answer":"aren't","options":["can't","aren't","don't","didn't"]},{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🖌️","prompt":"She can ___ very well.","answer":"paint","options":["painted","paints","paint","painting"]},{"type":"choice","section":"Choose the answer","skill":"Frequency","visual":"📅","prompt":"I play tennis every day. I ___ play tennis.","answer":"always","options":["always","hardly ever","rarely","never"]},{"type":"choice","section":"Choose the answer","skill":"Frequency","visual":"🎮","prompt":"I don't play games at all. I ___ play games.","answer":"never","options":["usually","often","never","always"]},{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"📸","prompt":"My brother ___ photos at weekends.","answer":"takes","options":["take","is take","taking","takes"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🎹","prompt":"Right now, Kim ___ the piano.","answer":"is playing","options":["play","is playing","are playing","plays"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🎙️","prompt":"___ can sing well? Mia can.","answer":"Who","options":["When","Who","Where","How many"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Leo writes for the school newspaper. Ella sings in a band. Who is a writer?","answer":"Leo","options":["Ella","Neither","Both","Leo"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎨","prompt":"What's your talent?","tip":"Describe your talent.","options":["Drawing","Singing","Dancing","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🛹","prompt":"What do you usually do on weekends?","tip":"Use a frequency word.","options":["Skateboard","Ride a bike","Take photos","Something else"]}],"connect1-b":[{"type":"choice","section":"Warm up","skill":"Home","visual":"🏊","prompt":"Where can you swim at home?","answer":"A swimming pool","options":["A swimming pool","A garage","A bedroom","A kitchen"]},{"type":"choice","section":"Warm up","skill":"Home","visual":"🚗","prompt":"Where do you park a car?","answer":"A garage","options":["A balcony","A bathroom","A bedroom","A garage"]},{"type":"choice","section":"Choose the answer","skill":"There is / are","visual":"🏡","prompt":"There ___ a garden behind the house.","answer":"is","options":["is","were","am","are"]},{"type":"choice","section":"Choose the answer","skill":"There is / are","visual":"🚪","prompt":"There ___ four doors downstairs.","answer":"are","options":["was","is","are","am"]},{"type":"choice","section":"Choose the answer","skill":"Past there is / are","visual":"🏠","prompt":"Last year, there ___ one bedroom.","answer":"was","options":["was","be","were","are"]},{"type":"choice","section":"Choose the answer","skill":"Past there is / are","visual":"🪟","prompt":"There ___ three windows in the old house.","answer":"were","options":["be","is","were","was"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🛏️","prompt":"How many bedrooms are there?","answer":"Three.","options":["Upstairs.","Blue.","Three.","Very big."]},{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🍳","prompt":"The garage is beside the kitchen. It's ___ the kitchen.","answer":"next to","options":["above","next to","under","inside"]},{"type":"choice","section":"Choose the answer","skill":"Plurals","visual":"🚿","prompt":"One bathroom, two ___.","answer":"bathrooms","options":["bathroom's","bathroomes","bathroom","bathrooms"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🏠","prompt":"Our old house had one floor. Our new house has two floors. Which house is taller?","answer":"The new house","options":["The old house","The new house","Both are the same","Neither has a floor"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏡","prompt":"What would your dream house have?","tip":"Describe your dream house.","options":["A pool","A garden","A game room","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🪴","prompt":"What's your favorite room?","tip":"Explain why.","options":["Bedroom","Living room","Kitchen","Something else"]}],"connect1-c":[{"type":"choice","section":"Warm up","skill":"Present continuous","visual":"🏀","prompt":"Which sport uses this ball?","answer":"Basketball","options":["Volleyball","Tennis","Basketball","Chess"]},{"type":"choice","section":"Warm up","skill":"Present continuous","visual":"🧑‍🍳","prompt":"He ___ dinner now.","answer":"is cooking","options":["are cooking","cooks","cook","is cooking"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"📚","prompt":"I ___ for a test at the moment.","answer":"am studying","options":["studies","is studying","am studying","study"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🎸","prompt":"We ___ at the talent show now.","answer":"are performing","options":["is performing","perform","performs","are performing"]},{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🏃","prompt":"Look! The dog ___ in the park.","answer":"is running","options":["are running","run","is running","runs"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"📷","prompt":"What ___ she doing?","answer":"is","options":["is","are","does","do"]},{"type":"choice","section":"Choose the answer","skill":"Grammar","visual":"📅","prompt":"I usually walk, but today I ___ a bus.","answer":"am taking","options":["take every day","takes","am taking","taking"]},{"type":"choice","section":"Choose the answer","skill":"School","visual":"📰","prompt":"Where can you read school news?","answer":"In a newspaper","options":["Under a bed","On a shoe","In a fridge","In a newspaper"]},{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🎭","prompt":"Where is Tim performing?","answer":"On the stage.","options":["A singer.","On the stage.","At five o'clock.","Yes, he is."]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Amy can play piano. Today she's singing at the show. What is she doing today?","answer":"Singing","options":["Running","Singing","Playing piano","Writing"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎤","prompt":"What could you do at a talent show?","tip":"Tell a classmate your idea.","options":["Sing","Dance","Play music","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📷","prompt":"What are you doing now?","tip":"Use an -ing verb.","options":["Studying","Talking","Playing a game","Something else"]}],"connect2-a":[{"type":"choice","section":"Warm up","skill":"Simple past","visual":"🍳","prompt":"I ___ eggs for breakfast yesterday. (have)","answer":"had","options":["have","having","has","had"]},{"type":"choice","section":"Warm up","skill":"Simple past","visual":"🚶","prompt":"We ___ to the park last weekend. (go)","answer":"went","options":["go","went","goes","going"]},{"type":"choice","section":"Choose the answer","skill":"Past questions","visual":"🎬","prompt":"What ___ you watch last night?","answer":"did","options":["are","do","were","did"]},{"type":"choice","section":"Choose the answer","skill":"Past continuous","visual":"📚","prompt":"At 8 yesterday, I ___ a book.","answer":"was reading","options":["was reading","am reading","read now","were reading"]},{"type":"choice","section":"Choose the answer","skill":"Past continuous","visual":"⚽","prompt":"They ___ soccer when it started raining.","answer":"were playing","options":["was playing","plays","are playing","were playing"]},{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"📅","prompt":"She usually ___ her homework after class.","answer":"does","options":["does","did yesterday","do","doing"]},{"type":"choice","section":"Choose the answer","skill":"Subjects","visual":"🧪","prompt":"In which subject do we study experiments?","answer":"Science","options":["History","Music","Art","Science"]},{"type":"choice","section":"Choose the answer","skill":"Responsibilities","visual":"🧹","prompt":"I have to ___ my room.","answer":"clean","options":["cleaned","clean","cleaning","cleans"]},{"type":"choice","section":"Choose the answer","skill":"Past negative","visual":"🎮","prompt":"He ___ play yesterday.","answer":"didn't","options":["wasn't","doesn't","isn't","didn't"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"At noon, Max was cooking. At one, he ate lunch. What was he doing at noon?","answer":"Cooking","options":["Studying","Sleeping","Cooking","Eating lunch"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📅","prompt":"What did you do last weekend?","tip":"Tell your group in the past tense.","options":["Visited friends","Played sports","Studied","Something else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📚","prompt":"What's your favorite school subject?","tip":"Give one reason.","options":["Science","Math","English","Something else"]}],"connect2-b":[{"type":"choice","section":"Warm up","skill":"Future plans","visual":"✈️","prompt":"I'm going ___ travel next month.","answer":"to","options":["on","at","for","to"]},{"type":"choice","section":"Warm up","skill":"Future plans","visual":"🏖️","prompt":"They ___ going to visit the beach.","answer":"are","options":["be","are","am","is"]},{"type":"choice","section":"Choose the answer","skill":"Future questions","visual":"🗺️","prompt":"___ are you going to stay? At a hotel.","answer":"Where","options":["Who","Where","When","How many"]},{"type":"choice","section":"Choose the answer","skill":"Future questions","visual":"📅","prompt":"___ are you going to leave? Tomorrow.","answer":"When","options":["When","Where","Who","What"]},{"type":"choice","section":"Choose the answer","skill":"Travel","visual":"🧳","prompt":"What do you pack your clothes in?","answer":"A suitcase","options":["A suitcase","A wallet","A notebook","A plate"]},{"type":"choice","section":"Choose the answer","skill":"Travel","visual":"🎫","prompt":"You need a ___ to board a plane.","answer":"ticket","options":["pencil","recipe","menu","ticket"]},{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🏙️","prompt":"The hotel is close to the museum. It's ___ it.","answer":"near","options":["under","near","inside","above"]},{"type":"choice","section":"Choose the answer","skill":"Future plans","visual":"📸","prompt":"I'll ___ photos to my friends.","answer":"send","options":["sending","sends","send","sent"]},{"type":"choice","section":"Choose the answer","skill":"Vocabulary","visual":"📅","prompt":"I have five activities today. My schedule is ___.","answer":"busy","options":["empty","asleep","broken","busy"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Ella will stay in Peru for two weeks. How long will she stay?","answer":"Two weeks","options":["One month","Two weeks","Two days","One week"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌍","prompt":"Where are you going to go on vacation?","tip":"Describe your trip.","options":["Beach","Countryside","Another city","Somewhere else"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎉","prompt":"What are you going to do this weekend?","tip":"Use going to.","options":["See friends","Watch a movie","Play sports","Something else"]}],"connect2-c":[{"type":"choice","section":"Warm up","skill":"Community","visual":"🏙️","prompt":"Where can you see paintings?","answer":"At a museum","options":["At a bakery","At a museum","At a stadium","At a bus stop"]},{"type":"choice","section":"Warm up","skill":"Community","visual":"⚽","prompt":"Where can fans watch a soccer match?","answer":"A stadium","options":["A library","A hotel","A hospital","A stadium"]},{"type":"choice","section":"Choose the answer","skill":"Environment","visual":"♻️","prompt":"Which habit saves resources?","answer":"Reusing bottles","options":["Wasting water","Leaving lights on","Littering","Reusing bottles"]},{"type":"choice","section":"Choose the answer","skill":"Charity","visual":"🎁","prompt":"What does a charity do?","answer":"Helps people in need","options":["Helps people in need","Wastes food","Sells only games","Closes schools"]},{"type":"choice","section":"Choose the answer","skill":"Vocabulary","visual":"👥","prompt":"The hall had no empty seats. It was ___.","answer":"full","options":["empty","full","tiny","silent"]},{"type":"choice","section":"Choose the answer","skill":"Past tense","visual":"🧸","prompt":"We ___ toys for charity last week. (collect)","answer":"collected","options":["collect","collects","collecting","collected"]},{"type":"choice","section":"Choose the answer","skill":"Party plans","visual":"🎉","prompt":"We need to ___ invitations.","answer":"send","options":["sent","sends","send","sending"]},{"type":"choice","section":"Choose the answer","skill":"Budget","visual":"💵","prompt":"A party budget tells us how much ___ we can spend.","answer":"money","options":["music","time in bed","money","water"]},{"type":"choice","section":"Choose the answer","skill":"Future plans","visual":"🎂","prompt":"We're going to ___ a cake.","answer":"make","options":["made","makes","making","make"]},{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"The party starts at 6. Music starts at 7. What starts first?","answer":"The party","options":["Neither","The music","The party","Both at once"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎈","prompt":"What would you plan for a party?","tip":"Explain your plan.","options":["Games","Music","Food","Decorations"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🤝","prompt":"How can you help your community?","tip":"Suggest one helpful action.","options":["Donate toys","Recycle","Clean a park","Something else"]}],"challenge1-a":[{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"📚","prompt":"A story with pictures and speech bubbles is a ___.","answer":"comic","aliases":["comic strip"],"hint":"A type of illustrated story.","pattern":"c _ _ _ _","wordCards":["novel","comic","newspaper"]},{"type":"text","section":"Write the answer","skill":"Simple past","visual":"💻","prompt":"They ___ a website last year.","answer":"created","aliases":[],"hint":"Past simple of create.","wordCards":["create","created","creating"]},{"type":"text","section":"Write the answer","skill":"Future plans","visual":"✈️","prompt":"I'm going ___ travel abroad.","answer":"to","aliases":[],"hint":"Use the infinitive marker before the verb.","wordCards":["to","at","from"]},{"type":"text","section":"Write the answer","skill":"Future plans","visual":"📅","prompt":"Next month, we ___ going to move.","answer":"are","aliases":[],"hint":"Use the present form of be with we.","wordCards":["am","are","is"]},{"type":"text","section":"Write the answer","skill":"Future plans","visual":"🧳","prompt":"I'll stay there ___ three weeks.","answer":"for","aliases":[],"hint":"Use a preposition for a period of time.","wordCards":["for","since","at"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌎","prompt":"Travel to another country = travel ___.","answer":"abroad","aliases":[],"hint":"Think of a word for overseas.","pattern":"a _ _ _ _ _","wordCards":["indoors","nearby","abroad"]},{"type":"text","section":"Write the answer","skill":"Present simple","visual":"📖","prompt":"She ___ comics.","answer":"doesn't like","aliases":["does not like"],"hint":"Negative of like in the present simple.","wordCards":["doesn't like","don’t like","isn’t like"]},{"type":"text","section":"Write the answer","skill":"Future","visual":"📚","prompt":"I'll continue ___ English.","answer":"studying","aliases":[],"hint":"Use the -ing form of study.","wordCards":["studying","studied","study"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌟","prompt":"A famous person is a ___.","answer":"celebrity","aliases":["star"],"hint":"Think of a person known by the public.","pattern":"c _ _ _ _ _ _ _ _","wordCards":["character","celebrity","audience"]},{"type":"text","section":"Write the answer","skill":"Reading","visual":"📖","prompt":"Jo moved to Chile. Where did she move?","answer":"Chile","aliases":[],"hint":"Write the name of the country.","wordCards":["Peru","Mexico","Chile"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📚","prompt":"What do you enjoy reading?","tip":"Describe a book, comic or story and say why."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"✈️","prompt":"Plan a trip abroad.","tip":"Say where, when and who with."}],"challenge1-b":[{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🌍","prompt":"___ you ever visited Chile?","answer":"Have","aliases":[],"hint":"Present perfect: start with the auxiliary verb.","wordCards":["Did","Have","Has"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"✉️","prompt":"She ___ the invitation.","answer":"has sent","aliases":["'s sent"],"hint":"Present perfect of send: auxiliary + past participle.","wordCards":["has sent","have sent","has send"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"📚","prompt":"He's ___ three books.","answer":"written","aliases":[],"hint":"Past participle of write.","wordCards":["wrote","write","written"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🏆","prompt":"He's trained ___ 2022.","answer":"since","aliases":[],"hint":"2022 is a starting point, not a duration.","wordCards":["since","during","for"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"⏳","prompt":"I've lived here ___ two years.","answer":"for","aliases":[],"hint":"Two years is a period of time.","wordCards":["since","for","at"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🍣","prompt":"I've never ___ sushi.","answer":"tried","aliases":[],"hint":"Past participle of try.","wordCards":["try","trying","tried"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🎬","prompt":"Have you ever ___ a live show?","answer":"seen","aliases":[],"hint":"Past participle of see.","wordCards":["saw","see","seen"]},{"type":"text","section":"Write the answer","skill":"Past simple","visual":"🎸","prompt":"They ___ at the concert last night.","answer":"were","aliases":[],"hint":"Past form of be with they.","wordCards":["are","were","was"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🏅","prompt":"Two times = ___","answer":"twice","aliases":[],"hint":"One word for doing something two times.","pattern":"t _ _ _ _","wordCards":["once","twice","thrice"]},{"type":"text","section":"Write the answer","skill":"Reading","visual":"📖","prompt":"Nora has won two awards. How many awards?","answer":"two","aliases":["2","two awards"],"hint":"Write the number or the number word.","wordCards":["one","three","two"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏆","prompt":"What is an achievement you're proud of?","tip":"Tell your group about it."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌎","prompt":"Have you ever tried a new sport?","tip":"Describe the experience or a sport you'd like to try."}],"challenge1-c":[{"type":"text","section":"Write the answer","skill":"Past continuous","visual":"📞","prompt":"I ___ when the phone rang.","answer":"was talking","aliases":[],"hint":"Past continuous of talk: be + verb-ing.","wordCards":["were talking","was talked","was talking"]},{"type":"text","section":"Write the answer","skill":"Past simple","visual":"🚪","prompt":"He was cooking when we ___.","answer":"arrived","aliases":[],"hint":"Past simple of arrive.","wordCards":["arrived","arriving","arrive"]},{"type":"text","section":"Write the answer","skill":"Past continuous","visual":"🌧️","prompt":"They ___ when it started raining.","answer":"were walking","aliases":[],"hint":"Past continuous of walk: be + verb-ing.","wordCards":["was walking","were walked","were walking"]},{"type":"text","section":"Write the answer","skill":"Present continuous","visual":"🎨","prompt":"Look! She ___.","answer":"is painting","aliases":["'s painting"],"hint":"Present continuous of paint: be + verb-ing.","wordCards":["is painting","is paint","are painting"]},{"type":"text","section":"Write the answer","skill":"Advice","visual":"💤","prompt":"You ___ stay up all night before a test.","answer":"shouldn't","aliases":["should not","mustn't","must not"],"hint":"Give negative advice with a modal verb.","wordCards":["shouldn't","can","should"]},{"type":"text","section":"Write the answer","skill":"Advice","visual":"🚰","prompt":"You ___ drink water when you're thirsty.","answer":"should","aliases":["ought to"],"hint":"Give positive advice with a modal verb.","wordCards":["should","mustn’t","shouldn’t"]},{"type":"text","section":"Write the answer","skill":"Simple present","visual":"☕","prompt":"Sam ___ tea to coffee.","answer":"prefers","aliases":[],"hint":"Present simple of prefer with he.","wordCards":["preferring","prefer","prefers"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🌱","prompt":"We've ___ ten trees.","answer":"planted","aliases":[],"hint":"Past participle of plant.","wordCards":["planting","planted","plant"]},{"type":"text","section":"Write the answer","skill":"Past simple","visual":"🎤","prompt":"She ___ a singer last year.","answer":"became","aliases":[],"hint":"Past simple of become.","wordCards":["become","became","becomes"]},{"type":"text","section":"Write the answer","skill":"Reading","visual":"📖","prompt":"Ben was reading. What was he doing?","answer":"reading","aliases":[],"hint":"Write one verb ending in -ing.","wordCards":["reading","sleeping","cooking"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"💼","prompt":"What career interests you?","tip":"Explain why and what you will need to learn."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌱","prompt":"How can we protect the environment?","tip":"Give two pieces of advice."}],"challenge2-a":[{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌦️","prompt":"A report about tomorrow's weather is a weather ___.","answer":"forecast","aliases":[],"hint":"A prediction about the weather.","pattern":"f _ _ _ _ _ _ _","wordCards":["season","forecast","climate"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌡️","prompt":"The usual weather over many years is the ___.","answer":"climate","aliases":[],"hint":"Think of long-term weather patterns.","pattern":"c _ _ _ _ _ _","wordCards":["forecast","temperature","climate"]},{"type":"text","section":"Write the answer","skill":"Question tags","visual":"☀️","prompt":"It's sunny, ___ it?","answer":"isn't","aliases":[],"hint":"Use a negative question tag with be.","wordCards":["isn't","don’t","aren’t"]},{"type":"text","section":"Write the answer","skill":"Question tags","visual":"🌧️","prompt":"You like rain, ___ you?","answer":"don't","aliases":[],"hint":"Use a negative tag with the auxiliary do.","wordCards":["isn’t","doesn’t","don't"]},{"type":"text","section":"Write the answer","skill":"Question tags","visual":"🌍","prompt":"She's concerned about nature, ___ she?","answer":"isn't","aliases":[],"hint":"Use a negative question tag with be.","wordCards":["aren’t","isn't","doesn’t"]},{"type":"text","section":"Write the answer","skill":"Zero conditional","visual":"🧊","prompt":"If ice gets warm, it ___.","answer":"melts","aliases":[],"hint":"Zero conditional: present simple of melt.","wordCards":["melting","melt","melts"]},{"type":"text","section":"Write the answer","skill":"First conditional","visual":"♻️","prompt":"If we reuse bags, we ___ waste.","answer":"will reduce","aliases":["'ll reduce"],"hint":"First conditional: will + reduce.","wordCards":["will reduce","will reducing","will reduced"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌊","prompt":"A sudden shaking of the ground is an ___.","answer":"earthquake","aliases":[],"hint":"A natural disaster.","pattern":"e _ _ _ _ _ _ _ _ _","wordCards":["drought","flood","earthquake"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🥤","prompt":"A cup made for one use is ___.","answer":"disposable","aliases":[],"hint":"An adjective for something thrown away after use.","pattern":"d _ _ _ _ _ _ _ _ _","wordCards":["disposable","permanent","reusable"]},{"type":"text","section":"Write the answer","skill":"Connectors","visual":"🌧️","prompt":"___ it was raining, we went out.","answer":"Although","aliases":["though","even though"],"hint":"Use a connector that introduces a contrast.","wordCards":["Although","Because","So"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌎","prompt":"How can we reduce waste?","tip":"Suggest two actions your class could take."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌤️","prompt":"Give tomorrow's weather forecast.","tip":"Use at least two weather words."}],"challenge2-b":[{"type":"text","section":"Write the answer","skill":"Present perfect continuous","visual":"📚","prompt":"I ___ for two hours.","answer":"have been studying","aliases":["'ve been studying"],"hint":"Present perfect continuous of study: have/has + been + verb-ing.","wordCards":["have been studying","has been studying","have studying"]},{"type":"text","section":"Write the answer","skill":"Present perfect","visual":"🌱","prompt":"The plants have ___ a lot.","answer":"grown","aliases":[],"hint":"Past participle of grow.","wordCards":["grew","grow","grown"]},{"type":"text","section":"Write the answer","skill":"Simple past","visual":"📅","prompt":"The project ___ last Monday.","answer":"began","aliases":[],"hint":"Past simple of begin.","wordCards":["begun","began","begin"]},{"type":"text","section":"Write the answer","skill":"Used to","visual":"🚲","prompt":"I ___ ride a bike to school, but now I walk.","answer":"used to","aliases":[],"hint":"Two words for a past habit that changed.","wordCards":["use to","was used","used to"]},{"type":"text","section":"Write the answer","skill":"Quantifiers","visual":"🍹","prompt":"How ___ juice do we need?","answer":"much","aliases":[],"hint":"Juice is uncountable.","wordCards":["many","few","much"]},{"type":"text","section":"Write the answer","skill":"Quantifiers","visual":"🍎","prompt":"How ___ apples are left?","answer":"many","aliases":[],"hint":"Apples are countable.","wordCards":["little","much","many"]},{"type":"text","section":"Write the answer","skill":"Quantifiers","visual":"☕","prompt":"Is there ___ coffee left?","answer":"any","aliases":["some"],"hint":"Use a quantifier for an unspecified amount.","wordCards":["many","any","a"]},{"type":"text","section":"Write the answer","skill":"Adjectives","visual":"🎉","prompt":"I feel ___ about the party.","answer":"excited","aliases":[],"hint":"Use an adjective from excite that describes a feeling.","wordCards":["excited","excite","exciting"]},{"type":"text","section":"Write the answer","skill":"Degree","visual":"📦","prompt":"This box is ___ heavy to lift.","answer":"too","aliases":[],"hint":"Use an intensifier that means more than possible.","wordCards":["enough","many","too"]},{"type":"text","section":"Write the answer","skill":"Comparison","visual":"📏","prompt":"Mia is as tall ___ Leo.","answer":"as","aliases":[],"hint":"Complete the comparison of equality.","wordCards":["to","than","as"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎒","prompt":"What did you use to do as a child?","tip":"Describe a habit that has changed."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🍽️","prompt":"Describe a family celebration.","tip":"Talk about the food, guests and activities."}],"challenge2-c":[{"type":"text","section":"Write the answer","skill":"Relative clauses","visual":"🔬","prompt":"A scientist is someone ___ studies nature.","answer":"who","aliases":["that"],"hint":"Use a relative pronoun for a person.","wordCards":["where","who","which"]},{"type":"text","section":"Write the answer","skill":"Relative clauses","visual":"🏆","prompt":"She's the student ___ project won.","answer":"whose","aliases":[],"hint":"Use a relative pronoun that shows possession.","wordCards":["where","whose","who"]},{"type":"text","section":"Write the answer","skill":"Relative clauses","visual":"🏫","prompt":"A lab is a place ___ we do experiments.","answer":"where","aliases":["in which"],"hint":"Use a relative word for a place.","wordCards":["who","whose","where"]},{"type":"text","section":"Write the answer","skill":"Reported speech","visual":"💬","prompt":"She ___ me if I liked the movie.","answer":"asked","aliases":[],"hint":"Reported question: past simple of ask.","wordCards":["asking","ask","asked"]},{"type":"text","section":"Write the answer","skill":"Reported speech","visual":"🎬","prompt":"He ___ me to watch the film.","answer":"told","aliases":[],"hint":"Reported instruction: past simple of tell.","wordCards":["telling","told","tell"]},{"type":"text","section":"Write the answer","skill":"Third conditional","visual":"💵","prompt":"If I'd saved money, I ___ have bought it.","answer":"would","aliases":[],"hint":"Third conditional: complete the result clause.","wordCards":["can","would","will"]},{"type":"text","section":"Write the answer","skill":"Connectors","visual":"🏃","prompt":"___ the rain, we finished the race.","answer":"Despite","aliases":["in spite of"],"hint":"Use a contrast preposition before a noun.","wordCards":["Because","Although","Despite"]},{"type":"text","section":"Write the answer","skill":"Degree","visual":"🎟️","prompt":"I have ___ money to buy the ticket.","answer":"enough","aliases":[],"hint":"Use a word that means sufficient.","wordCards":["too","enough","many"]},{"type":"text","section":"Write the answer","skill":"Vocabulary","visual":"🌋","prompt":"Molten rock from a volcano is ___.","answer":"lava","aliases":[],"hint":"Hot liquid rock.","pattern":"l _ _ _","wordCards":["ash","lava","steam"]},{"type":"text","section":"Write the answer","skill":"Reading","visual":"📖","prompt":"A film director works with actors. Who works with actors?","answer":"film director","aliases":["a director","the director","director"],"hint":"Write the job from the sentence.","wordCards":["camera operator","film director","film editor"]},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🔬","prompt":"If you could enter a science fair, what would you present?","tip":"Describe your project and its purpose."},{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎬","prompt":"Imagine you're making a movie.","tip":"Describe the plot and the characters."}]});
Object.assign(PACK_LABELS, {"jumpin-a":"Round A · Clothes & appearance","jumpin-b":"Round B · Home & free time","jumpin-c":"Round C · Food & polite requests","runup-a":"Round A · Sports & outdoors","runup-b":"Round B · Yesterday & today","runup-c":"Round C · Schedules & everyday life","connect1-a":"Round A · Talents & routines","connect1-b":"Round B · Dream houses","connect1-c":"Round C · Actions & school news","connect2-a":"Round A · Past & present","connect2-b":"Round B · Travel & future plans","connect2-c":"Round C · Community & celebrations","challenge1-a":"Round A · Reading, media & plans","challenge1-b":"Round B · Experiences & achievements","challenge1-c":"Round C · Stories & advice","challenge2-a":"Round A · Weather & the environment","challenge2-b":"Round B · Experiences & everyday English","challenge2-c":"Round C · Science, stories & reported speech"});
export const LEVEL_NAMES=["Finders 1","Finders 2","Explorers 1","Explorers 2","Tech Team 1","Tech Team 2","Jump In","Run Up","Connect 1","Connect 2","Challenge 1","Challenge 2"];
const LEVEL_BY_PREFIX={"finders1":"Finders 1","finders2":"Finders 2","explorers1":"Explorers 1","explorers2":"Explorers 2","techteam1":"Tech Team 1","techteam2":"Tech Team 2","jumpin":"Jump In","runup":"Run Up","connect1":"Connect 1","connect2":"Connect 2","challenge1":"Challenge 1","challenge2":"Challenge 2"};
export const levelForPack=pack=>LEVEL_BY_PREFIX[String(pack??'').split('-')[0]]||'Finders 1';
export const packsFor=level=>Object.entries(PACK_LABELS).filter(([id])=>levelForPack(id)===level&&(!id.startsWith('finders2-')||id.endsWith('-mc')));
