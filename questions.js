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
      "prompt": "Which fruit is orange inside and has many small black seeds?",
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
      "prompt": "Which object has four points and helps you eat food?",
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
      "prompt": "What do you use to wipe your mouth at the table?",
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
      "prompt": "Which verb means 'own'? I ___ a new backpack.",
      "answer": "have",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Have / need",
      "visual": "✏️",
      "prompt": "I must write, but I don't have a pencil. I ___ one.",
      "answer": "need",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Questions",
      "visual": "🎂",
      "prompt": "Complete: ___ is your birthday? It's in July.",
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
      "prompt": "Complete: My mother's mother is my ___.",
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
      "prompt": "Soccer is my favorite sport. I ___ playing soccer!",
      "answer": "love",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Dislikes",
      "visual": "🎮",
      "prompt": "Video games are boring to me. I ___ like playing them.",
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
      "prompt": "Nina has a brother called Ben. He plays guitar. What is her brother's name?",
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
      "prompt": "Leo's favorite food is pizza and his favorite drink is orange juice. What's his favorite drink?",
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
      "prompt": "Complete: ___ old are you? I'm ten years old.",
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
      "prompt": "The park and the school are side by side. The park is ___ the school.",
      "answer": "next to",
      "aliases": []
    },
    {
      "type": "text",
      "section": "Write it!",
      "skill": "Questions",
      "visual": "🗺️",
      "prompt": "Complete: ___ is the mall? It's near the park.",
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
      "prompt": "Is ___ your bike over there, far from us?",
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
      "prompt": "Which is number 25 in English?",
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
      "prompt": "Which spelling is correct?",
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
      "prompt": "Which verb means 'own'? I ___ a new backpack.",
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
      "prompt": "I must write, but I don't have a pencil. I ___ one.",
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
      "prompt": "Complete: ___ is your birthday? It's in July.",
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
      "prompt": "Which sentence is in the correct order?",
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
      "prompt": "Which question would you like to ask a new friend?",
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
      "prompt": "My parents have another daughter. She is my ___.",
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
      "prompt": "Complete: My mother's mother is my ___.",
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
      "prompt": "Soccer is my favorite sport. I ___ playing soccer!",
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
      "prompt": "Video games are boring to me. I ___ like playing them.",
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
      "prompt": "Which sentence is in the correct order?",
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
      "prompt": "Nina has a brother called Ben. He plays guitar. What is her brother's name?",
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
      "prompt": "Leo's favorite food is pizza and his favorite drink is orange juice. What's his favorite drink?",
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
      "prompt": "Complete: ___ old are you? I'm ten years old.",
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
      "prompt": "Where can you buy food and groceries?",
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
      "prompt": "Where do students go for lessons?",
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
      "prompt": "Which spelling is correct?",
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
      "prompt": "The park and the school are side by side. The park is ___ the school.",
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
      "prompt": "Complete: ___ is the mall? It's near the park.",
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
      "prompt": "What drink is made from this fruit?",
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
      "prompt": "Is ___ your bike over there, far from us?",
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
      "prompt": "Which sentence is in the correct order?",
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
export const LEVEL_NAMES=['Finders 1','Finders 2'];
export const levelForPack=pack=>pack?.startsWith('finders2-')?'Finders 2':'Finders 1';
export const packsFor=level=>Object.entries(PACK_LABELS).filter(([id])=>levelForPack(id)===level&&(!id.startsWith('finders2-')||id.endsWith('-mc')));
