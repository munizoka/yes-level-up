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
// Original questions aligned with the midterm and final review topics.
Object.assign(PACKS, {
"explorers1-a": [
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"👋","prompt":"How are you today?","options":["I'm great, thanks!","I'm ten years old.","My name is Mia.","I'm from Canada."],"answer":"I'm great, thanks!"},
{"type":"choice","section":"Warm up","skill":"Animals","visual":"🐢","prompt":"Which animal has a shell and walks slowly on land?","options":["A tortoise","A parrot","A dolphin","A horse"],"answer":"A tortoise"},
{"type":"choice","section":"Choose the answer","skill":"Family","visual":"👨‍👩‍👧‍👦","prompt":"My father's sister is my ___.","options":["aunt","uncle","cousin","brother"],"answer":"aunt"},
{"type":"choice","section":"Choose the answer","skill":"Family","visual":"👦","prompt":"My aunt's son is my ___.","options":["cousin","father","uncle","grandfather"],"answer":"cousin"},
{"type":"choice","section":"Choose the answer","skill":"Description","visual":"📏","prompt":"Sam is 1.80 m tall. His little brother is 1.20 m tall. His brother is ___.","options":["short","tall","old","blonde"],"answer":"short"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"💬","prompt":"Are your friends at school? Yes, ___.","options":["they are","he is","we is","it is"],"answer":"they are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"👫","prompt":"___ are those people? They're my parents.","options":["Who","Where","How old","What color"],"answer":"Who"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"📚","prompt":"Look at the books far away. ___ are my books.","options":["Those","This","That","It"],"answer":"Those"},
{"type":"choice","section":"Choose the answer","skill":"Collections","visual":"🐚","prompt":"I collect shells from the beach. What is my collection?","options":["Seashells","Stamps","Coins","Toys"],"answer":"Seashells"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Lily is nine. Her favorite color is green. What color does she like best?","options":["Green","Pink","Red","Blue"],"answer":"Green"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎨","prompt":"What's your favorite color?","options":["Blue","Purple","Green","Another color"],"tip":"Tell your classmates: My favorite color is…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🫂","prompt":"What do you like doing with friends?","options":["Playing games","Drawing","Talking","Something else"],"tip":"Ask a new friend the same question."}
],
"explorers1-b": [
{"type":"choice","section":"Warm up","skill":"Home","visual":"🛏️","prompt":"Where do you sleep at home?","options":["In the bedroom","In the kitchen","In the garden","In the garage"],"answer":"In the bedroom"},
{"type":"choice","section":"Warm up","skill":"Furniture","visual":"📺","prompt":"Which object do you use to watch a show?","options":["A TV","A desk","A chair","A mirror"],"answer":"A TV"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🪑 🪑","prompt":"___ two chairs in the room.","options":["There are","There is","It is","He is"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"📚","prompt":"The book is on top of the desk. Where is it?","options":["On the desk","Under the desk","Inside the desk","Behind the desk"],"answer":"On the desk"},
{"type":"choice","section":"Choose the answer","skill":"Adjectives","visual":"🧹","prompt":"Everything is in its place. The bedroom is ___.","options":["tidy","messy","hungry","thirsty"],"answer":"tidy"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🏊","prompt":"A fish ___ swim.","options":["can","can't","is","are"],"answer":"can"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🐕","prompt":"A dog ___ fly like a bird.","options":["can't","can","is","has"],"answer":"can't"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🎤","prompt":"Can you sing? Yes, ___.","options":["I can","he can","I am","you do"],"answer":"I can"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🎸","prompt":"___ can you do? I can play the guitar.","options":["What","Who","Where","When"],"answer":"What"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🏠","prompt":"Tom has a bed, a desk and a lamp. What's in his bedroom?","options":["A lamp","A fridge","A bathtub","A stove"],"answer":"A lamp"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌟","prompt":"Which talent would you like to show?","options":["Dancing","Singing","Drawing","Another talent"],"tip":"Say: I can… or I want to learn to…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏡","prompt":"Where do you like to relax?","options":["My bedroom","The living room","The garden","Somewhere else"],"tip":"Tell a partner why you like that place."}
],
"explorers1-c": [
{"type":"choice","section":"Warm up","skill":"Vegetables","visual":"🥕","prompt":"What vegetable is this?","options":["A carrot","A tomato","A potato","An onion"],"answer":"A carrot"},
{"type":"choice","section":"Warm up","skill":"Vegetables","visual":"🥦","prompt":"What vegetable is this?","options":["Broccoli","Lettuce","Corn","A pepper"],"answer":"Broccoli"},
{"type":"choice","section":"Choose the answer","skill":"Numbers","visual":"🌽 🌽 🌽","prompt":"How many ears of corn are there?","options":["Three","Two","Four","Five"],"answer":"Three"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🍅","prompt":"___ one tomato in the basket.","options":["There is","There are","They are","I am"],"answer":"There is"},
{"type":"choice","section":"Choose the answer","skill":"Food","visual":"🥬","prompt":"Which food has green leaves and is often in a salad?","options":["Lettuce","Chocolate","Bread","Rice"],"answer":"Lettuce"},
{"type":"choice","section":"Choose the answer","skill":"Likes","visual":"🍎","prompt":"Do you like apples? No, ___.","options":["I don't","I can't","I am not","I doesn't"],"answer":"I don't"},
{"type":"choice","section":"Choose the answer","skill":"Daily habits","visual":"🪥","prompt":"What do you use to clean your teeth?","options":["A toothbrush","A ruler","A comb","A spoon"],"answer":"A toothbrush"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🍳","prompt":"Sofia makes delicious meals. She can ___.","options":["cook","fly","skate","sleep"],"answer":"cook"},
{"type":"choice","section":"Choose the answer","skill":"Description","visual":"💇","prompt":"What do we call hair that is light yellow?","options":["Blonde","Dark","Red","Blue"],"answer":"Blonde"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Noah loves carrots and can ride a bike. What can he do?","options":["Ride a bike","Play the piano","Cook dinner","Swim"],"answer":"Ride a bike"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🥗","prompt":"What's your favorite healthy snack?","options":["Fruit","Carrots","Yogurt","Something else"],"tip":"Tell a classmate: My favorite snack is…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🚲","prompt":"What would you like to do after class?","options":["Ride a bike","Play outside","Read a book","Something else"],"tip":"Ask a friend: Can you…?"}
],
"explorers2-a": [
{"type":"choice","section":"Warm up","skill":"School","visual":"🎒","prompt":"I carry my books to school in a ___.","options":["backpack","cup","plate","shoe"],"answer":"backpack"},
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"🤝","prompt":"A teacher meets a new student. What can the teacher say?","options":["Welcome to our class!","Happy birthday!","Good night!","See you yesterday!"],"answer":"Welcome to our class!"},
{"type":"choice","section":"Choose the answer","skill":"Personal information","visual":"💬","prompt":"Which question asks for both a first name and a last name?","options":["What's your full name?","How old are you?","Where are you?","How are you?"],"answer":"What's your full name?"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"🏫","prompt":"You and your friend ___ in group B.","options":["are","is","am","be"],"answer":"are"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦉","prompt":"Which bird is this?","options":["An owl","An eagle","A flamingo","A parakeet"],"answer":"An owl"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦩","prompt":"Which bird has long pink legs?","options":["A flamingo","An owl","A penguin","An eagle"],"answer":"A flamingo"},
{"type":"choice","section":"Choose the answer","skill":"Birds","visual":"🦜","prompt":"Which bird can often imitate sounds?","options":["A parrot","An ostrich","A penguin","A chicken"],"answer":"A parrot"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"🐦 🐦","prompt":"Look! ___ birds near us are small.","options":["These","This","That","It"],"answer":"These"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🦅","prompt":"An eagle can ___.","options":["fly","drive a car","read a book","play chess"],"answer":"fly"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Ava sees a toucan and an owl at the bird park. Which bird has a large colorful beak?","options":["A toucan","An owl","A duck","A swan"],"answer":"A toucan"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🐦","prompt":"Which bird would you like to see?","options":["Toucan","Owl","Flamingo","Another bird"],"tip":"Say: I'd like to see…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"📚","prompt":"What's your favorite school activity?","options":["Reading","Drawing","Playing games","Something else"],"tip":"Ask your classmate about their favorite activity."}
],
"explorers2-b": [
{"type":"choice","section":"Warm up","skill":"Places","visual":"🏥","prompt":"Where do doctors and nurses help sick people?","options":["A hospital","A library","A bank","A cinema"],"answer":"A hospital"},
{"type":"choice","section":"Warm up","skill":"Places","visual":"📚","prompt":"Where can you borrow books?","options":["A library","A restaurant","A police station","A bakery"],"answer":"A library"},
{"type":"choice","section":"Choose the answer","skill":"Places","visual":"✉️","prompt":"Where can you send a letter?","options":["A post office","A zoo","A school","A gym"],"answer":"A post office"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🏦 📚 🏪","prompt":"The library has a bank on one side and a store on the other. It's ___ them.","options":["between","under","inside","on"],"answer":"between"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"🛣️","prompt":"The school is on the other side of the street from the park. It's ___ the park.","options":["across from","inside","under","between"],"answer":"across from"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🗺️","prompt":"___ is the restaurant? It's near the library.","options":["Where","Who","When","How old"],"answer":"Where"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🏠 🏠","prompt":"___ two houses next to the park.","options":["There are","There is","It is","I am"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Space","visual":"🌍","prompt":"Which planet do we live on?","options":["Earth","Mars","Jupiter","Saturn"],"answer":"Earth"},
{"type":"choice","section":"Choose the answer","skill":"Adjectives","visual":"🥶","prompt":"The temperature is below zero. It's ___.","options":["cold","hot","big","tall"],"answer":"cold"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🚀","prompt":"Zog lives on Mars. His spaceship is small. Where does Zog live?","options":["On Mars","On Earth","On the Moon","On Saturn"],"answer":"On Mars"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"👽","prompt":"Imagine you're an alien. Which planet is your home?","options":["Earth","Mars","Saturn","A made-up planet"],"tip":"Introduce your imaginary alien to the class."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏙️","prompt":"Where would you like to go this weekend?","options":["The library","The cinema","The park","Somewhere else"],"tip":"Ask your partner: Where would you like to go?"}
],
"explorers2-c": [
{"type":"choice","section":"Warm up","skill":"Food","visual":"🍔","prompt":"What's this?","options":["A hamburger","A salad","A pizza","A sandwich"],"answer":"A hamburger"},
{"type":"choice","section":"Warm up","skill":"Drinks","visual":"🍋","prompt":"Which drink is made with lemons, water and sugar?","options":["Lemonade","Milk","Orange juice","Hot chocolate"],"answer":"Lemonade"},
{"type":"choice","section":"Choose the answer","skill":"Food","visual":"🥚","prompt":"Which ingredient comes from a chicken?","options":["An egg","An apple","A carrot","A potato"],"answer":"An egg"},
{"type":"choice","section":"Choose the answer","skill":"Ordinal numbers","visual":"📅","prompt":"Which is the 21st day of a month?","options":["Twenty-first","Twelfth","Second","Twenty-second"],"answer":"Twenty-first"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🍳","prompt":"Look! Dad ___ dinner right now.","options":["is cooking","are cooking","am cooking","cook"],"answer":"is cooking"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"📺","prompt":"The children ___ TV at the moment.","options":["are watching","is watching","am watching","watches"],"answer":"are watching"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🎂","prompt":"Are they making a cake? Yes, ___.","options":["they are","they do","he is","I am"],"answer":"they are"},
{"type":"choice","section":"Choose the answer","skill":"Likes","visual":"🎨","prompt":"I love ___ pictures in my free time.","options":["painting","painted","paints","am paint"],"answer":"painting"},
{"type":"choice","section":"Choose the answer","skill":"Store sections","visual":"📖","prompt":"Where in a bookstore can you find stories about robots and space?","options":["Science fiction","Cookbooks","Sports magazines","Dictionaries"],"answer":"Science fiction"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🍽️","prompt":"Maya is cooking chicken. Leo is making lemonade. What is Leo making?","options":["Lemonade","Chicken","Cake","Hamburgers"],"answer":"Lemonade"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎮","prompt":"What do you like doing after school?","options":["Playing video games","Reading","Cooking","Something else"],"tip":"Tell your partner: I like…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🍴","prompt":"Which food would you bring to a class picnic?","options":["Sandwiches","Fruit","Cake","Something else"],"tip":"Ask a classmate what they would bring."}
],
"techteam1-a": [
{"type":"choice","section":"Warm up","skill":"Greetings","visual":"👋","prompt":"Which is a friendly reply to 'Nice to meet you'?","options":["Nice to meet you, too!","It's Monday.","I'm eleven.","At school."],"answer":"Nice to meet you, too!"},
{"type":"choice","section":"Warm up","skill":"Personal information","visual":"🪪","prompt":"In the name Mia Parker, what is the last name?","options":["Parker","Mia","Mia Parker","Miss"],"answer":"Parker"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🌎","prompt":"___ are you from? I'm from Canada.","options":["Where","What","Who","How old"],"answer":"Where"},
{"type":"choice","section":"Choose the answer","skill":"Nationalities","visual":"🇮🇹","prompt":"Leo is from Italy. He's ___.","options":["Italian","French","Brazilian","Canadian"],"answer":"Italian"},
{"type":"choice","section":"Choose the answer","skill":"Occupations","visual":"🎤","prompt":"A person who sings professionally is a ___.","options":["singer","doctor","driver","scientist"],"answer":"singer"},
{"type":"choice","section":"Choose the answer","skill":"Personality","visual":"😂","prompt":"Ben tells jokes and makes people laugh. He's ___.","options":["funny","shy","quiet","sad"],"answer":"funny"},
{"type":"choice","section":"Choose the answer","skill":"Personality","visual":"💬","prompt":"Ella enjoys talking to everyone. She's ___.","options":["talkative","silent","shy","sleepy"],"answer":"talkative"},
{"type":"choice","section":"Choose the answer","skill":"Verb to be","visual":"👫","prompt":"Are you and your friend in the club? Yes, ___.","options":["we are","they is","I is","he are"],"answer":"we are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🤔","prompt":"Which question asks about personality?","options":["What's your friend like?","Where is your friend?","How old is your friend?","What's your friend's name?"],"answer":"What's your friend like?"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Jay is eleven and lives in Japan. He loves music. How old is Jay?","options":["Eleven","Ten","Twelve","Thirteen"],"answer":"Eleven"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎭","prompt":"Which talent would you like to have?","options":["Singing","Acting","Dancing","Coding"],"tip":"Say: I'd like to be good at…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🤝","prompt":"What makes a good friend?","options":["Kindness","Humor","Honesty","Helping others"],"tip":"Tell the class what you value in a friend."}
],
"techteam1-b": [
{"type":"choice","section":"Warm up","skill":"Rooms","visual":"🍳","prompt":"In which room do people usually prepare meals?","options":["The kitchen","The bedroom","The garage","The bathroom"],"answer":"The kitchen"},
{"type":"choice","section":"Warm up","skill":"Rooms","visual":"🛋️","prompt":"Where do families often sit and watch TV?","options":["The living room","The bathroom","The kitchen","The attic"],"answer":"The living room"},
{"type":"choice","section":"Choose the answer","skill":"Rooms","visual":"🚿","prompt":"Where do you usually take a shower?","options":["In the bathroom","In the garden","In the hall","In the living room"],"answer":"In the bathroom"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🏠","prompt":"___ a big dining room in the house.","options":["There is","There are","They are","It has"],"answer":"There is"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"🛏️ 🛏️","prompt":"___ two bedrooms upstairs.","options":["There are","There is","It is","This is"],"answer":"There are"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🏡","prompt":"Is there a garage? No, ___.","options":["there isn't","there aren't","it isn't","I don't"],"answer":"there isn't"},
{"type":"choice","section":"Choose the answer","skill":"Short answers","visual":"🌳","prompt":"Are there trees in the park? Yes, ___.","options":["there are","there is","it is","we do"],"answer":"there are"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🛏️","prompt":"___ bedrooms are there? There are four.","options":["How many","How much","How old","When"],"answer":"How many"},
{"type":"choice","section":"Choose the answer","skill":"Prepositions","visual":"📺","prompt":"The TV is against the wall, facing the sofa. It's ___ the sofa.","options":["in front of","under","inside","on top of"],"answer":"in front of"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Dan's home has one kitchen, a garden and three bedrooms. How many bedrooms are there?","options":["Three","One","Two","Four"],"answer":"Three"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏠","prompt":"Which place at home do you like most?","options":["My bedroom","The living room","The kitchen","The garden"],"tip":"Explain: I like… because…"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🪴","prompt":"What would you put in your dream bedroom?","options":["A gaming desk","A bookshelf","Plants","Something else"],"tip":"Share your idea with a classmate."}
],
"techteam1-c": [
{"type":"choice","section":"Warm up","skill":"Days","visual":"📅","prompt":"Which day comes after Wednesday?","options":["Thursday","Tuesday","Friday","Monday"],"answer":"Thursday"},
{"type":"choice","section":"Warm up","skill":"Time of day","visual":"🌅","prompt":"When do we usually eat breakfast?","options":["In the morning","At midnight","In the evening","At night"],"answer":"In the morning"},
{"type":"choice","section":"Choose the answer","skill":"Routine","visual":"🪥","prompt":"I ___ my teeth every morning.","options":["brush","sweep","cook","watch"],"answer":"brush"},
{"type":"choice","section":"Choose the answer","skill":"Chores","visual":"🧹","prompt":"Which action means cleaning the floor with a broom?","options":["Sweep the floor","Wash the dishes","Make the bed","Water the plants"],"answer":"Sweep the floor"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"🎸","prompt":"My brother ___ the guitar on Fridays.","options":["plays","play","playing","are play"],"answer":"plays"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"🏄","prompt":"We ___ surfing lessons on Saturdays.","options":["have","has","having","is have"],"answer":"have"},
{"type":"choice","section":"Choose the answer","skill":"Simple present","visual":"💬","prompt":"Does Emma study English? Yes, ___.","options":["she does","she do","she is","he does"],"answer":"she does"},
{"type":"choice","section":"Choose the answer","skill":"Adverbs","visual":"📆","prompt":"Every day, without exception, I read before bed. I ___ read before bed.","options":["always","never","sometimes","rarely"],"answer":"always"},
{"type":"choice","section":"Choose the answer","skill":"Questions","visual":"🕒","prompt":"___ does your class start? At six o'clock.","options":["What time","Where","Who","How many"],"answer":"What time"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"Olivia has tennis on Tuesday and piano on Friday. What does she do on Friday?","options":["She plays the piano.","She plays tennis.","She swims.","She sings."],"answer":"She plays the piano."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎵","prompt":"Which class would you like to take?","options":["Music","Dance","Sports","Art"],"tip":"Tell a friend what day you would like to have it."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🌟","prompt":"What do you usually do on Sundays?","options":["Relax","Visit family","Play sports","Something else"],"tip":"Ask a partner: What do you do on Sundays?"}
],
"techteam2-a": [
{"type":"choice","section":"Warm up","skill":"Technology","visual":"⌨️","prompt":"What do you use to type on a computer?","options":["A keyboard","A webcam","A speaker","A microphone"],"answer":"A keyboard"},
{"type":"choice","section":"Warm up","skill":"Technology","visual":"🎙️","prompt":"Which device records your voice?","options":["A microphone","A monitor","A keyboard","A mouse"],"answer":"A microphone"},
{"type":"choice","section":"Choose the answer","skill":"Technology","visual":"🎮","prompt":"Which device can help you control a video game?","options":["A joystick","A printer","A speaker","A light bulb"],"answer":"A joystick"},
{"type":"choice","section":"Choose the answer","skill":"Demonstratives","visual":"🖱️ 🖱️","prompt":"___ two mice here are for sale.","options":["These","This","That","It"],"answer":"These"},
{"type":"choice","section":"Choose the answer","skill":"Quantities","visual":"🛒","prompt":"There are many products in this shop. There are ___ items.","options":["a lot of","any","one","a little"],"answer":"a lot of"},
{"type":"choice","section":"Choose the answer","skill":"Some / any","visual":"🎧","prompt":"Are there ___ headphones in the store?","options":["any","a","an","much"],"answer":"any"},
{"type":"choice","section":"Choose the answer","skill":"There is / There are","visual":"📦","prompt":"There ___ three boxes on the shelf.","options":["are","is","am","be"],"answer":"are"},
{"type":"choice","section":"Choose the answer","skill":"Prices","visual":"💵","prompt":"___ is this tablet? It's $120.","options":["How much","How many","How old","What time"],"answer":"How much"},
{"type":"choice","section":"Choose the answer","skill":"Recycling","visual":"♻️","prompt":"Which action helps the environment?","options":["Recycle paper.","Throw trash in rivers.","Waste water.","Break glass in the street."],"answer":"Recycle paper."},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"🛍️","prompt":"A mouse costs $15 and a webcam costs $40. How much is the webcam?","options":["$40","$15","$55","$25"],"answer":"$40"},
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
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"The game starts at 4:00 p.m. Lunch is at noon. When is the game?","options":["At four in the afternoon","At noon","At four in the morning","At midnight"],"answer":"At four in the afternoon"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🕒","prompt":"What's your favorite time of day?","options":["Morning","Afternoon","Evening","Night"],"tip":"Tell the class why."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🏅","prompt":"Which activity would you schedule for Friday?","options":["Swimming","Dance","Soccer","Something else"],"tip":"Say: My… class is on Friday at…"}
],
"techteam2-c": [
{"type":"choice","section":"Warm up","skill":"Farm animals","visual":"🐄","prompt":"Which animal gives us milk on a farm?","options":["A cow","A rooster","A horse","A sheepdog"],"answer":"A cow"},
{"type":"choice","section":"Warm up","skill":"Zoo animals","visual":"🦓","prompt":"Which animal has black and white stripes?","options":["A zebra","A tiger","A giraffe","A lion"],"answer":"A zebra"},
{"type":"choice","section":"Choose the answer","skill":"Zoo animals","visual":"🦒","prompt":"Which animal has a very long neck?","options":["A giraffe","An elephant","A bear","A monkey"],"answer":"A giraffe"},
{"type":"choice","section":"Choose the answer","skill":"Abilities","visual":"🐎","prompt":"Which activity can people do with a trained horse?","options":["Ride it","Fly with it","Drive it like a car","Read with it"],"answer":"Ride it"},
{"type":"choice","section":"Choose the answer","skill":"Food & drinks","visual":"🧃","prompt":"I'm thirsty. I want ___, please.","options":["some juice","a hamburger","a pencil","some bread"],"answer":"some juice"},
{"type":"choice","section":"Choose the answer","skill":"Quantities","visual":"🍎 🍎 🍎","prompt":"There are ___ apples in the basket, but not many.","options":["some","any","a","an"],"answer":"some"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🍕","prompt":"Look at the boy! He ___ pizza now.","options":["is eating","are eating","eat","eats"],"answer":"is eating"},
{"type":"choice","section":"Choose the answer","skill":"Present continuous","visual":"🥤","prompt":"The girls ___ water right now.","options":["are drinking","is drinking","drinks","drink"],"answer":"are drinking"},
{"type":"choice","section":"Choose the answer","skill":"Preferences","visual":"🍓","prompt":"I like strawberries more than bananas. I ___ strawberries.","options":["prefer","hate","can't","am"],"answer":"prefer"},
{"type":"choice","section":"Read & answer","skill":"Reading","visual":"📖","prompt":"At the farm, Rosa is feeding chickens. Max is riding a horse. What is Rosa doing?","options":["Feeding chickens","Riding a horse","Milking a cow","Playing soccer"],"answer":"Feeding chickens"},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🐘","prompt":"Which animal would you like to see at a zoo?","options":["Elephant","Giraffe","Zebra","Another animal"],"tip":"Say: I'd like to see… and ask a classmate."},
{"type":"social","section":"Meet the team","skill":"Speaking","visual":"🎡","prompt":"What would you like to do with your family?","options":["Visit a farm","Go to a park","Have a picnic","Something else"],"tip":"Tell your partner about a fun family activity."}
]
});
Object.assign(PACK_LABELS, {"explorers1-a":"Round A · Friends & family","explorers1-b":"Round B · My home & talents","explorers1-c":"Round C · Healthy habits","explorers2-a":"Round A · Back to school & birds","explorers2-b":"Round B · Around town & space","explorers2-c":"Round C · Food & free time","techteam1-a":"Round A · Meet the club","techteam1-b":"Round B · Home & neighborhood","techteam1-c":"Round C · My busy week","techteam2-a":"Round A · At the tech store","techteam2-b":"Round B · Time & activities","techteam2-c":"Round C · Animals & family fun"});
export const LEVEL_NAMES=["Finders 1","Finders 2","Explorers 1","Explorers 2","Tech Team 1","Tech Team 2"];
const LEVEL_BY_PREFIX={"finders1":"Finders 1","finders2":"Finders 2","explorers1":"Explorers 1","explorers2":"Explorers 2","techteam1":"Tech Team 1","techteam2":"Tech Team 2"};
export const levelForPack=pack=>LEVEL_BY_PREFIX[String(pack??'').split('-')[0]]||'Finders 1';
export const packsFor=level=>Object.entries(PACK_LABELS).filter(([id])=>levelForPack(id)===level&&(!id.startsWith('finders2-')||id.endsWith('-mc')));
