/* =====================================================================
   PRUEBAS DE INGLÉS – 5TH YEAR – PASSIVE VOICE
   Formato idéntico a la prueba original:
     1) Distinguish between Active and Passive voice (8 oraciones, escribir A o P)
     2) Complete the text with the verbs in the correct tense (active/passive)
     3) Re-write the sentences into passive voice (5 oraciones)
     4) Use the notes to write a description using passive voice (6 notas)

   s1: [oración, "A"|"P", pista]  pista P = verbo pasivo / A = adj|there|perf|act|will
   s2: texto con huecos [[verbo|respuesta(s) separadas por /|TIPO|pista]]
       TIPO: PP pasado pasivo · PA pasado activo · PI intransitivo (sin pasiva)
             PPP present perfect pasivo · PRP presente pasivo · FP futuro pasivo
   s3: [oración activa, verbo base, respuesta correcta, verbo pasivo(/alternativas),
        sujeto pasivo, [frases obligatorias], agente, agente obligatorio 0|1]
   s4: [fecha, nota, verbo base, respuesta correcta, verbo pasivo, sujeto,
        [frases obligatorias], agente, agente obligatorio 0|1]
   ===================================================================== */

const PRUEBA_ORIGINAL = {
  n: 0,
  titulo: "PRUEBA ORIGINAL",
  s1topic: "Coca Cola",
  s1: [
    ["Coca Cola was invented by Pemberton.", "P", "was invented"],
    ["The drink was healthy.", "A", "adj"],
    ["Candler bought the business.", "A", "act"],
    ["Coca Cola is still made in Dallas.", "P", "is still made"],
    ["They have sold Diet Coke since 1982.", "A", "perf"],
    ["There are factories in many countries.", "A", "there"],
    ["Coca Cola is drunk all over the world.", "P", "is drunk"],
    ["People will drink Coca Cola for many more years.", "A", "will"]
  ],
  s2: "The hamburger is the most eaten food in the whole world. The first hamburgers [[make|were made|PP|in 1895]] and sold in Connecticut in 1895 by an American chef called Luis Lassen. Louis [[call|called|PA|Louis es quien hace la acción]] them hamburgers because he [[give|was given|PP|by sailors]] the recipe by sailors from Hamburg in Germany. Hamburgers [[become|became|PI|in the early part of the twentieth century]] a favourite in the early part of the twentieth century. Their popularity [[grow|grew|PI|after the Second World War]] even more after the Second World War, when they [[buy|were bought|PP|by teenagers]] in large quantities by teenagers who [[prefer|preferred|PA|]] fast food to family meals. In 1948 the McDonald's brothers [[open|opened|PA|In 1948]] a drive-in hamburger restaurant in San Bernardino, California. Since then, over 25,000 McDonald's restaurants [[open|have been opened|PPP|Since then]] worldwide and now 35 million McDonald's hamburgers [[eat|are eaten|PRP|now ... every day]] every day in more than 115 countries. And it is certain that McDonald's hamburgers [[eat|will be eaten|FP|far into the future]] far into the future.",
  s3topic: "Hot dogs",
  s3: [
    ["People from all over the world eat hot dogs.", "eat", "Hot dogs are eaten all over the world (by people).", "are eaten", "hot dogs", ["all over the world"], "people", 0],
    ["Butchers sold sausages in the street.", "sell", "Sausages were sold in the street (by butchers).", "were sold", "sausages", ["in the street"], "butchers", 0],
    ["The Germans opened the first hot dog stand.", "open", "The first hot dog stand was opened by the Germans.", "was opened", "hot dog stand", [], "the Germans", 1],
    ["Hot dog companies have used clever advertisements to sell the product.", "use", "Clever advertisements have been used to sell the product (by hot dog companies).", "have been used", "advertisements", ["to sell the product"], "hot dog companies", 0],
    ["Millions of people will eat hot dogs everywhere at any place.", "eat", "Hot dogs will be eaten everywhere at any place (by millions of people).", "will be eaten", "hot dogs", ["everywhere", "at any place"], "millions of people", 0]
  ],
  s4topic: "the Pizza Origin",
  s4: [
    ["1522", "People brought back tomatoes to Europe from the New World", "bring", "In 1522, tomatoes were brought back to Europe from the New World.", "were brought", "tomatoes", ["back", "to europe", "from the new world"], "people", 0],
    ["16th century", "Poorer people from Naples added the new tomatoes to their dough", "add", "In the 16th century, the new tomatoes were added to their dough by poorer people from Naples.", "were added", "tomatoes", ["to their dough"], "poorer people from Naples", 1],
    ["17th century", "The Pizzaioli men made pizza to the Naples visitors", "make", "In the 17th century, pizza was made for the Naples visitors by the Pizzaioli men.", "was made", "pizza", ["naples visitors"], "the Pizzaioli men", 1],
    ["1889", "Raffaele Esposito prepared \"Pizza Margherita\" for the King and Queen of Italy", "prepare", "In 1889, \"Pizza Margherita\" was prepared by Raffaele Esposito for the King and Queen of Italy.", "was prepared", "pizza margherita", ["for the king and queen of italy"], "Raffaele Esposito", 1],
    ["1944", "American soldiers ate pizza in Italy during World War II", "eat", "In 1944, pizza was eaten by American soldiers in Italy during World War II.", "was eaten", "pizza", ["in italy", "during world war ii"], "American soldiers", 1],
    ["1950", "American celebrities noticed the pizza", "notice", "In 1950, the pizza was noticed by American celebrities.", "was noticed", "pizza", [], "American celebrities", 1]
  ]
};

const PRUEBAS = [
/* ============================ PRUEBA 01 ============================ */
{
  n: 1,
  s1topic: "LEGO",
  s1: [
    ["LEGO bricks are sold in more than 130 countries.", "P", "are sold"],
    ["Ole Kirk Christiansen was a Danish carpenter.", "A", "adj"],
    ["He made wooden toys in his workshop.", "A", "act"],
    ["The famous plastic brick was designed in 1958.", "P", "was designed"],
    ["Children have built amazing cities with LEGO.", "A", "perf"],
    ["There are LEGO parks in many countries.", "A", "there"],
    ["Millions of sets are bought every Christmas.", "P", "are bought"],
    ["Kids will love LEGO for many more years.", "A", "will"]
  ],
  s2: "French fries are one of the most popular snacks in the world. Some historians say that the first fries [[make|were made|PP|in the 17th century]] in Belgium in the 17th century by poor families. In winter, when the river froze, the families [[cut|cut|PA|the families hacen la acción]] potatoes into thin strips and fried them instead of fish. During the First World War, American soldiers [[give|were given|PP|by Belgian people]] fried potatoes by Belgian people. The soldiers [[call|called|PA|]] them \"French fries\" because the local language was French. After the war, fries [[become|became|PI|After the war]] very popular in the United States, and their fame [[grow|grew|PI|]] quickly. In the 1950s, fries [[sell|were sold|PP|In the 1950s]] in every fast food restaurant, and families [[prefer|preferred|PA|]] them to boiled potatoes. Since then, many new recipes [[create|have been created|PPP|Since then]] by famous chefs, and today millions of portions [[eat|are eaten|PRP|today ... every day]] every day. Surely, French fries [[enjoy|will be enjoyed|FP|in the future]] by many generations in the future.",
  s3topic: "Ice cream",
  s3: [
    ["Children all over the world eat ice cream.", "eat", "Ice cream is eaten all over the world (by children).", "is eaten", "ice cream", ["all over the world"], "children", 0],
    ["The ancient Chinese mixed snow with fruit.", "mix", "Snow was mixed with fruit by the ancient Chinese.", "was mixed", "snow", ["with fruit"], "the ancient Chinese", 1],
    ["Nancy Johnson invented the ice cream machine in 1843.", "invent", "The ice cream machine was invented by Nancy Johnson in 1843.", "was invented", "ice cream machine", ["in 1843"], "Nancy Johnson", 1],
    ["Ice cream shops have sold new flavours this summer.", "sell", "New flavours have been sold this summer (by ice cream shops).", "have been sold", "flavours", ["this summer"], "ice cream shops", 0],
    ["People will invent healthier ice creams in the future.", "invent", "Healthier ice creams will be invented in the future.", "will be invented", "ice creams", ["in the future"], "people", 0]
  ],
  s4topic: "the History of Chocolate",
  s4: [
    ["1500 BC", "The Olmecs grew cocoa beans in Mexico", "grow", "In 1500 BC, cocoa beans were grown in Mexico by the Olmecs.", "were grown", "cocoa beans", ["in mexico"], "the Olmecs", 1],
    ["1519", "The Aztecs offered a chocolate drink to Hernán Cortés", "offer", "In 1519, a chocolate drink was offered to Hernán Cortés by the Aztecs.", "was offered", "chocolate drink", ["to hernan cortes"], "the Aztecs", 1],
    ["1528", "Spanish explorers took cocoa to Spain", "take", "In 1528, cocoa was taken to Spain by Spanish explorers.", "was taken", "cocoa", ["to spain"], "Spanish explorers", 1],
    ["17th century", "Rich Europeans drank hot chocolate in elegant houses", "drink", "In the 17th century, hot chocolate was drunk in elegant houses by rich Europeans.", "was drunk", "hot chocolate", ["in elegant houses"], "rich Europeans", 1],
    ["1847", "A British company made the first chocolate bar", "make", "In 1847, the first chocolate bar was made by a British company.", "was made", "chocolate bar", [], "a British company", 1],
    ["1875", "Daniel Peter created milk chocolate in Switzerland", "create", "In 1875, milk chocolate was created in Switzerland by Daniel Peter.", "was created", "milk chocolate", ["in switzerland"], "Daniel Peter", 1]
  ]
},
/* ============================ PRUEBA 02 ============================ */
{
  n: 2,
  s1topic: "Nike",
  s1: [
    ["Nike was founded in 1964.", "P", "was founded"],
    ["The first shoes were very simple.", "A", "adj"],
    ["Bill Bowerman made shoes in his kitchen.", "A", "act"],
    ["The famous logo was created by a student.", "P", "was created"],
    ["Nike has opened stores all over the world.", "A", "perf"],
    ["There are Nike shops in almost every city.", "A", "there"],
    ["Nike shoes are worn by famous athletes.", "P", "are worn"],
    ["Runners will buy Nike shoes for many years.", "A", "will"]
  ],
  s2: "The sandwich is one of the most popular meals in the world. Its name [[take|was taken|PP|in the 18th century]] from John Montagu, the Earl of Sandwich, in the 18th century. The Earl [[love|loved|PA|]] playing cards for many hours, so he [[serve|was served|PP|by his servants]] meat between two pieces of bread by his servants. In this way, he could eat and play at the same time. Soon, the idea [[become|became|PI|Soon]] popular among his friends, who [[copy|copied|PA|]] it immediately, and the new meal [[arrive|arrived|PI|some years later]] in America some years later. In 1928, sliced bread [[invent|was invented|PP|In 1928]] by Otto Rohwedder, and mothers [[start|started|PA|]] to make sandwiches for school. Since then, thousands of sandwich shops [[open|have been opened|PPP|Since then]] around the world, and today millions of sandwiches [[eat|are eaten|PRP|today ... every day]] every day. It is clear that sandwiches [[make|will be made|FP|for many more centuries]] for many more centuries.",
  s3topic: "Popcorn",
  s3: [
    ["People eat popcorn at the cinema.", "eat", "Popcorn is eaten at the cinema (by people).", "is eaten", "popcorn", ["at the cinema"], "people", 0],
    ["Native Americans grew popcorn thousands of years ago.", "grow", "Popcorn was grown by Native Americans thousands of years ago.", "was grown", "popcorn", ["thousands of years ago"], "Native Americans", 1],
    ["Charles Cretors built the first popcorn machine.", "build", "The first popcorn machine was built by Charles Cretors.", "was built", "popcorn machine", [], "Charles Cretors", 1],
    ["Cinemas have sold popcorn since the 1930s.", "sell", "Popcorn has been sold since the 1930s (by cinemas).", "has been sold", "popcorn", ["since the 1930s"], "cinemas", 0],
    ["Families will make popcorn at home this weekend.", "make", "Popcorn will be made at home this weekend (by families).", "will be made", "popcorn", ["at home", "this weekend"], "families", 0]
  ],
  s4topic: "the History of Tea",
  s4: [
    ["2737 BC", "Emperor Shen Nung discovered tea in China", "discover", "In 2737 BC, tea was discovered in China by Emperor Shen Nung.", "was discovered", "tea", ["in china"], "Emperor Shen Nung", 1],
    ["9th century", "Buddhist monks took tea seeds to Japan", "take", "In the 9th century, tea seeds were taken to Japan by Buddhist monks.", "were taken", "tea seeds", ["to japan"], "Buddhist monks", 1],
    ["1610", "Dutch traders brought tea to Europe", "bring", "In 1610, tea was brought to Europe by Dutch traders.", "was brought", "tea", ["to europe"], "Dutch traders", 1],
    ["1662", "Catherine of Braganza made tea fashionable in England", "make", "In 1662, tea was made fashionable in England by Catherine of Braganza.", "was made", "tea", ["fashionable", "in england"], "Catherine of Braganza", 1],
    ["1773", "Angry colonists threw tea into Boston Harbour", "throw", "In 1773, tea was thrown into Boston Harbour by angry colonists.", "was thrown", "tea", ["into boston harbour"], "angry colonists", 1],
    ["1904", "Thomas Sullivan invented tea bags", "invent", "In 1904, tea bags were invented by Thomas Sullivan.", "were invented", "tea bags", [], "Thomas Sullivan", 1]
  ]
},
/* ============================ PRUEBA 03 ============================ */
{
  n: 3,
  s1topic: "Apple",
  s1: [
    ["Apple was started in a garage.", "P", "was started"],
    ["Steve Jobs and Steve Wozniak were good friends.", "A", "adj"],
    ["They sold their first computer in 1976.", "A", "act"],
    ["The first iPhone was presented in 2007.", "P", "was presented"],
    ["Apple has sold millions of phones.", "A", "perf"],
    ["There are Apple stores in many big cities.", "A", "there"],
    ["iPhones are used all over the world.", "P", "are used"],
    ["People will buy new iPhones next year.", "A", "will"]
  ],
  s2: "Chewing gum is very popular among teenagers today. In ancient times, the Maya people [[chew|chewed|PA|In ancient times]] the sap of the sapodilla tree. Many centuries later, in 1869, the first modern chewing gum [[produce|was produced|PP|in 1869]] by Thomas Adams in New York. Adams [[get|got|PA|]] the idea from a Mexican general. At first, the gum [[sell|was sold|PP|At first]] in small shops without any flavour. Then, flavours like mint [[add|were added|PP|Then]] by other companies, and gum [[become|became|PI|]] a big success. During the Second World War, its popularity [[grow|grew|PI|During the Second World War]] because American soldiers [[give|were given|PP|los soldados RECIBIERON el chicle]] gum as part of their food. Since then, new sugar-free gums [[develop|have been developed|PPP|Since then]], and nowadays millions of packets [[buy|are bought|PRP|nowadays ... every day]] every day. Probably, gum [[chew|will be chewed|FP|in the future]] by many people in the future too.",
  s3topic: "Sushi",
  s3: [
    ["Japanese chefs prepare sushi with fresh fish.", "prepare", "Sushi is prepared with fresh fish (by Japanese chefs).", "is prepared", "sushi", ["with fresh fish"], "Japanese chefs", 0],
    ["Hanaya Yohei invented nigiri sushi in Tokyo.", "invent", "Nigiri sushi was invented in Tokyo by Hanaya Yohei.", "was invented", "nigiri sushi", ["in tokyo"], "Hanaya Yohei", 1],
    ["Japanese immigrants took sushi to the United States.", "take", "Sushi was taken to the United States by Japanese immigrants.", "was taken", "sushi", ["to the united states"], "Japanese immigrants", 1],
    ["Restaurants have created new types of sushi.", "create", "New types of sushi have been created (by restaurants).", "have been created", "types of sushi", [], "restaurants", 0],
    ["Millions of people will try sushi next year.", "try", "Sushi will be tried next year (by millions of people).", "will be tried", "sushi", ["next year"], "millions of people", 0]
  ],
  s4topic: "the History of Coffee",
  s4: [
    ["9th century", "A goat herder discovered coffee in Ethiopia", "discover", "In the 9th century, coffee was discovered in Ethiopia by a goat herder.", "was discovered", "coffee", ["in ethiopia"], "a goat herder", 1],
    ["15th century", "Yemeni farmers grew the first coffee plants", "grow", "In the 15th century, the first coffee plants were grown by Yemeni farmers.", "were grown", "coffee plants", [], "Yemeni farmers", 1],
    ["1554", "Two Syrian men opened the first coffee house in Istanbul", "open", "In 1554, the first coffee house was opened in Istanbul by two Syrian men.", "was opened", "coffee house", ["in istanbul"], "two Syrian men", 1],
    ["1615", "Venetian merchants brought coffee beans to Europe", "bring", "In 1615, coffee beans were brought to Europe by Venetian merchants.", "were brought", "coffee beans", ["to europe"], "Venetian merchants", 1],
    ["1720", "A French officer took a coffee plant to the Caribbean", "take", "In 1720, a coffee plant was taken to the Caribbean by a French officer.", "was taken", "coffee plant", ["to the caribbean"], "a French officer", 1],
    ["1938", "Nestlé created instant coffee", "create", "In 1938, instant coffee was created by Nestlé.", "was created", "instant coffee", [], "Nestlé", 1]
  ]
},
/* ============================ PRUEBA 04 ============================ */
{
  n: 4,
  s1topic: "Disney",
  s1: [
    ["Mickey Mouse was created in 1928.", "P", "was created"],
    ["Walt Disney was a talented artist.", "A", "adj"],
    ["He opened his first park in California.", "A", "act"],
    ["Disney films are watched by millions of children.", "P", "are watched"],
    ["Disney has bought many famous companies.", "A", "perf"],
    ["There are Disney parks in Asia and Europe.", "A", "there"],
    ["The first park was visited by thousands of people on its first day.", "P", "was visited"],
    ["Children will watch Disney films for many years.", "A", "will"]
  ],
  s2: "Ketchup is one of the most famous sauces in the world. Surprisingly, the original sauce [[invent|was invented|PP|centuries ago]] in China centuries ago, and it [[make|was made|PP|alguien la hacía, en el pasado]] from fish, not tomatoes. British sailors [[taste|tasted|PA|]] the sauce in Asia and [[take|took|PA|]] the recipe home. In the 19th century, tomatoes [[add|were added|PP|In the 19th century]] to the recipe by American cooks. In 1876, Henry Heinz [[start|started|PA|In 1876]] selling tomato ketchup in glass bottles, and soon his company [[become|became|PI|soon]] very successful. Sales [[rise|rose|PI|in the 20th century]] quickly in the 20th century. Since 1983, plastic squeeze bottles [[use|have been used|PPP|Since 1983]], and today about 650 million bottles [[sell|are sold|PRP|today ... every year]] every year. Without a doubt, ketchup [[put|will be put|FP|for many years]] on burgers and fries for many years.",
  s3topic: "Tacos",
  s3: [
    ["Mexican families eat tacos every week.", "eat", "Tacos are eaten every week (by Mexican families).", "are eaten", "tacos", ["every week"], "Mexican families", 0],
    ["Silver miners invented tacos in the 18th century.", "invent", "Tacos were invented by silver miners in the 18th century.", "were invented", "tacos", ["in the 18th century"], "silver miners", 1],
    ["Mexican immigrants brought tacos to the United States.", "bring", "Tacos were brought to the United States by Mexican immigrants.", "were brought", "tacos", ["to the united states"], "Mexican immigrants", 1],
    ["Restaurants have sold tacos with new ingredients.", "sell", "Tacos with new ingredients have been sold (by restaurants).", "have been sold", "tacos", ["with new ingredients"], "restaurants", 0],
    ["Chefs will cook tacos at the festival tomorrow.", "cook", "Tacos will be cooked at the festival tomorrow (by chefs).", "will be cooked", "tacos", ["at the festival", "tomorrow"], "chefs", 0]
  ],
  s4topic: "the History of the Bicycle",
  s4: [
    ["1817", "Karl Drais built the first bicycle without pedals", "build", "In 1817, the first bicycle without pedals was built by Karl Drais.", "was built", "bicycle", ["without pedals"], "Karl Drais", 1],
    ["1861", "French mechanics added pedals to the front wheel", "add", "In 1861, pedals were added to the front wheel by French mechanics.", "were added", "pedals", ["to the front wheel"], "French mechanics", 1],
    ["1870s", "Rich young men rode very tall bicycles", "ride", "In the 1870s, very tall bicycles were ridden by rich young men.", "were ridden", "bicycles", ["very tall"], "rich young men", 1],
    ["1885", "John Kemp Starley designed the modern bicycle", "design", "In 1885, the modern bicycle was designed by John Kemp Starley.", "was designed", "modern bicycle", [], "John Kemp Starley", 1],
    ["1888", "John Dunlop invented rubber tyres", "invent", "In 1888, rubber tyres were invented by John Dunlop.", "were invented", "rubber tyres", [], "John Dunlop", 1],
    ["1903", "The French organized the first Tour de France", "organize", "In 1903, the first Tour de France was organized by the French.", "was organized", "tour de france", [], "the French", 1]
  ]
},
/* ============================ PRUEBA 05 ============================ */
{
  n: 5,
  s1topic: "Harry Potter",
  s1: [
    ["Harry Potter was written by J.K. Rowling.", "P", "was written"],
    ["Rowling was very poor before the books.", "A", "adj"],
    ["She wrote the first book in cafés.", "A", "act"],
    ["The books have been translated into 80 languages.", "P", "have been translated"],
    ["Readers have bought more than 500 million copies.", "A", "perf"],
    ["There are seven books in the series.", "A", "there"],
    ["The films were made in England.", "P", "were made"],
    ["Fans will read the books for a long time.", "A", "will"]
  ],
  s2: "Potato chips are a favourite snack all over the world. According to a popular story, they [[invent|were invented|PP|in 1853]] by accident in 1853 in a restaurant in New York. One day, a customer [[complain|complained|PA|One day]] that his fried potatoes were too thick. The angry chef, George Crum, [[cut|cut|PA|el chef hace la acción]] the potatoes very thin and fried them until they were crispy. To his surprise, the customer [[love|loved|PA|]] them! Soon, the new snack [[become|became|PI|Soon]] the speciality of the restaurant. In the 1920s, chips [[sell|were sold|PP|In the 1920s]] in paper bags, and their popularity [[grow|grew|PI|]] very fast. Since then, hundreds of flavours [[create|have been created|PPP|Since then]], and nowadays tons of chips [[eat|are eaten|PRP|nowadays ... every day]] every day. It is certain that potato chips [[enjoy|will be enjoyed|FP|far into the future]] far into the future.",
  s3topic: "Pancakes",
  s3: [
    ["People eat pancakes for breakfast.", "eat", "Pancakes are eaten for breakfast (by people).", "are eaten", "pancakes", ["for breakfast"], "people", 0],
    ["The ancient Greeks cooked pancakes with wine and honey.", "cook", "Pancakes were cooked with wine and honey by the ancient Greeks.", "were cooked", "pancakes", ["with wine and honey"], "the ancient Greeks", 1],
    ["British people celebrated Pancake Day in the Middle Ages.", "celebrate", "Pancake Day was celebrated in the Middle Ages (by British people).", "was celebrated", "pancake day", ["in the middle ages"], "British people", 0],
    ["Chefs have invented many pancake recipes.", "invent", "Many pancake recipes have been invented (by chefs).", "have been invented", "pancake recipes", [], "chefs", 0],
    ["My mother will make pancakes on Sunday.", "make", "Pancakes will be made by my mother on Sunday.", "will be made", "pancakes", ["on sunday"], "my mother", 1]
  ],
  s4topic: "the History of the Telephone",
  s4: [
    ["1876", "Alexander Graham Bell invented the telephone", "invent", "In 1876, the telephone was invented by Alexander Graham Bell.", "was invented", "telephone", [], "Alexander Graham Bell", 1],
    ["1878", "A company opened the first telephone exchange in the USA", "open", "In 1878, the first telephone exchange was opened in the USA (by a company).", "was opened", "telephone exchange", ["in the usa"], "a company", 0],
    ["1915", "Two men made the first call across the USA", "make", "In 1915, the first call across the USA was made by two men.", "was made", "call", ["across the usa"], "two men", 1],
    ["1973", "Martin Cooper made the first mobile phone call", "make", "In 1973, the first mobile phone call was made by Martin Cooper.", "was made", "mobile phone call", [], "Martin Cooper", 1],
    ["1992", "An engineer sent the first text message", "send", "In 1992, the first text message was sent by an engineer.", "was sent", "text message", [], "an engineer", 1],
    ["2007", "Apple presented the first iPhone", "present", "In 2007, the first iPhone was presented by Apple.", "was presented", "iphone", [], "Apple", 1]
  ]
},
/* ============================ PRUEBA 06 ============================ */
{
  n: 6,
  s1topic: "Netflix",
  s1: [
    ["Netflix was founded in 1997.", "P", "was founded"],
    ["At first, the company was very small.", "A", "adj"],
    ["Netflix sent DVDs by post.", "A", "act"],
    ["Its series are watched in 190 countries.", "P", "are watched"],
    ["Netflix has produced hundreds of films.", "A", "perf"],
    ["There are many Netflix series for teenagers.", "A", "there"],
    ["Stranger Things was filmed in the USA.", "P", "was filmed"],
    ["People will watch Netflix on their phones.", "A", "will"]
  ],
  s2: "The ice cream cone is a very practical invention. Before cones existed, ice cream [[serve|was served|PP|Before cones existed]] in small glass cups. At the World's Fair of 1904, an ice cream seller [[run|ran|PA|in 1904]] out of cups. Next to him, a Syrian man [[sell|sold|PA|el hombre hace la acción]] thin waffles called zalabia. The Syrian man [[roll|rolled|PA|]] a waffle into a cone and the ice cream [[put|was put|PP|el helado RECIBE la acción]] inside it. The idea [[become|became|PI|]] famous immediately and the demand [[grow|grew|PI|]] all over the country. In 1912, a machine for making cones [[invent|was invented|PP|In 1912]] by Frederick Bruckman. Since then, billions of cones [[produce|have been produced|PPP|Since then]], and today cones [[sell|are sold|PRP|today]] in every ice cream shop. Surely, cones [[use|will be used|FP|for many years to come]] for many years to come.",
  s3topic: "Football",
  s3: [
    ["Millions of people watch football every weekend.", "watch", "Football is watched every weekend (by millions of people).", "is watched", "football", ["every weekend"], "millions of people", 0],
    ["English students wrote the first football rules in 1848.", "write", "The first football rules were written by English students in 1848.", "were written", "football rules", ["in 1848"], "English students", 1],
    ["Argentina won the World Cup in 2022.", "win", "The World Cup was won by Argentina in 2022.", "was won", "world cup", ["in 2022"], "Argentina", 1],
    ["FIFA has organized the World Cup since 1930.", "organize", "The World Cup has been organized by FIFA since 1930.", "has been organized", "world cup", ["since 1930"], "FIFA", 1],
    ["Fans will buy thousands of shirts next month.", "buy", "Thousands of shirts will be bought next month (by fans).", "will be bought", "shirts", ["next month"], "fans", 0]
  ],
  s4topic: "the History of the Potato",
  s4: [
    ["8000 BC", "Native people grew the first potatoes in Peru", "grow", "In 8000 BC, the first potatoes were grown in Peru (by native people).", "were grown", "potatoes", ["in peru"], "native people", 0],
    ["1536", "Spanish soldiers found potatoes in South America", "find", "In 1536, potatoes were found in South America by Spanish soldiers.", "were found", "potatoes", ["in south america"], "Spanish soldiers", 1],
    ["1570", "Spanish ships carried potatoes to Europe", "carry", "In 1570, potatoes were carried to Europe by Spanish ships.", "were carried", "potatoes", ["to europe"], "Spanish ships", 1],
    ["1589", "Sir Walter Raleigh planted potatoes in Ireland", "plant", "In 1589, potatoes were planted in Ireland by Sir Walter Raleigh.", "were planted", "potatoes", ["in ireland"], "Sir Walter Raleigh", 1],
    ["1785", "Antoine Parmentier gave potato flowers to the King of France", "give", "In 1785, potato flowers were given to the King of France by Antoine Parmentier.", "were given", "potato flowers", ["to the king of france"], "Antoine Parmentier", 1],
    ["1853", "George Crum created the first potato chips", "create", "In 1853, the first potato chips were created by George Crum.", "were created", "potato chips", [], "George Crum", 1]
  ]
},
/* ============================ PRUEBA 07 ============================ */
{
  n: 7,
  s1topic: "Google",
  s1: [
    ["Google was created by two students.", "P", "was created"],
    ["Larry Page and Sergey Brin were students at Stanford.", "A", "adj"],
    ["They worked in a garage at first.", "A", "act"],
    ["Billions of searches are made on Google every day.", "P", "are made"],
    ["Google has bought YouTube.", "A", "perf"],
    ["There are Google offices in many countries.", "A", "there"],
    ["Gmail was launched in 2004.", "P", "was launched"],
    ["People will use Google for a long time.", "A", "will"]
  ],
  s2: "Doughnuts are sweet fried rings that many people love. They [[bring|were brought|PP|in the 17th century]] to America by Dutch immigrants in the 17th century. At that time, they [[call|were called|PP|la gente LAS llamaba así]] \"oily cakes\" because they [[cook|were cooked|PP|alguien las cocinaba]] in hot oil. Later, in 1847, a young sailor called Hanson Gregory [[make|made|PA|in 1847]] a hole in the middle of the dough. He [[say|said|PA|]] that the centre was always raw. After that, the ring shape [[become|became|PI|After that]] the most popular one. During the First World War, doughnuts [[give|were given|PP|by volunteers]] to American soldiers by volunteers, and their popularity [[rise|rose|PI|]]. Since then, thousands of doughnut shops [[open|have been opened|PPP|Since then]], and now millions of doughnuts [[eat|are eaten|PRP|now ... every day]] every day. Doughnuts [[enjoy|will be enjoyed|FP|nuestros nietos: futuro]] by our children and grandchildren too.",
  s3topic: "The Olympic Games",
  s3: [
    ["Billions of people watch the Olympic Games on TV.", "watch", "The Olympic Games are watched on TV (by billions of people).", "are watched", "olympic games", ["on tv"], "billions of people", 0],
    ["The ancient Greeks started the Olympic Games.", "start", "The Olympic Games were started by the ancient Greeks.", "were started", "olympic games", [], "the ancient Greeks", 1],
    ["Pierre de Coubertin organized the first modern Games in 1896.", "organize", "The first modern Games were organized by Pierre de Coubertin in 1896.", "were organized", "games", ["in 1896"], "Pierre de Coubertin", 1],
    ["The organizers have built a new stadium.", "build", "A new stadium has been built (by the organizers).", "has been built", "stadium", [], "the organizers", 0],
    ["Athletes will break many records next summer.", "break", "Many records will be broken next summer (by athletes).", "will be broken", "records", ["next summer"], "athletes", 0]
  ],
  s4topic: "the History of Television",
  s4: [
    ["1925", "John Logie Baird showed the first television images", "show", "In 1925, the first television images were shown by John Logie Baird.", "were shown", "television images", [], "John Logie Baird", 1],
    ["1928", "An American company sold the first TV sets", "sell", "In 1928, the first TV sets were sold by an American company.", "were sold", "tv sets", [], "an American company", 1],
    ["1936", "The BBC started the first TV service in London", "start", "In 1936, the first TV service was started in London by the BBC.", "was started", "tv service", ["in london"], "the BBC", 1],
    ["1954", "Engineers invented colour TV", "invent", "In 1954, colour TV was invented (by engineers).", "was invented", "colour tv", [], "engineers", 0],
    ["1969", "Millions of people watched the Moon landing on TV", "watch", "In 1969, the Moon landing was watched on TV by millions of people.", "was watched", "moon landing", ["on tv"], "millions of people", 1],
    ["1997", "A Japanese company produced the first flat TV", "produce", "In 1997, the first flat TV was produced by a Japanese company.", "was produced", "flat tv", [], "a Japanese company", 1]
  ]
},
/* ============================ PRUEBA 08 ============================ */
{
  n: 8,
  s1topic: "Adidas",
  s1: [
    ["Adidas was founded by Adolf Dassler.", "P", "was founded"],
    ["Adolf and Rudolf Dassler were brothers.", "A", "adj"],
    ["The brothers had a big fight in 1948.", "A", "act"],
    ["Puma was started by Rudolf after the fight.", "P", "was started"],
    ["Adidas has made balls for many World Cups.", "A", "perf"],
    ["There are three stripes on every Adidas shoe.", "A", "there"],
    ["Adidas shirts are worn by many football teams.", "P", "are worn"],
    ["Adidas will design new shoes next year.", "A", "will"]
  ],
  s2: "Pasta is one of the most typical foods of Italy. Some people believe that pasta [[bring|was brought|PP|in 1295]] to Italy from China by Marco Polo in 1295, but this is only a legend. In fact, the Arabs [[introduce|introduced|PA|los árabes hacen la acción]] dry pasta in Sicily many years before. In the 18th century, spaghetti [[sell|was sold/were sold|PP|In the 18th century]] in the streets of Naples, and poor people [[eat|ate|PA|]] it with their hands. Later, tomato sauce [[add|was added|PP|Later]] to the pasta, and the dish [[become|became|PI|]] a symbol of Italian food. When Italian immigrants [[arrive|arrived|PI|]] in Argentina and the USA, they took their recipes with them. Since then, hundreds of pasta shapes [[create|have been created|PPP|Since then]], and today pasta [[cook|is cooked|PRP|today]] in almost every home. Pasta [[love|will be loved|FP|for many more years]] by everybody for many more years.",
  s3topic: "Empanadas",
  s3: [
    ["Argentinians eat empanadas at parties.", "eat", "Empanadas are eaten at parties (by Argentinians).", "are eaten", "empanadas", ["at parties"], "Argentinians", 0],
    ["The Spanish brought empanadas to America.", "bring", "Empanadas were brought to America by the Spanish.", "were brought", "empanadas", ["to america"], "the Spanish", 1],
    ["My grandmother cooked delicious empanadas yesterday.", "cook", "Delicious empanadas were cooked by my grandmother yesterday.", "were cooked", "empanadas", ["yesterday"], "my grandmother", 1],
    ["The school has organized an empanada contest.", "organize", "An empanada contest has been organized (by the school).", "has been organized", "empanada contest", [], "the school", 0],
    ["We will buy two dozen empanadas tonight.", "buy", "Two dozen empanadas will be bought tonight (by us).", "will be bought", "empanadas", ["tonight"], "us", 0]
  ],
  s4topic: "the History of the Airplane",
  s4: [
    ["1903", "The Wright brothers flew the first plane", "fly", "In 1903, the first plane was flown by the Wright brothers.", "was flown", "plane", [], "the Wright brothers", 1],
    ["1914", "A small company started the first passenger flights", "start", "In 1914, the first passenger flights were started (by a small company).", "were started", "passenger flights", [], "a small company", 0],
    ["1919", "Two British pilots crossed the Atlantic for the first time", "cross", "In 1919, the Atlantic was crossed for the first time by two British pilots.", "was crossed", "atlantic", ["for the first time"], "two British pilots", 1],
    ["1927", "Charles Lindbergh made the first solo flight across the Atlantic", "make", "In 1927, the first solo flight across the Atlantic was made by Charles Lindbergh.", "was made", "solo flight", ["across the atlantic"], "Charles Lindbergh", 1],
    ["1952", "A British company built the first jet airliner", "build", "In 1952, the first jet airliner was built by a British company.", "was built", "jet airliner", [], "a British company", 1],
    ["1970", "Boeing produced the first jumbo jet", "produce", "In 1970, the first jumbo jet was produced by Boeing.", "was produced", "jumbo jet", [], "Boeing", 1]
  ]
},
/* ============================ PRUEBA 09 ============================ */
{
  n: 9,
  s1topic: "Instagram",
  s1: [
    ["Instagram was created in 2010.", "P", "was created"],
    ["The first version was very simple.", "A", "adj"],
    ["Facebook bought Instagram in 2012.", "A", "act"],
    ["Millions of photos are uploaded every day.", "P", "are uploaded"],
    ["Instagram has added many new functions.", "A", "perf"],
    ["There are more than two billion users.", "A", "there"],
    ["The app was downloaded by one million people in two months.", "P", "was downloaded"],
    ["Teenagers will use new apps in the future.", "A", "will"]
  ],
  s2: "The croissant is a typical French breakfast, but its story started in Austria. According to a legend, the first crescent-shaped bread [[bake|was baked|PP|in 1683]] in Vienna in 1683. That year, the Turkish army [[attack|attacked|PA|That year]] the city. Some bakers [[hear|heard|PA|]] the enemy at night and gave the alarm, so the city [[save|was saved|PP|la ciudad RECIBE la acción]]. To celebrate, a bread with the shape of the Turkish moon [[create|was created|PP|by the bakers]] by the bakers. In 1770, the Austrian princess Marie Antoinette [[go|went|PI|In 1770]] to France and the bread [[become|became|PI|]] popular there. The French bakers [[change|changed|PA|]] the recipe and made it with butter. Since then, the croissant [[copy|has been copied|PPP|Since then]] in many countries, and nowadays millions of croissants [[eat|are eaten|PRP|nowadays ... every morning]] every morning. In Argentina, they are called \"medialunas\", and they [[enjoy|will be enjoyed|FP|for many more years]] with mate for many more years.",
  s3topic: "Dulce de leche",
  s3: [
    ["Argentinians eat dulce de leche every day.", "eat", "Dulce de leche is eaten every day (by Argentinians).", "is eaten", "dulce de leche", ["every day"], "Argentinians", 0],
    ["A servant created dulce de leche in 1829.", "create", "Dulce de leche was created by a servant in 1829.", "was created", "dulce de leche", ["in 1829"], "a servant", 1],
    ["Many families made dulce de leche at home.", "make", "Dulce de leche was made at home (by many families).", "was made", "dulce de leche", ["at home"], "many families", 0],
    ["Factories have exported dulce de leche to many countries.", "export", "Dulce de leche has been exported to many countries (by factories).", "has been exported", "dulce de leche", ["to many countries"], "factories", 0],
    ["Bakers will use dulce de leche in new desserts.", "use", "Dulce de leche will be used in new desserts (by bakers).", "will be used", "dulce de leche", ["in new desserts"], "bakers", 0]
  ],
  s4topic: "the History of Tango",
  s4: [
    ["1880s", "Poor immigrants danced the first tangos in Buenos Aires", "dance", "In the 1880s, the first tangos were danced in Buenos Aires by poor immigrants.", "were danced", "tangos", ["in buenos aires"], "poor immigrants", 1],
    ["1890s", "Musicians played tango with the bandoneón", "play", "In the 1890s, tango was played with the bandoneón (by musicians).", "was played", "tango", ["with the bandoneon"], "musicians", 0],
    ["1913", "Rich Parisians learned the tango in elegant halls", "learn", "In 1913, the tango was learned in elegant halls by rich Parisians.", "was learned/was learnt", "tango", ["in elegant halls"], "rich Parisians", 1],
    ["1917", "Carlos Gardel sang the first tango song", "sing", "In 1917, the first tango song was sung by Carlos Gardel.", "was sung", "tango song", [], "Carlos Gardel", 1],
    ["1940s", "Big orchestras recorded hundreds of tangos", "record", "In the 1940s, hundreds of tangos were recorded by big orchestras.", "were recorded", "tangos", [], "big orchestras", 1],
    ["2009", "UNESCO declared tango a World Heritage", "declare", "In 2009, tango was declared a World Heritage by UNESCO.", "was declared", "tango", ["world heritage"], "UNESCO", 1]
  ]
},
/* ============================ PRUEBA 10 ============================ */
{
  n: 10,
  s1topic: "Toyota",
  s1: [
    ["Toyota was founded in Japan in 1937.", "P", "was founded"],
    ["Kiichiro Toyoda was an engineer.", "A", "adj"],
    ["His father made machines for textiles.", "A", "act"],
    ["Toyota cars are driven all over the world.", "P", "are driven"],
    ["Toyota has sold more than 300 million cars.", "A", "perf"],
    ["There are Toyota factories in Argentina.", "A", "there"],
    ["The Prius was presented in 1997.", "P", "was presented"],
    ["Engineers will build electric cars in the future.", "A", "will"]
  ],
  s2: "Cornflakes are one of the most popular breakfast cereals. They [[invent|were invented|PP|in 1894]] by accident in 1894 by the Kellogg brothers in Michigan. One day, the brothers [[leave|left|PA|One day]] some cooked wheat for many hours. When they [[return|returned|PI|]], the wheat was dry, but they [[decide|decided|PA|]] to roll it anyway. Flakes [[produce|were produced|PP|los copos RECIBEN la acción]] and the brothers served them to their patients. Later, the same process [[use|was used|PP|Later]] with corn. In 1906, Will Kellogg [[start|started|PA|In 1906]] his own company, and cornflakes soon [[become|became|PI|]] a success. Since then, many new cereals [[create|have been created|PPP|Since then]], and today cereal [[eat|is eaten|PRP|today ... every morning]] by millions of children every morning. Probably, cereals [[eat|will be eaten|FP|for many more years]] for breakfast for many more years.",
  s3topic: "Chess",
  s3: [
    ["Millions of people play chess online.", "play", "Chess is played online (by millions of people).", "is played", "chess", ["online"], "millions of people", 0],
    ["The Indians invented chess many centuries ago.", "invent", "Chess was invented by the Indians many centuries ago.", "was invented", "chess", ["many centuries ago"], "the Indians", 1],
    ["The Arabs took chess to Spain.", "take", "Chess was taken to Spain by the Arabs.", "was taken", "chess", ["to spain"], "the Arabs", 1],
    ["Computers have beaten the best players.", "beat", "The best players have been beaten by computers.", "have been beaten", "players", [], "computers", 1],
    ["Our school will organize a chess tournament next week.", "organize", "A chess tournament will be organized next week (by our school).", "will be organized", "chess tournament", ["next week"], "our school", 0]
  ],
  s4topic: "the History of the Eiffel Tower",
  s4: [
    ["1884", "Two engineers designed the Eiffel Tower", "design", "In 1884, the Eiffel Tower was designed by two engineers.", "was designed", "eiffel tower", [], "two engineers", 1],
    ["1887", "About 300 workers started the construction", "start", "In 1887, the construction was started by about 300 workers.", "was started", "construction", [], "300 workers", 1],
    ["1889", "Gustave Eiffel opened the tower to the public", "open", "In 1889, the tower was opened to the public by Gustave Eiffel.", "was opened", "tower", ["to the public"], "Gustave Eiffel", 1],
    ["1889", "Many people criticized the tower", "criticize", "In 1889, the tower was criticized by many people.", "was criticized", "tower", [], "many people", 1],
    ["1909", "The government used the tower as a radio antenna", "use", "In 1909, the tower was used as a radio antenna by the government.", "was used", "tower", ["as a radio antenna"], "the government", 1],
    ["1944", "The French people saved the tower from destruction", "save", "In 1944, the tower was saved from destruction by the French people.", "was saved", "tower", ["from destruction"], "the French people", 1]
  ]
},
/* ============================ PRUEBA 11 ============================ */
{
  n: 11,
  s1topic: "Spotify",
  s1: [
    ["Spotify was created in Sweden.", "P", "was created"],
    ["Daniel Ek was only 23 years old.", "A", "adj"],
    ["Spotify changed the music industry.", "A", "act"],
    ["Millions of songs are played on Spotify every day.", "P", "are played"],
    ["Spotify has paid billions to artists.", "A", "perf"],
    ["There are millions of podcasts on the app.", "A", "there"],
    ["The app is used by more than 600 million people.", "P", "is used"],
    ["Artists will upload new songs tomorrow.", "A", "will"]
  ],
  s2: "The popsicle is a frozen sweet that kids love in summer. It [[invent|was invented|PP|in 1905]] by accident in 1905 by an eleven-year-old boy called Frank Epperson. One cold night, Frank [[leave|left|PA|One cold night]] a glass of soda with a stick in it outside his house, and he [[forget|forgot|PA|]] about it. The next morning, the drink [[freeze|froze|PI|The next morning]]. Frank [[call|called|PA|Frank hace la acción]] it the \"Epsicle\". Years later, in 1923, the idea [[sell|was sold|PP|in 1923]] to a company and the name [[change|was changed|PP|by his children]] to \"Popsicle\" by his children. Popsicles [[become|became|PI|in the 1920s]] very popular during the hot summers of the 1920s. Since then, more than three billion popsicles [[sell|have been sold|PPP|Since then]], and nowadays they [[make|are made|PRP|nowadays]] in hundreds of flavours. Popsicles [[eat|will be eaten|FP|for many more summers]] on the beach for many more summers.",
  s3topic: "Smartphones",
  s3: [
    ["Teenagers use smartphones all day.", "use", "Smartphones are used all day (by teenagers).", "are used", "smartphones", ["all day"], "teenagers", 0],
    ["IBM created the first smartphone in 1994.", "create", "The first smartphone was created by IBM in 1994.", "was created", "smartphone", ["in 1994"], "IBM", 1],
    ["Steve Jobs presented the iPhone in 2007.", "present", "The iPhone was presented by Steve Jobs in 2007.", "was presented", "iphone", ["in 2007"], "Steve Jobs", 1],
    ["Companies have sold billions of smartphones.", "sell", "Billions of smartphones have been sold (by companies).", "have been sold", "smartphones", [], "companies", 0],
    ["Scientists will develop better batteries.", "develop", "Better batteries will be developed (by scientists).", "will be developed", "batteries", [], "scientists", 0]
  ],
  s4topic: "the History of the Titanic",
  s4: [
    ["1911", "Thousands of workers built the Titanic in Belfast", "build", "In 1911, the Titanic was built in Belfast by thousands of workers.", "was built", "titanic", ["in belfast"], "thousands of workers", 1],
    ["1912", "Rich passengers bought expensive tickets", "buy", "In 1912, expensive tickets were bought by rich passengers.", "were bought", "tickets", [], "rich passengers", 1],
    ["1912", "The crew saw an iceberg too late", "see", "In 1912, an iceberg was seen too late by the crew.", "was seen", "iceberg", ["too late"], "the crew", 1],
    ["1912", "Another ship rescued 705 people", "rescue", "In 1912, 705 people were rescued by another ship.", "were rescued", "people", [], "another ship", 1],
    ["1985", "Scientists found the wreck of the Titanic", "find", "In 1985, the wreck of the Titanic was found by scientists.", "was found", "wreck", [], "scientists", 1],
    ["1997", "James Cameron made a famous film about the Titanic", "make", "In 1997, a famous film about the Titanic was made by James Cameron.", "was made", "film", [], "James Cameron", 1]
  ]
},
/* ============================ PRUEBA 12 ============================ */
{
  n: 12,
  s1topic: "YouTube",
  s1: [
    ["YouTube was created by three friends.", "P", "was created"],
    ["The first video was only 19 seconds long.", "A", "adj"],
    ["Google bought YouTube in 2006.", "A", "act"],
    ["Five hundred hours of video are uploaded every minute.", "P", "are uploaded"],
    ["Some YouTubers have become very rich.", "A", "perf"],
    ["There are videos about every topic.", "A", "there"],
    ["Music videos are watched by millions of people.", "P", "are watched"],
    ["Students will watch tutorials before the exam.", "A", "will"]
  ],
  s2: "Nutella is a famous chocolate and hazelnut cream. It [[create|was created|PP|in the 1940s]] in Italy in the 1940s by a baker called Pietro Ferrero. At that time, chocolate was very expensive because of the war, so Ferrero [[mix|mixed|PA|Ferrero hace la acción]] it with hazelnuts, which [[grow|grew|PI|]] in large quantities in the region. At first, the cream [[sell|was sold|PP|At first]] in solid blocks, and children [[cut|cut|PA|]] slices and put them on bread. In 1964, the recipe [[improve|was improved|PP|In 1964]] by his son Michele and the name \"Nutella\" [[choose|was chosen|PP|el nombre RECIBE la acción]]. Soon, the product [[become|became|PI|Soon]] famous all over Europe. Since then, Nutella [[sell|has been sold|PPP|Since then]] in more than 160 countries, and today a jar [[sell|is sold|PRP|today]] every 2.5 seconds. Nutella [[enjoy|will be enjoyed|FP|for many more years]] by chocolate lovers for many more years.",
  s3topic: "Christmas",
  s3: [
    ["People decorate Christmas trees in December.", "decorate", "Christmas trees are decorated in December (by people).", "are decorated", "christmas trees", ["in december"], "people", 0],
    ["Germans used the first Christmas trees.", "use", "The first Christmas trees were used by Germans.", "were used", "christmas trees", [], "Germans", 1],
    ["Henry Cole sent the first Christmas card in 1843.", "send", "The first Christmas card was sent by Henry Cole in 1843.", "was sent", "christmas card", ["in 1843"], "Henry Cole", 1],
    ["Children have written thousands of letters to Santa.", "write", "Thousands of letters have been written to Santa (by children).", "have been written", "letters", ["to santa"], "children", 0],
    ["My family will cook a big dinner on Christmas Eve.", "cook", "A big dinner will be cooked on Christmas Eve (by my family).", "will be cooked", "dinner", ["on christmas eve"], "my family", 0]
  ],
  s4topic: "the Space Race",
  s4: [
    ["1957", "The Soviet Union launched the first satellite", "launch", "In 1957, the first satellite was launched by the Soviet Union.", "was launched", "satellite", [], "the Soviet Union", 1],
    ["1961", "The Russians sent Yuri Gagarin into space", "send", "In 1961, Yuri Gagarin was sent into space by the Russians.", "was sent", "yuri gagarin", ["into space"], "the Russians", 1],
    ["1969", "Neil Armstrong took the first step on the Moon", "take", "In 1969, the first step on the Moon was taken by Neil Armstrong.", "was taken", "step", ["on the moon"], "Neil Armstrong", 1],
    ["1969", "About 600 million people watched the Moon landing", "watch", "In 1969, the Moon landing was watched by about 600 million people.", "was watched", "moon landing", [], "600 million people", 1],
    ["1990", "NASA put the Hubble telescope into space", "put", "In 1990, the Hubble telescope was put into space by NASA.", "was put", "hubble telescope", ["into space"], "NASA", 1],
    ["1998", "Many countries built the International Space Station", "build", "In 1998, the International Space Station was built by many countries.", "was built", "international space station", [], "many countries", 1]
  ]
},
/* ============================ PRUEBA 13 ============================ */
{
  n: 13,
  s1topic: "PlayStation",
  s1: [
    ["The first PlayStation was sold in 1994.", "P", "was sold"],
    ["Sony was a famous company before video games.", "A", "adj"],
    ["Sony made radios and televisions.", "A", "act"],
    ["The PS2 is still considered the best-selling console.", "P", "is still considered"],
    ["Gamers have played millions of hours of FIFA.", "A", "perf"],
    ["There are thousands of PlayStation games.", "A", "there"],
    ["The PS5 was launched in 2020.", "P", "was launched"],
    ["Sony will sell a new console soon.", "A", "will"]
  ],
  s2: "Mate is the most traditional drink in Argentina, Uruguay and Paraguay. Long before the Spanish arrived, yerba mate [[drink|was drunk|PP|by the Guaraní people]] by the Guaraní people. They [[consider|considered|PA|ellos hacen la acción]] it a gift from the gods. In the 17th century, the Jesuits [[learn|learned/learnt|PA|]] how to grow the plant, and big plantations [[create|were created|PP|In the 17th century]] in Misiones. Soon, mate [[become|became|PI|Soon]] popular among the gauchos, who [[carry|carried|PA|]] their gourds everywhere. In the 20th century, yerba [[sell|was sold|PP|In the 20th century]] in paper packets in every grocery store, and its consumption [[grow|grew|PI|]] enormously. Since then, mate [[export|has been exported|PPP|Since then]] to Syria, Lebanon and many other countries, and nowadays it [[drink|is drunk|PRP|nowadays ... every day]] by millions of people every day. Mate [[share|will be shared|FP|for many generations]] among friends for many generations.",
  s3topic: "Dinosaurs",
  s3: [
    ["Children love dinosaur films.", "love", "Dinosaur films are loved (by children).", "are loved", "dinosaur films", [], "children", 0],
    ["Mary Anning found many fossils in England.", "find", "Many fossils were found in England by Mary Anning.", "were found", "fossils", ["in england"], "Mary Anning", 1],
    ["A big asteroid killed the dinosaurs.", "kill", "The dinosaurs were killed by a big asteroid.", "were killed", "dinosaurs", [], "a big asteroid", 1],
    ["Scientists have discovered a new dinosaur in Argentina.", "discover", "A new dinosaur has been discovered in Argentina (by scientists).", "has been discovered", "dinosaur", ["in argentina"], "scientists", 0],
    ["The museum will show the dinosaur next year.", "show", "The dinosaur will be shown next year (by the museum).", "will be shown", "dinosaur", ["next year"], "the museum", 0]
  ],
  s4topic: "the History of the Computer",
  s4: [
    ["1837", "Charles Babbage designed the first mechanical computer", "design", "In 1837, the first mechanical computer was designed by Charles Babbage.", "was designed", "mechanical computer", [], "Charles Babbage", 1],
    ["1843", "Ada Lovelace wrote the first computer program", "write", "In 1843, the first computer program was written by Ada Lovelace.", "was written", "computer program", [], "Ada Lovelace", 1],
    ["1946", "American scientists built ENIAC", "build", "In 1946, ENIAC was built by American scientists.", "was built", "eniac", [], "American scientists", 1],
    ["1976", "Steve Jobs and Steve Wozniak sold the first Apple computer", "sell", "In 1976, the first Apple computer was sold by Steve Jobs and Steve Wozniak.", "was sold", "apple computer", [], "Steve Jobs and Steve Wozniak", 1],
    ["1981", "IBM presented the first personal computer", "present", "In 1981, the first personal computer was presented by IBM.", "was presented", "personal computer", [], "IBM", 1],
    ["1985", "Microsoft created Windows", "create", "In 1985, Windows was created by Microsoft.", "was created", "windows", [], "Microsoft", 1]
  ]
},
/* ============================ PRUEBA 14 ============================ */
{
  n: 14,
  s1topic: "Mercado Libre",
  s1: [
    ["Mercado Libre was founded in Argentina in 1999.", "P", "was founded"],
    ["Marcos Galperin was a young student.", "A", "adj"],
    ["He wrote the business plan at university.", "A", "act"],
    ["Millions of products are sold on the website every day.", "P", "are sold"],
    ["The company has grown a lot.", "A", "perf"],
    ["There are offices in 18 countries.", "A", "there"],
    ["Packages are delivered in less than 24 hours.", "P", "are delivered"],
    ["People will buy more things online.", "A", "will"]
  ],
  s2: "The alfajor is one of the most loved sweets in Argentina. Its origin is Arabic: the first alfajores [[make|were made|PP|centuries ago]] centuries ago with honey and nuts. The Arabs [[take|took|PA|los árabes hacen la acción]] the recipe to Spain, and later the Spanish [[bring|brought|PA|]] it to America. In Argentina, the recipe [[change|was changed|PP|la receta RECIBE la acción]] completely: the alfajor [[fill|was filled|PP|]] with dulce de leche and covered with chocolate. In 1869, the first alfajor factory [[open|was opened|PP|In 1869]] in Santa Fe. During the 20th century, alfajores [[become|became|PI|During the 20th century]] a typical snack, and their popularity [[grow|grew|PI|]] all over the country. Since then, hundreds of brands [[create|have been created|PPP|Since then]], and today about six million alfajores [[eat|are eaten|PRP|today ... every day]] every day in Argentina. Alfajores [[enjoy|will be enjoyed|FP|forever]] by Argentinians forever.",
  s3topic: "The cinema",
  s3: [
    ["People watch films in cinemas.", "watch", "Films are watched in cinemas (by people).", "are watched", "films", ["in cinemas"], "people", 0],
    ["The Lumière brothers showed the first film in 1895.", "show", "The first film was shown by the Lumière brothers in 1895.", "was shown", "film", ["in 1895"], "the Lumière brothers", 1],
    ["Walt Disney made the first long cartoon.", "make", "The first long cartoon was made by Walt Disney.", "was made", "long cartoon", [], "Walt Disney", 1],
    ["Hollywood has produced thousands of films.", "produce", "Thousands of films have been produced by Hollywood.", "have been produced", "films", [], "Hollywood", 1],
    ["My friends will see the new Marvel film on Friday.", "see", "The new Marvel film will be seen on Friday (by my friends).", "will be seen", "marvel film", ["on friday"], "my friends", 0]
  ],
  s4topic: "the Birth of Argentina",
  s4: [
    ["1810", "The people of Buenos Aires formed the first government", "form", "In 1810, the first government was formed by the people of Buenos Aires.", "was formed", "government", [], "the people of Buenos Aires", 1],
    ["1812", "Manuel Belgrano created the Argentine flag", "create", "In 1812, the Argentine flag was created by Manuel Belgrano.", "was created", "flag", [], "Manuel Belgrano", 1],
    ["1812", "Soldiers raised the flag in Rosario for the first time", "raise", "In 1812, the flag was raised in Rosario for the first time (by soldiers).", "was raised", "flag", ["in rosario", "for the first time"], "soldiers", 0],
    ["1816", "Representatives declared independence in Tucumán", "declare", "In 1816, independence was declared in Tucumán (by representatives).", "was declared", "independence", ["in tucuman"], "representatives", 0],
    ["1817", "San Martín crossed the Andes", "cross", "In 1817, the Andes were crossed by San Martín.", "were crossed", "andes", [], "San Martín", 1],
    ["1853", "The Congress wrote the National Constitution", "write", "In 1853, the National Constitution was written by the Congress.", "was written", "constitution", [], "the Congress", 1]
  ]
},
/* ============================ PRUEBA 15 ============================ */
{
  n: 15,
  s1topic: "Starbucks",
  s1: [
    ["Starbucks was founded in Seattle.", "P", "was founded"],
    ["The first shop was very small.", "A", "adj"],
    ["It sold coffee beans, not drinks.", "A", "act"],
    ["Millions of coffees are served every day.", "P", "are served"],
    ["Starbucks has opened more than 35,000 shops.", "A", "perf"],
    ["There are Starbucks cafés in Buenos Aires.", "A", "there"],
    ["The company was bought by Howard Schultz in 1987.", "P", "was bought"],
    ["Customers will try new drinks this winter.", "A", "will"]
  ],
  s2: "The milanesa is one of the favourite dishes of Argentine families. Its origin is in Europe: a similar dish [[cook|was cooked|PP|in the 19th century]] in Milan, Italy, in the 19th century, and it [[call|was called|PP|la gente LO llamaba así]] \"cotoletta alla milanese\". In Vienna, people [[prepare|prepared|PA|la gente hace la acción]] a similar dish called \"schnitzel\". At the end of the 19th century, millions of Italians [[arrive|arrived|PI|At the end of the 19th century]] in Argentina and [[bring|brought|PA|]] their recipes with them. Soon, the milanesa [[become|became|PI|Soon]] a typical dish. In the 1940s, a new version [[invent|was invented|PP|In the 1940s]] in a restaurant called Napoli: the \"milanesa a la napolitana\", with ham, cheese and tomato. Since then, many versions [[create|have been created|PPP|Since then]], and today milanesas [[eat|are eaten|PRP|today]] in almost every home. Milanesas [[serve|will be served|FP|for many more years]] with French fries for many more years.",
  s3topic: "WhatsApp",
  s3: [
    ["Billions of people use WhatsApp.", "use", "WhatsApp is used (by billions of people).", "is used", "whatsapp", [], "billions of people", 0],
    ["Two former Yahoo employees created WhatsApp in 2009.", "create", "WhatsApp was created by two former Yahoo employees in 2009.", "was created", "whatsapp", ["in 2009"], "two former Yahoo employees", 1],
    ["Facebook bought WhatsApp in 2014.", "buy", "WhatsApp was bought by Facebook in 2014.", "was bought", "whatsapp", ["in 2014"], "Facebook", 1],
    ["Users have sent more than 100 billion messages today.", "send", "More than 100 billion messages have been sent today (by users).", "have been sent", "messages", ["today"], "users", 0],
    ["The company will add new functions next year.", "add", "New functions will be added next year (by the company).", "will be added", "functions", ["next year"], "the company", 0]
  ],
  s4topic: "Christopher Columbus",
  s4: [
    ["1484", "The King of Portugal rejected Columbus's plan", "reject", "In 1484, Columbus's plan was rejected by the King of Portugal.", "was rejected", "plan", [], "the King of Portugal", 1],
    ["1492", "The Catholic Monarchs financed the trip", "finance", "In 1492, the trip was financed by the Catholic Monarchs.", "was financed", "trip", [], "the Catholic Monarchs", 1],
    ["1492", "The sailors saw land after 70 days", "see", "In 1492, land was seen after 70 days by the sailors.", "was seen", "land", ["after 70 days"], "the sailors", 1],
    ["1492", "Columbus called the native people \"Indians\"", "call", "In 1492, the native people were called \"Indians\" by Columbus.", "were called", "native people", ["indians"], "Columbus", 1],
    ["1493", "Columbus took gold and parrots to Spain", "take", "In 1493, gold and parrots were taken to Spain by Columbus.", "were taken", "gold and parrots", ["to spain"], "Columbus", 1],
    ["1507", "A German mapmaker named the new continent \"America\"", "name", "In 1507, the new continent was named \"America\" by a German mapmaker.", "was named", "continent", ["america"], "a German mapmaker", 1]
  ]
},
/* ============================ PRUEBA 16 ============================ */
{
  n: 16,
  s1topic: "Barbie",
  s1: [
    ["Barbie was created by Ruth Handler.", "P", "was created"],
    ["Ruth was the wife of a toy maker.", "A", "adj"],
    ["She named the doll after her daughter.", "A", "act"],
    ["A Barbie doll is sold every three seconds.", "P", "is sold"],
    ["Barbie has had more than 200 jobs.", "A", "perf"],
    ["There is a Barbie film from 2023.", "A", "there"],
    ["The first dolls were made in Japan.", "P", "were made"],
    ["Children will play with dolls for many years.", "A", "will"]
  ],
  s2: "Chocolate chip cookies are the most popular cookies in the USA. They [[invent|were invented|PP|in 1938]] in 1938 by Ruth Wakefield, the owner of a small hotel in Massachusetts. One day, she [[want|wanted|PA|One day]] to make chocolate cookies, but she [[have|had|PA|]] no baker's chocolate. So, she [[break|broke|PA|ella hace la acción]] a chocolate bar into small pieces and added them to the dough. She expected the chocolate to melt, but the pieces [[stay|stayed|PI|]] whole. The cookies [[serve|were served|PP|las galletitas RECIBEN la acción]] to the hotel guests, who loved them. Soon, the recipe [[publish|was published|PP|Soon]] in newspapers, and the cookies [[become|became|PI|]] famous. Since then, the recipe [[print|has been printed|PPP|Since then]] on every packet of chocolate chips, and nowadays about seven billion cookies [[eat|are eaten|PRP|nowadays ... every year]] every year in the USA. Chocolate chip cookies [[bake|will be baked|FP|for many more generations]] for many more generations.",
  s3topic: "The Beatles",
  s3: [
    ["Millions of fans still love the Beatles.", "love", "The Beatles are still loved (by millions of fans).", "are still loved/are loved", "beatles", [], "millions of fans", 0],
    ["John Lennon and Paul McCartney wrote most of their songs.", "write", "Most of their songs were written by John Lennon and Paul McCartney.", "were written", "songs", [], "John Lennon and Paul McCartney", 1],
    ["The band recorded their first album in 1963.", "record", "Their first album was recorded in 1963 (by the band).", "was recorded", "album", ["in 1963"], "the band", 0],
    ["People have sold more than 600 million Beatles records.", "sell", "More than 600 million Beatles records have been sold.", "have been sold", "records", [], "people", 0],
    ["Young musicians will play their songs for many years.", "play", "Their songs will be played for many years (by young musicians).", "will be played", "songs", ["for many years"], "young musicians", 0]
  ],
  s4topic: "the Statue of Liberty",
  s4: [
    ["1865", "Édouard de Laboulaye proposed the idea of a statue", "propose", "In 1865, the idea of a statue was proposed by Édouard de Laboulaye.", "was proposed", "idea", [], "Édouard de Laboulaye", 1],
    ["1875", "Frédéric Bartholdi designed the statue", "design", "In 1875, the statue was designed by Frédéric Bartholdi.", "was designed", "statue", [], "Frédéric Bartholdi", 1],
    ["1881", "Gustave Eiffel built the metal structure", "build", "In 1881, the metal structure was built by Gustave Eiffel.", "was built", "metal structure", [], "Gustave Eiffel", 1],
    ["1885", "A French ship carried the statue to New York in 350 pieces", "carry", "In 1885, the statue was carried to New York in 350 pieces by a French ship.", "was carried", "statue", ["to new york", "in 350 pieces"], "a French ship", 1],
    ["1885", "American people collected money for the pedestal", "collect", "In 1885, money for the pedestal was collected by American people.", "was collected", "money", ["for the pedestal"], "American people", 1],
    ["1886", "President Cleveland opened the statue", "open", "In 1886, the statue was opened by President Cleveland.", "was opened", "statue", [], "President Cleveland", 1]
  ]
},
/* ============================ PRUEBA 17 ============================ */
{
  n: 17,
  s1topic: "Nintendo",
  s1: [
    ["Nintendo was founded in 1889.", "P", "was founded"],
    ["At first, Nintendo was a card company.", "A", "adj"],
    ["It made playing cards by hand.", "A", "act"],
    ["Super Mario was designed by Shigeru Miyamoto.", "P", "was designed"],
    ["Nintendo has sold millions of Switch consoles.", "A", "perf"],
    ["There are hundreds of Mario games.", "A", "there"],
    ["Pokémon games are played by children everywhere.", "P", "are played"],
    ["Nintendo will present new games in June.", "A", "will"]
  ],
  s2: "Peanut butter is a very popular food in the United States. A peanut paste [[make|was made|PP|by the Aztecs]] by the Aztecs centuries ago, but the modern version is more recent. In 1884, a Canadian man, Marcellus Edson, [[get|got|PA|In 1884]] a patent for peanut paste. Some years later, in 1895, a machine to produce peanut butter [[invent|was invented|PP|in 1895]] by John Kellogg, and the butter [[give|was given|PP|la manteca RECIBE la acción]] to patients without teeth. In 1904, peanut butter [[present|was presented|PP|In 1904]] at the World's Fair in St. Louis, and people [[taste|tasted|PA|]] it for the first time. Soon, its popularity [[grow|grew|PI|Soon]], and during the Second World War it [[become|became|PI|]] an important food for soldiers. Since then, peanut butter [[export|has been exported|PPP|Since then]] to many countries, and today it [[eat|is eaten|PRP|today]] in 90% of American homes. Peanut butter sandwiches [[prepare|will be prepared|FP|for many more years]] for school lunches for many more years.",
  s3topic: "Halloween",
  s3: [
    ["Children wear costumes on Halloween.", "wear", "Costumes are worn on Halloween (by children).", "are worn", "costumes", ["on halloween"], "children", 0],
    ["The Celts celebrated the first Halloween in Ireland.", "celebrate", "The first Halloween was celebrated in Ireland by the Celts.", "was celebrated", "halloween", ["in ireland"], "the Celts", 1],
    ["Irish immigrants took Halloween to the USA.", "take", "Halloween was taken to the USA by Irish immigrants.", "was taken", "halloween", ["to the usa"], "Irish immigrants", 1],
    ["My neighbours have bought a lot of sweets.", "buy", "A lot of sweets have been bought (by my neighbours).", "have been bought/has been bought", "sweets", [], "my neighbours", 0],
    ["We will carve pumpkins on Saturday.", "carve", "Pumpkins will be carved on Saturday (by us).", "will be carved", "pumpkins", ["on saturday"], "us", 0]
  ],
  s4topic: "the History of Books",
  s4: [
    ["1440", "Johannes Gutenberg invented the printing press", "invent", "In 1440, the printing press was invented by Johannes Gutenberg.", "was invented", "printing press", [], "Johannes Gutenberg", 1],
    ["1455", "Gutenberg printed the first Bible", "print", "In 1455, the first Bible was printed by Gutenberg.", "was printed", "bible", [], "Gutenberg", 1],
    ["1476", "William Caxton took the printing press to England", "take", "In 1476, the printing press was taken to England by William Caxton.", "was taken", "printing press", ["to england"], "William Caxton", 1],
    ["1605", "Miguel de Cervantes wrote Don Quixote", "write", "In 1605, Don Quixote was written by Miguel de Cervantes.", "was written", "don quixote", [], "Miguel de Cervantes", 1],
    ["1935", "A British company sold the first paperback books", "sell", "In 1935, the first paperback books were sold by a British company.", "were sold", "paperback books", [], "a British company", 1],
    ["2007", "Amazon presented the first Kindle", "present", "In 2007, the first Kindle was presented by Amazon.", "was presented", "kindle", [], "Amazon", 1]
  ]
},
/* ============================ PRUEBA 18 ============================ */
{
  n: 18,
  s1topic: "Lionel Messi",
  s1: [
    ["Messi was discovered by Barcelona at 13.", "P", "was discovered"],
    ["Messi is a great football player.", "A", "adj"],
    ["He scored his first goal for Barcelona in 2005.", "A", "act"],
    ["His medical treatment was paid by the club.", "P", "was paid"],
    ["Messi has won eight Ballon d'Or awards.", "A", "perf"],
    ["There are murals of Messi in many cities.", "A", "there"],
    ["The 2022 World Cup was won by Argentina.", "P", "was won"],
    ["Fans will remember Messi forever.", "A", "will"]
  ],
  s2: "The asado is much more than a meal in Argentina: it is a tradition. In the 18th century, the gauchos [[cook|cooked|PA|los gauchos hacen la acción]] meat over a fire in the middle of the pampas. At that time, cows [[find|were found|PP|At that time]] everywhere, and meat [[consider|was considered|PP|la carne RECIBE la acción]] a cheap food. The meat [[cut|was cut|PP|la carne RECIBE la acción]] in big pieces and cooked slowly for many hours. When European immigrants [[arrive|arrived|PI|]], the asado [[become|became|PI|]] a family celebration. In the 20th century, the first parrillas [[open|were opened|PP|In the 20th century]] in Buenos Aires, and families [[start|started|PA|]] to meet every Sunday to eat asado. Since then, the asado [[declare|has been declared|PPP|Since then]] a national tradition, and nowadays it [[prepare|is prepared|PRP|nowadays]] by the \"asador\" while everybody waits. The asado [[enjoy|will be enjoyed|FP|for many more Sundays]] by Argentinians for many more Sundays.",
  s3topic: "The Mona Lisa",
  s3: [
    ["Thousands of tourists visit the Louvre every day.", "visit", "The Louvre is visited every day (by thousands of tourists).", "is visited", "louvre", ["every day"], "thousands of tourists", 0],
    ["Leonardo da Vinci painted the Mona Lisa.", "paint", "The Mona Lisa was painted by Leonardo da Vinci.", "was painted", "mona lisa", [], "Leonardo da Vinci", 1],
    ["An Italian man stole the painting in 1911.", "steal", "The painting was stolen by an Italian man in 1911.", "was stolen", "painting", ["in 1911"], "an Italian man", 1],
    ["Experts have studied the painting for centuries.", "study", "The painting has been studied for centuries (by experts).", "has been studied", "painting", ["for centuries"], "experts", 0],
    ["The museum will move the painting to a new room.", "move", "The painting will be moved to a new room (by the museum).", "will be moved", "painting", ["to a new room"], "the museum", 0]
  ],
  s4topic: "the Pyramids of Egypt",
  s4: [
    ["2560 BC", "Thousands of workers built the Great Pyramid", "build", "In 2560 BC, the Great Pyramid was built by thousands of workers.", "was built", "great pyramid", [], "thousands of workers", 1],
    ["2560 BC", "The Egyptians used the pyramid as a tomb for the pharaoh", "use", "In 2560 BC, the pyramid was used as a tomb for the pharaoh by the Egyptians.", "was used", "pyramid", ["as a tomb"], "the Egyptians", 1],
    ["1798", "Napoleon's army visited the pyramids", "visit", "In 1798, the pyramids were visited by Napoleon's army.", "were visited", "pyramids", [], "Napoleon's army", 1],
    ["1922", "Howard Carter discovered the tomb of Tutankhamun", "discover", "In 1922, the tomb of Tutankhamun was discovered by Howard Carter.", "was discovered", "tomb", [], "Howard Carter", 1],
    ["1922", "Archaeologists found thousands of treasures in the tomb", "find", "In 1922, thousands of treasures were found in the tomb by archaeologists.", "were found", "treasures", ["in the tomb"], "archaeologists", 1],
    ["1979", "UNESCO declared the pyramids a World Heritage Site", "declare", "In 1979, the pyramids were declared a World Heritage Site by UNESCO.", "were declared", "pyramids", ["world heritage site"], "UNESCO", 1]
  ]
},
/* ============================ PRUEBA 19 ============================ */
{
  n: 19,
  s1topic: "The Rubik's Cube",
  s1: [
    ["The Rubik's Cube was invented in 1974.", "P", "was invented"],
    ["Ernő Rubik was a Hungarian teacher.", "A", "adj"],
    ["He used the cube in his classes.", "A", "act"],
    ["More than 450 million cubes have been sold.", "P", "have been sold"],
    ["Speedcubers have solved the cube in less than four seconds.", "A", "perf"],
    ["There are 43 quintillion possible positions.", "A", "there"],
    ["The cube is solved by some people with their eyes closed.", "P", "is solved"],
    ["You will learn the solution with practice.", "A", "will"]
  ],
  s2: "Brownies are delicious chocolate cakes from the USA. According to the story, the first brownies [[bake|were baked|PP|in 1893]] in 1893 in the kitchen of a famous hotel in Chicago. A rich woman [[ask|asked|PA|la mujer hace la acción]] the chef for a dessert that ladies could eat at a fair. The chef [[create|created|PA|]] a small cake with chocolate and nuts. The dessert [[serve|was served|PP|el postre RECIBE la acción]] at the fair, and everybody [[love|loved|PA|]] it. In 1896, a recipe called \"brownies\" [[publish|was published|PP|In 1896]] in a cookbook. Soon, brownies [[become|became|PI|Soon]] a classic American dessert, and their popularity [[rise|rose|PI|during the 20th century]] during the 20th century. Since then, hundreds of variations [[invent|have been invented|PPP|Since then]], and today brownies [[sell|are sold|PRP|today]] in every coffee shop. Brownies [[eat|will be eaten|FP|for many more years]] with vanilla ice cream for many more years.",
  s3topic: "Animals",
  s3: [
    ["Zookeepers feed the animals every morning.", "feed", "The animals are fed every morning (by zookeepers).", "are fed", "animals", ["every morning"], "zookeepers", 0],
    ["Scientists found a new species of frog in Brazil.", "find", "A new species of frog was found in Brazil (by scientists).", "was found", "species", ["in brazil"], "scientists", 0],
    ["Hunters killed the last dodo in the 17th century.", "kill", "The last dodo was killed by hunters in the 17th century.", "was killed", "dodo", ["in the 17th century"], "hunters", 1],
    ["Pollution has damaged many forests.", "damage", "Many forests have been damaged by pollution.", "have been damaged", "forests", [], "pollution", 1],
    ["Volunteers will plant a thousand trees next spring.", "plant", "A thousand trees will be planted next spring (by volunteers).", "will be planted", "trees", ["next spring"], "volunteers", 0]
  ],
  s4topic: "the History of Medicine",
  s4: [
    ["1796", "Edward Jenner created the first vaccine", "create", "In 1796, the first vaccine was created by Edward Jenner.", "was created", "vaccine", [], "Edward Jenner", 1],
    ["1846", "A dentist used ether in an operation for the first time", "use", "In 1846, ether was used in an operation for the first time by a dentist.", "was used", "ether", ["in an operation", "for the first time"], "a dentist", 1],
    ["1895", "Wilhelm Röntgen discovered X-rays", "discover", "In 1895, X-rays were discovered by Wilhelm Röntgen.", "were discovered", "x rays", [], "Wilhelm Röntgen", 1],
    ["1928", "Alexander Fleming discovered penicillin", "discover", "In 1928, penicillin was discovered by Alexander Fleming.", "was discovered", "penicillin", [], "Alexander Fleming", 1],
    ["1955", "Jonas Salk produced the polio vaccine", "produce", "In 1955, the polio vaccine was produced by Jonas Salk.", "was produced", "polio vaccine", [], "Jonas Salk", 1],
    ["2020", "Scientists developed the first COVID vaccines", "develop", "In 2020, the first COVID vaccines were developed (by scientists).", "were developed", "covid vaccines", [], "scientists", 0]
  ]
},
/* ============================ PRUEBA 20 ============================ */
{
  n: 20,
  s1topic: "Tesla",
  s1: [
    ["Tesla was founded in 2003.", "P", "was founded"],
    ["Elon Musk was one of the first investors.", "A", "adj"],
    ["Tesla built its first car in 2008.", "A", "act"],
    ["Tesla cars are charged with electricity.", "P", "are charged"],
    ["Tesla has opened factories in China and Germany.", "A", "perf"],
    ["There are thousands of Tesla chargers in the USA.", "A", "there"],
    ["The Model 3 was presented in 2016.", "P", "was presented"],
    ["Engineers will improve the batteries.", "A", "will"]
  ],
  s2: "Churros are fried dough sticks that people eat with hot chocolate. Some historians believe that they [[invent|were invented|PP|by Spanish shepherds]] by Spanish shepherds centuries ago. The shepherds [[live|lived|PI|]] in the mountains, so they [[need|needed|PA|ellos hacen la acción]] a food that was easy to cook on a fire. Other historians say that the idea [[bring|was brought|PP|by Portuguese sailors]] from China by Portuguese sailors. In the 19th century, churros [[sell|were sold|PP|In the 19th century]] in the streets of Madrid, and they soon [[become|became|PI|]] a typical breakfast. When Spanish immigrants [[arrive|arrived|PI|]] in Latin America, churros arrived with them. In Argentina, churros [[fill|were filled|PP|los churros RECIBEN la acción]] with dulce de leche for the first time. Since then, churros [[sell|have been sold|PPP|Since then]] on every beach of Argentina, and nowadays they [[eat|are eaten|PRP|nowadays]] in many countries. Churros [[enjoy|will be enjoyed|FP|for many years]] on cold winter afternoons for many years.",
  s3topic: "Books",
  s3: [
    ["Students read many books every year.", "read", "Many books are read every year (by students).", "are read", "books", ["every year"], "students", 0],
    ["Tolkien wrote The Lord of the Rings.", "write", "The Lord of the Rings was written by Tolkien.", "was written", "lord of the rings", [], "Tolkien", 1],
    ["Saint-Exupéry wrote The Little Prince in 1943.", "write", "The Little Prince was written by Saint-Exupéry in 1943.", "was written", "little prince", ["in 1943"], "Saint-Exupéry", 1],
    ["Translators have translated The Little Prince into 500 languages.", "translate", "The Little Prince has been translated into 500 languages (by translators).", "has been translated", "little prince", ["into 500 languages"], "translators", 0],
    ["The library will buy new books next month.", "buy", "New books will be bought next month (by the library).", "will be bought", "books", ["next month"], "the library", 0]
  ],
  s4topic: "the History of Jeans",
  s4: [
    ["1853", "Levi Strauss opened a shop in San Francisco", "open", "In 1853, a shop was opened in San Francisco by Levi Strauss.", "was opened", "shop", ["in san francisco"], "Levi Strauss", 1],
    ["1873", "Levi Strauss and Jacob Davis invented jeans", "invent", "In 1873, jeans were invented by Levi Strauss and Jacob Davis.", "were invented", "jeans", [], "Levi Strauss and Jacob Davis", 1],
    ["1873", "Miners wore the first jeans", "wear", "In 1873, the first jeans were worn by miners.", "were worn", "jeans", [], "miners", 1],
    ["1930s", "Cowboys in films made jeans popular", "make", "In the 1930s, jeans were made popular by cowboys in films.", "were made", "jeans", ["popular"], "cowboys in films", 1],
    ["1950s", "Teenagers wore jeans as a symbol of rebellion", "wear", "In the 1950s, jeans were worn as a symbol of rebellion by teenagers.", "were worn", "jeans", ["as a symbol of rebellion"], "teenagers", 1],
    ["1970s", "Famous designers sold expensive jeans", "sell", "In the 1970s, expensive jeans were sold by famous designers.", "were sold", "jeans", [], "famous designers", 1]
  ]
}
];
