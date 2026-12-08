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
      "prompt": "What's the English word for MAMÃO?",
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
      "prompt": "What's the English word for GARFO?",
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
      "prompt": "Build the English word for BORRACHA.",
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
      "prompt": "Build the English word for COLA.",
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
      "prompt": "What's the English word for GUARDANAPO?",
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
