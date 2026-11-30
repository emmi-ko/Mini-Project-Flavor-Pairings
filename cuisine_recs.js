const cuisineData = {
  "Africa": {
    "spices": [
      "cumin",
      "cinnamon",
      "coriander",
      "garlic",
      "ginger",
      "turmeric",
      "pepper",
      "saffron",
      "parsley",
      "mint"
    ],
    "ingredients": [
      "couscou ",
      "harissa ",
      "olive ",
      "lamb ",
      "apricot ",
      "onion ",
      "paprika ",
      "salt ",
      "water ",
      "chickpea "
    ]
  },
  "Australia & NZ": {
    "spices": [
      "pepper",
      "garlic",
      "rosemary",
      "parsley",
      "celery",
      "basil",
      "ginger",
      "coriander",
      "thyme",
      "mint"
    ],
    "ingredients": [
      "salt pepper ",
      "onion ",
      "sugar ",
      "olive ",
      "salad dressing ",
      "chicken ",
      "butter ",
      "salt ",
      "vinegar ",
      "cheese parmesan "
    ]
  },
  "Belgian": {
    "spices": [
      "celery",
      "parsley",
      "nutmeg",
      "thyme",
      "cinnamon",
      "pepper",
      "rosemary",
      "clove",
      "ginger",
      "garlic"
    ],
    "ingredients": [
      "cheese gruyere ",
      "endive ",
      "flour ",
      "yeast ",
      "beer ",
      "bean green ",
      "butter ",
      "whiskey ",
      "salt ",
      "mussel "
    ]
  },
  "British Isles": {
    "spices": [
      "nutmeg",
      "caraway",
      "pepper",
      "cinnamon",
      "rhubarb",
      "allspice",
      "parsley",
      "thyme",
      "clove",
      "celery"
    ],
    "ingredients": [
      "butter ",
      "flour ",
      "baking soda ",
      "sugar ",
      "egg ",
      "potato ",
      "baking powder ",
      "currant ",
      "salt ",
      "milk "
    ]
  },
  "Canada": {
    "spices": [
      "pepper",
      "garlic",
      "cinnamon",
      "celery",
      "rhubarb",
      "ginger",
      "nutmeg",
      "clove",
      "basil",
      "chia"
    ],
    "ingredients": [
      "sugar ",
      "oat ",
      "butter ",
      "egg ",
      "salt ",
      "flour ",
      "vanilla ",
      "tart shell ",
      "onion ",
      "baking soda "
    ]
  },
  "Caribbean": {
    "spices": [
      "allspice",
      "garlic",
      "pepper",
      "coriander",
      "thyme",
      "cumin",
      "ginger",
      "oregano",
      "cinnamon",
      "nutmeg"
    ],
    "ingredients": [
      "plantain french",
      "scotch ",
      "lime ",
      "rum ",
      "habanero ",
      "onion ",
      "mango ",
      "coconut milk ",
      "salt ",
      "pineapple "
    ]
  },
  "Central America": {
    "spices": [
      "jalapeno",
      "coriander",
      "mexican oregano",
      "pepper",
      "garlic",
      "cinnamon",
      "cumin",
      "clove",
      "thyme"
    ],
    "ingredients": [
      "chayote ",
      "lime ",
      "milk condensed ",
      "tapioca ",
      "pie ",
      "tomato ",
      "snapper ",
      "green chile ",
      "pineapple ",
      "tequila "
    ]
  },
  "China": {
    "spices": [
      "ginger",
      "white pepper",
      "garlic",
      "star anise",
      "coriander",
      "pepper",
      "safflower",
      "tea leaf willow",
      "celery",
      "jalapeno"
    ],
    "ingredients": [
      "soy sauce ",
      "sesame ",
      "cornstarch ",
      "hoisin sauce ",
      "scallion ",
      "sherry ",
      "peanut oil ",
      "oyster ",
      "chinese five spice ",
      "water chestnut "
    ]
  },
  "DACH Countries": {
    "spices": [
      "caraway",
      "cinnamon",
      "nutmeg",
      "anise",
      "clove",
      "pepper",
      "allspice",
      "parsley",
      "marjoram",
      "dill"
    ],
    "ingredients": [
      "sauerkraut ",
      "flour ",
      "egg ",
      "sugar ",
      "butter ",
      "salt ",
      "milk ",
      "water ",
      "almond ",
      "onion "
    ]
  },
  "Dutch": {
    "spices": [
      "cinnamon",
      "nutmeg",
      "clove",
      "allspice",
      "pepper",
      "celery",
      "ginger",
      "thyme",
      "parsley",
      "garlic"
    ],
    "ingredients": [
      "flour ",
      "yeast ",
      "apple ",
      "sugar ",
      "egg ",
      "meatloaf ",
      "butter ",
      "sultana ",
      "milk ",
      "currant "
    ]
  },
  "Eastern Europe": {
    "spices": [
      "dill",
      "caraway",
      "pepper",
      "buckwheat",
      "marjoram",
      "poppy seed",
      "garlic",
      "summer savory",
      "cinnamon",
      "parsley"
    ],
    "ingredients": [
      "egg ",
      "beet ",
      "flour ",
      "sauerkraut ",
      "salt ",
      "butter ",
      "cabbage ",
      "sugar ",
      "onion ",
      "cream "
    ]
  },
  "France": {
    "spices": [
      "thyme",
      "tarragon",
      "pepper",
      "parsley",
      "garlic",
      "chervil",
      "nutmeg",
      "celery",
      "rosemary",
      "white pepper"
    ],
    "ingredients": [
      "butter ",
      "egg ",
      "cream ",
      "sugar ",
      "salt ",
      "flour ",
      "shallot ",
      "vanilla ",
      "wine white ",
      "olive "
    ]
  },
  "Greece": {
    "spices": [
      "oregano",
      "dill",
      "garlic",
      "mint",
      "pepper",
      "parsley",
      "cinnamon",
      "rosemary",
      "basil",
      "nutmeg"
    ],
    "ingredients": [
      "cheese feta ",
      "feta  cheese",
      "olive ",
      "cucumber ",
      "yogurt ",
      "phyllo ",
      "lamb ",
      "bread pita ",
      "lemon juice ",
      "lemon "
    ]
  },
  "Indian Subcontinent": {
    "spices": [
      "turmeric",
      "asafoetida",
      "cumin",
      "curry leaf",
      "cardamom",
      "coriander",
      "fenugreek",
      "ginger",
      "carom seed",
      "clove"
    ],
    "ingredients": [
      "sunflower ",
      "garam masala ",
      "ghee ",
      "cayenne ",
      "mustard oil ",
      "chickpea ",
      "ginger garlic paste ",
      "buttermilk ",
      "wheat ",
      "pepper bell "
    ]
  },
  "Italy": {
    "spices": [
      "basil",
      "garlic",
      "pepper",
      "parsley",
      "oregano",
      "rosemary",
      "capers",
      "thyme",
      "celery",
      "sage"
    ],
    "ingredients": [
      "olive ",
      "cheese parmesan ",
      "pasta ",
      "tomato ",
      "salt ",
      "cheese mozzarella ",
      "parmesan  cheese",
      "cheese ricotta ",
      "spaghetti ",
      "onion "
    ]
  },
  "Japan": {
    "spices": [
      "ginger",
      "garlic",
      "pepper",
      "buckwheat",
      "alfalfa",
      "coriander",
      "white pepper",
      "tea leaf willow",
      "basil",
      "summer savory"
    ],
    "ingredients": [
      "sake ",
      "miso ",
      "soy sauce ",
      "bonito ",
      "kombu ",
      "wasabi ",
      "sesame ",
      "tofu ",
      "scallion ",
      "kelp "
    ]
  },
  "Korea": {
    "spices": [
      "ginger",
      "garlic",
      "pepper",
      "alfalfa",
      "coriander",
      "safflower",
      "jalapeno",
      "mint",
      "white pepper",
      "dill"
    ],
    "ingredients": [
      "sesame ",
      "soy sauce ",
      "daikon ",
      "scallion ",
      "cabbage ",
      "sugar ",
      "onion ",
      "pear ",
      "tofu ",
      "soy bean "
    ]
  },
  "Mexico": {
    "spices": [
      "coriander",
      "jalapeno",
      "cumin",
      "garlic",
      "mexican oregano",
      "pepper",
      "oregano",
      "epazote",
      "cinnamon",
      "clove"
    ],
    "ingredients": [
      "tortilla ",
      "taco ",
      "lime ",
      "cheese cheddar ",
      "onion ",
      "avocado ",
      "bean ",
      "cheese ",
      "tomato ",
      "green chile "
    ]
  },
  "Middle East": {
    "spices": [
      "mint",
      "cumin",
      "garlic",
      "parsley",
      "pepper",
      "coriander",
      "cinnamon",
      "cardamom",
      "allspice",
      "dill"
    ],
    "ingredients": [
      "tahini ",
      "bulgur ",
      "yogurt ",
      "bread pita ",
      "lemon juice ",
      "olive ",
      "salt ",
      "lamb ",
      "couscou ",
      "water "
    ]
  },
  "Portugal": {
    "spices": [
      "garlic",
      "pepper",
      "parsley",
      "allspice",
      "nutmeg",
      "coriander",
      "celery",
      "thyme",
      "oregano",
      "cinnamon"
    ],
    "ingredients": [
      "kale ",
      "potato ",
      "sausage ",
      "paprika ",
      "onion ",
      "bay leaf ",
      "bean kidney ",
      "water ",
      "olive ",
      "port wine"
    ]
  },
  "Scandinavia": {
    "spices": [
      "cardamom",
      "dill",
      "caraway",
      "cinnamon",
      "clove",
      "allspice",
      "nutmeg",
      "white pepper",
      "pepper",
      "fennel"
    ],
    "ingredients": [
      "lingonberry ",
      "herring ",
      "flour ",
      "sugar ",
      "butter ",
      "egg ",
      "salt ",
      "cream ",
      "salmon ",
      "almond "
    ]
  },
  "South America": {
    "spices": [
      "garlic",
      "coriander",
      "pepper",
      "cumin",
      "parsley",
      "oregano",
      "jalapeno",
      "cinnamon",
      "celery",
      "turmeric"
    ],
    "ingredients": [
      "milk condensed ",
      "salt ",
      "lime ",
      "olive ",
      "tapioca ",
      "onion ",
      "water ",
      "egg ",
      "vegetable oil ",
      "ice "
    ]
  },
  "South East Asia": {
    "spices": [
      "garlic",
      "coriander",
      "ginger",
      "star anise",
      "mint",
      "pepper",
      "basil",
      "turmeric",
      "clove",
      "jalapeno"
    ],
    "ingredients": [
      "fish ",
      "lemongras ",
      "vermicelli ",
      "soy sauce ",
      "peanut ",
      "lime ",
      "vegetable oil ",
      "sugar ",
      "shallot ",
      "coconut milk "
    ]
  },
  "Spain": {
    "spices": [
      "saffron",
      "garlic",
      "parsley",
      "pepper",
      "thyme",
      "oregano",
      "coriander",
      "cumin",
      "fennel",
      "cinnamon"
    ],
    "ingredients": [
      "spanish  sage",
      "olive ",
      "paprika ",
      "tomato ",
      "mussel ",
      "pepper bell ",
      "onion ",
      "wine white ",
      "vinegar ",
      "salt "
    ]
  },
  "Thailand": {
    "spices": [
      "coriander",
      "ginger",
      "garlic",
      "basil",
      "mint",
      "pepper",
      "turmeric",
      "jalapeno",
      "cumin",
      "white pepper"
    ],
    "ingredients": [
      "fish ",
      "coconut milk ",
      "paste  tomato",
      "kaffir beer",
      "lemongras ",
      "peanut ",
      "lime ",
      "lemon gras ",
      "peanut butter ",
      "soy sauce "
    ]
  },
  "USA": {
    "spices": [
      "pepper",
      "garlic",
      "celery",
      "thyme",
      "parsley",
      "cinnamon",
      "nutmeg",
      "jalapeno",
      "sage",
      "rosemary"
    ],
    "ingredients": [
      "salt ",
      "butter ",
      "sugar ",
      "egg ",
      "flour ",
      "onion ",
      "cream ",
      "olive ",
      "water ",
      "vanilla "
    ]
  }
};