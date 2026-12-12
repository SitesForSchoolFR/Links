// English translations keyed by original question; Portuguese examples stay in Portuguese.
const QUIZ_EN = {
  "Quanto é 8 + 7?": {
    "question": "What is 8 + 7?",
    "explanation": "Adding 8 and 7 gives 15."
  },
  "Qual número vem imediatamente antes de 30?": {
    "question": "Which number comes immediately before 30?",
    "explanation": "The number immediately before 30 is 29."
  },
  "Uma caixa tem 12 lápis. Se tirarmos 4, quantos restam?": {
    "question": "A box has 12 pencils. If 4 are taken away, how many remain?",
    "explanation": "12 − 4 = 8."
  },
  "Quanto é 9 + 6?": {
    "question": "What is 9 + 6?",
    "explanation": "9 + 6 = 15."
  },
  "Quanto é 17 − 9?": {
    "question": "What is 17 − 9?",
    "explanation": "17 − 9 = 8."
  },
  "Qual é o maior número?": {
    "question": "Which number is greatest?",
    "explanation": "21 is greater than 20, 19, and 12."
  },
  "Quantos lados tem um quadrado?": {
    "question": "How many sides does a square have?",
    "explanation": "A square has four sides."
  },
  "Ana tem 5 balas e ganha mais 8. Quantas tem agora?": {
    "question": "Ana has 5 candies and gets 8 more. How many does she have now?",
    "explanation": "5 + 8 = 13."
  },
  "Quanto é 37 + 25?": {
    "question": "What is 37 + 25?",
    "explanation": "37 + 20 + 5 = 62."
  },
  "Quanto é 54 − 18?": {
    "question": "What is 54 − 18?",
    "explanation": "54 − 10 − 8 = 36."
  },
  "Há 4 grupos com 3 maçãs em cada. Quantas maçãs há?": {
    "question": "There are 4 groups of 3 apples each. How many apples are there?",
    "explanation": "4 groups of 3 make 4 × 3 = 12."
  },
  "Quanto é 46 + 27?": {
    "question": "What is 46 + 27?",
    "explanation": "46 + 27 = 73."
  },
  "Quanto é 80 − 35?": {
    "question": "What is 80 − 35?",
    "explanation": "80 − 35 = 45."
  },
  "Quanto é 5 × 4?": {
    "question": "What is 5 × 4?",
    "explanation": "Five groups of four add up to 20."
  },
  "Qual é a metade de 28?": {
    "question": "What is half of 28?",
    "explanation": "28 divided into two equal parts gives 14."
  },
  "Quantos centímetros há em 1 metro?": {
    "question": "How many centimeters are in 1 meter?",
    "explanation": "One meter equals 100 centimeters."
  },
  "Quanto é 7 × 8?": {
    "question": "What is 7 × 8?",
    "explanation": "7 × 8 = 56."
  },
  "Quanto é 72 ÷ 9?": {
    "question": "What is 72 ÷ 9?",
    "explanation": "Since 9 × 8 = 72, 72 ÷ 9 = 8."
  },
  "Um retângulo mede 6 cm por 3 cm. Qual é seu perímetro?": {
    "question": "A rectangle measures 6 cm by 3 cm. What is its perimeter?",
    "explanation": "The perimeter is the sum of the sides: 6 + 3 + 6 + 3 = 18 cm."
  },
  "Quanto é 9 × 6?": {
    "question": "What is 9 × 6?",
    "explanation": "9 × 6 = 54."
  },
  "Quanto é 63 ÷ 7?": {
    "question": "What is 63 ÷ 7?",
    "explanation": "7 × 9 = 63."
  },
  "Qual fração representa uma de quatro partes iguais?": {
    "question": "Which fraction represents one of four equal parts?",
    "explanation": "One part out of four is 1/4."
  },
  "Quanto é 350 + 280?": {
    "question": "What is 350 + 280?",
    "explanation": "350 + 280 = 630."
  },
  "Uma semana e três dias somam quantos dias?": {
    "question": "How many days are in one week and three days?",
    "explanation": "One week has 7 days: 7 + 3 = 10."
  },
  "Qual é a metade de 3/4?": {
    "question": "What is half of 3/4?",
    "explanation": "Half of 3/4 is 3/4 ÷ 2 = 3/8."
  },
  "Quanto é 125 × 4?": {
    "question": "What is 125 × 4?",
    "explanation": "125 × 4 = 500."
  },
  "Quantos minutos há em 2 horas e meia?": {
    "question": "How many minutes are in two and a half hours?",
    "explanation": "Two hours are 120 minutes; adding half an hour gives 150."
  },
  "Qual é o resultado de 1.248 + 576?": {
    "question": "What is 1,248 + 576?",
    "explanation": "1,248 + 576 = 1,824.",
    "answers": [
      "1,724",
      "1,824",
      "1,834",
      "1,924"
    ]
  },
  "Quanto é 144 ÷ 12?": {
    "question": "What is 144 ÷ 12?",
    "explanation": "12 × 12 = 144."
  },
  "Qual fração equivale a 1/2?": {
    "question": "Which fraction is equivalent to 1/2?",
    "explanation": "2/4 simplified by dividing by 2 is 1/2."
  },
  "Qual é a área de um quadrado de lado 5 cm?": {
    "question": "What is the area of a square with a side of 5 cm?",
    "explanation": "Area = 5 × 5 = 25 cm²."
  },
  "Um quarto de 80 é:": {
    "question": "One quarter of 80 is:",
    "explanation": "80 ÷ 4 = 20."
  },
  "Quanto é 3/4 + 1/8?": {
    "question": "What is 3/4 + 1/8?",
    "explanation": "3/4 equals 6/8, so 6/8 + 1/8 = 7/8."
  },
  "Um produto custa R$ 80 e tem 25% de desconto. Qual é o preço final?": {
    "question": "A product costs R$ 80 and has a 25% discount. What is the final price?",
    "explanation": "25% of 80 is 20, so 80 − 20 = 60."
  },
  "Qual é a área de um retângulo de 9 cm por 5 cm?": {
    "question": "What is the area of a 9 cm by 5 cm rectangle?",
    "explanation": "Area = base × height = 9 × 5 = 45 cm²."
  },
  "Quanto é 1,5 + 2,75?": {
    "question": "What is 1.5 + 2.75?",
    "explanation": "1.50 + 2.75 = 4.25.",
    "answers": [
      "3.25",
      "4.15",
      "4.25",
      "4.75"
    ]
  },
  "Qual é 10% de 240?": {
    "question": "What is 10% of 240?",
    "explanation": "10% is one tenth: 240 ÷ 10 = 24."
  },
  "Quanto é 2/3 − 1/3?": {
    "question": "What is 2/3 − 1/3?",
    "explanation": "The denominators are equal, so 2/3 − 1/3 = 1/3."
  },
  "Qual é o volume de um cubo de aresta 3 cm?": {
    "question": "What is the volume of a cube with edges of 3 cm?",
    "explanation": "Volume = 3 × 3 × 3 = 27 cm³."
  },
  "Uma receita usa 250 ml de leite. Para 3 receitas, quanto é necessário?": {
    "question": "A recipe uses 250 ml of milk. How much is needed for 3 recipes?",
    "explanation": "250 × 3 = 750 ml."
  },
  "Quanto é 2,5 × 0,4?": {
    "question": "What is 2.5 × 0.4?",
    "explanation": "25 × 4 = 100; with two decimal places in total, the result is 1.00.",
    "answers": [
      "0.1",
      "1",
      "10",
      "1.4"
    ]
  },
  "Qual é o mínimo múltiplo comum de 6 e 8?": {
    "question": "What is the least common multiple of 6 and 8?",
    "explanation": "24 is the smallest positive number divisible by both 6 and 8."
  },
  "Qual número é primo?": {
    "question": "Which number is prime?",
    "explanation": "29 has only two positive divisors: 1 and 29."
  },
  "Qual é o máximo divisor comum de 12 e 18?": {
    "question": "What is the greatest common divisor of 12 and 18?",
    "explanation": "Common divisors include 1, 2, 3, and 6; the greatest is 6."
  },
  "Quanto é 5/6 + 1/6?": {
    "question": "What is 5/6 + 1/6?",
    "explanation": "5/6 + 1/6 = 6/6 = 1."
  },
  "Quanto é 3² + 4²?": {
    "question": "What is 3² + 4²?",
    "explanation": "3² + 4² = 9 + 16 = 25."
  },
  "Um ângulo de 120° é:": {
    "question": "An angle of 120° is:",
    "explanation": "An obtuse angle measures more than 90° and less than 180°.",
    "answers": [
      "acute",
      "right",
      "obtuse",
      "straight"
    ]
  },
  "Quanto é 7,2 ÷ 3?": {
    "question": "What is 7.2 ÷ 3?",
    "explanation": "7.2 divided by 3 is 2.4.",
    "answers": [
      "2.4",
      "2.6",
      "3.4",
      "24"
    ]
  },
  "Quanto é −7 + 12 − 3?": {
    "question": "What is −7 + 12 − 3?",
    "explanation": "−7 + 12 = 5; 5 − 3 = 2."
  },
  "Se 3x + 5 = 20, qual é o valor de x?": {
    "question": "If 3x + 5 = 20, what is x?",
    "explanation": "3x = 15, so x = 5."
  },
  "Um triângulo tem ângulos de 45° e 65°. Quanto mede o terceiro?": {
    "question": "A triangle has angles of 45° and 65°. What is the third angle?",
    "explanation": "The interior angles add up to 180°: 180 − 45 − 65 = 70°."
  },
  "Quanto é (−4) × (−6)?": {
    "question": "What is (−4) × (−6)?",
    "explanation": "The product of two negative numbers is positive: 24."
  },
  "Se x/4 = 7, qual é x?": {
    "question": "If x/4 = 7, what is x?",
    "explanation": "Multiplying both sides by 4 gives x = 28."
  },
  "Qual é 15% de 200?": {
    "question": "What is 15% of 200?",
    "explanation": "10% of 200 is 20 and 5% is 10; together they make 30."
  },
  "Qual é o oposto de −11?": {
    "question": "What is the opposite of −11?",
    "explanation": "The opposite of −11 is 11."
  },
  "Uma razão de 2 para 5 pode ser escrita como:": {
    "question": "A ratio of 2 to 5 can be written as:",
    "explanation": "The ratio of 2 to 5 is 2/5."
  },
  "Quanto é 2³ × 2⁴?": {
    "question": "What is 2³ × 2⁴?",
    "explanation": "When multiplying powers with the same base, add their exponents: 2⁷."
  },
  "Resolva: 2(x − 3) = 10.": {
    "question": "Solve: 2(x − 3) = 10.",
    "explanation": "Dividing by 2 gives x − 3 = 5, so x = 8."
  },
  "Qual é a soma dos ângulos internos de um pentágono?": {
    "question": "What is the sum of the interior angles of a pentagon?",
    "explanation": "For a polygon with 5 sides: (5 − 2) × 180° = 540°."
  },
  "Quanto é √144?": {
    "question": "What is √144?",
    "explanation": "The principal square root of 144 is 12."
  },
  "Se x + y = 10 e x = 4, quanto vale y?": {
    "question": "If x + y = 10 and x = 4, what is y?",
    "explanation": "Substituting x gives 4 + y = 10, so y = 6."
  },
  "Simplifique 3a + 5a − 2a.": {
    "question": "Simplify 3a + 5a − 2a.",
    "explanation": "Add the coefficients: 3 + 5 − 2 = 6."
  },
  "Quanto vale 10⁻²?": {
    "question": "What is 10⁻²?",
    "explanation": "10⁻² = 1/100 = 0.01.",
    "answers": [
      "0.01",
      "0.1",
      "10",
      "100"
    ]
  },
  "Qual é a média de 6, 8 e 10?": {
    "question": "What is the mean of 6, 8, and 10?",
    "explanation": "(6 + 8 + 10) ÷ 3 = 8."
  },
  "Qual é a solução positiva de x² = 81?": {
    "question": "What is the positive solution of x² = 81?",
    "explanation": "9² = 81; the question asks for the positive solution."
  },
  "Um triângulo retângulo tem catetos 6 e 8. Qual é a hipotenusa?": {
    "question": "A right triangle has legs of 6 and 8. What is its hypotenuse?",
    "explanation": "By the Pythagorean theorem: √(6² + 8²) = √100 = 10."
  },
  "Para f(x) = 2x − 3, quanto vale f(5)?": {
    "question": "For f(x) = 2x − 3, what is f(5)?",
    "explanation": "Substitute 5 for x: 2 × 5 − 3 = 7."
  },
  "Qual é uma raiz de x² − 16 = 0?": {
    "question": "What is one root of x² − 16 = 0?",
    "explanation": "x² = 16; the roots are 4 and −4."
  },
  "Se f(x) = 3x + 1, quanto é f(4)?": {
    "question": "If f(x) = 3x + 1, what is f(4)?",
    "explanation": "f(4) = 3 × 4 + 1 = 13."
  },
  "Qual é a área de um círculo de raio 2?": {
    "question": "What is the area of a circle with radius 2?",
    "explanation": "Area = πr² = π × 2² = 4π."
  },
  "Qual é a forma decimal de 3/5?": {
    "question": "What is the decimal form of 3/5?",
    "explanation": "3 ÷ 5 = 0.6.",
    "answers": [
      "0.3",
      "0.5",
      "0.6",
      "0.8"
    ]
  },
  "Em uma moeda justa, qual é a chance de cara?": {
    "question": "For a fair coin, what is the probability of heads?",
    "explanation": "Heads and tails are equally likely: 1/2."
  },
  "Quais são as raízes de x² − 5x + 6 = 0?": {
    "question": "What are the roots of x² − 5x + 6 = 0?",
    "explanation": "Factoring gives (x − 2)(x − 3) = 0.",
    "answers": [
      "1 and 6",
      "2 and 3",
      "−2 and −3",
      "0 and 5"
    ]
  },
  "Se f(x) = 3x + 2, para qual x temos f(x) = 14?": {
    "question": "If f(x) = 3x + 2, for which x is f(x) = 14?",
    "explanation": "3x + 2 = 14, so 3x = 12 and x = 4."
  },
  "Qual é a razão da PA 4, 9, 14, 19, ...?": {
    "question": "What is the common difference of the arithmetic sequence 4, 9, 14, 19, ...?",
    "explanation": "Each term increases by 5 from the previous term."
  },
  "Qual é o vértice de f(x) = (x − 2)² + 3?": {
    "question": "What is the vertex of f(x) = (x − 2)² + 3?",
    "explanation": "In vertex form, the vertex is (2, 3)."
  },
  "Qual é a razão da PG 2, 6, 18, ...?": {
    "question": "What is the common ratio of the geometric sequence 2, 6, 18, ...?",
    "explanation": "Each term is multiplied by 3."
  },
  "Se 2x − 4 > 6, então:": {
    "question": "If 2x − 4 > 6, then:",
    "explanation": "2x > 10; dividing by 2 gives x > 5."
  },
  "Qual é o domínio real de f(x) = 1/x?": {
    "question": "What is the real domain of f(x) = 1/x?",
    "explanation": "Division by zero is undefined.",
    "answers": [
      "All real numbers",
      "All real numbers except zero",
      "Positive numbers only",
      "Integers only"
    ]
  },
  "Quanto é 2⁵?": {
    "question": "What is 2⁵?",
    "explanation": "2 × 2 × 2 × 2 × 2 = 32."
  },
  "Qual é o valor de log₁₀(1000)?": {
    "question": "What is log₁₀(1000)?",
    "explanation": "10³ = 1000, so log₁₀(1000) = 3."
  },
  "De quantas maneiras podemos ordenar 3 livros diferentes?": {
    "question": "In how many ways can 3 different books be arranged?",
    "explanation": "There are 3! = 3 × 2 × 1 = 6 arrangements."
  },
  "Em um triângulo retângulo, seno de um ângulo é:": {
    "question": "In a right triangle, the sine of an angle is:",
    "explanation": "Sine is the ratio of the opposite leg to the hypotenuse.",
    "answers": [
      "Opposite leg / hypotenuse",
      "Adjacent leg / hypotenuse",
      "Hypotenuse / opposite leg",
      "Opposite leg / adjacent leg"
    ]
  },
  "Quanto é log₂(8)?": {
    "question": "What is log₂(8)?",
    "explanation": "2³ = 8, so log₂(8) = 3."
  },
  "Quantos resultados possíveis há ao lançar duas moedas?": {
    "question": "How many possible outcomes are there when tossing two coins?",
    "explanation": "There are four possible pairs: HH, HT, TH, and TT."
  },
  "Qual é o cosseno de 60°?": {
    "question": "What is the cosine of 60°?",
    "explanation": "The cosine of 60° is 1/2."
  },
  "Quanto é 5! ?": {
    "question": "What is 5!?",
    "explanation": "5! = 5 × 4 × 3 × 2 × 1 = 120."
  },
  "Um cilindro tem raio 2 e altura 3. Qual é seu volume?": {
    "question": "A cylinder has radius 2 and height 3. What is its volume?",
    "explanation": "Volume = πr²h = π × 4 × 3 = 12π."
  },
  "Qual é a probabilidade de tirar um número par em um dado justo?": {
    "question": "What is the probability of rolling an even number on a fair die?",
    "explanation": "There are 3 even outcomes (2, 4, 6) out of 6 possible: 3/6 = 1/2."
  },
  "Qual é a média dos números 3, 5, 7 e 9?": {
    "question": "What is the mean of 3, 5, 7, and 9?",
    "explanation": "The sum is 24; dividing by the 4 values gives 6."
  },
  "Qual é a soma dos 10 primeiros termos da PA 1, 2, 3, ...?": {
    "question": "What is the sum of the first 10 terms of the arithmetic sequence 1, 2, 3, ...?",
    "explanation": "S₁₀ = (1 + 10) × 10 / 2 = 55."
  },
  "Qual é a mediana de 2, 4, 7, 9, 11?": {
    "question": "What is the median of 2, 4, 7, 9, 11?",
    "explanation": "The middle value of the five ordered numbers is 7."
  },
  "Qual é o juro simples de R$ 100 a 5% ao mês durante 2 meses?": {
    "question": "What is the simple interest on R$ 100 at 5% per month for 2 months?",
    "explanation": "Interest = 100 × 0.05 × 2 = R$ 10."
  },
  "Qual é a probabilidade de um dado justo mostrar número maior que 4?": {
    "question": "What is the probability of rolling a number greater than 4 on a fair die?",
    "explanation": "There are two favorable outcomes, 5 and 6: 2/6 = 1/3."
  },
  "Qual é a soma das raízes de x² − 7x + 10 = 0?": {
    "question": "What is the sum of the roots of x² − 7x + 10 = 0?",
    "explanation": "By Viète’s formula, the sum is −(−7)/1 = 7."
  },
  "Qual é a distância entre os pontos (0, 0) e (3, 4)?": {
    "question": "What is the distance between (0, 0) and (3, 4)?",
    "explanation": "Using Euclidean distance: √(3² + 4²) = 5."
  },
  "Qual palavra rima com gato?": {
    "question": "Which Portuguese word rhymes with ‘gato’?",
    "explanation": "‘Gato’ and ‘pato’ end with the same sound: ‘ato’."
  },
  "Qual frase termina com uma pergunta?": {
    "question": "Which Portuguese sentence is a question?",
    "explanation": "The question mark indicates a question."
  },
  "Qual palavra é o nome de um animal?": {
    "question": "Which Portuguese word names an animal?",
    "explanation": "‘Gato’ names an animal."
  },
  "Qual palavra começa com a mesma letra que bola?": {
    "question": "Which Portuguese word begins with the same letter as ‘bola’?",
    "explanation": "‘Bola’ and ‘bala’ both begin with B."
  },
  "Qual é o plural de flor?": {
    "question": "What is the plural of the Portuguese word ‘flor’?",
    "explanation": "The plural of ‘flor’ is ‘flores’."
  },
  "Qual palavra nomeia uma pessoa?": {
    "question": "Which Portuguese word names a person?",
    "explanation": "‘Menina’ is a noun that names a person."
  },
  "Qual sinal usamos ao final de uma pergunta?": {
    "question": "Which punctuation mark is used at the end of a question?",
    "explanation": "A question mark marks a question.",
    "answers": [
      "Comma",
      "Question mark",
      "Hyphen",
      "Colon"
    ]
  },
  "Qual palavra é o contrário de grande?": {
    "question": "Which Portuguese word is the opposite of ‘grande’?",
    "explanation": "‘Pequeno’ is an antonym of ‘grande’."
  },
  "Quantas sílabas tem a palavra casa?": {
    "question": "How many syllables are in the Portuguese word ‘casa’?",
    "explanation": "‘Ca-sa’ has two syllables.",
    "answers": [
      "One",
      "Two",
      "Three",
      "Four"
    ]
  },
  "Qual palavra é um adjetivo em “a casa azul”?": {
    "question": "Which word is an adjective in the Portuguese phrase ‘a casa azul’?",
    "explanation": "‘Azul’ describes the house."
  },
  "Qual é o plural de cidadão?": {
    "question": "What is the plural of the Portuguese word ‘cidadão’?",
    "explanation": "The plural of ‘cidadão’ is ‘cidadãos’."
  },
  "Em “ela correu”, o verbo indica:": {
    "question": "In ‘ela correu’ (she ran), the verb indicates:",
    "explanation": "‘Correu’ indicates the action of running.",
    "answers": [
      "an action",
      "a color",
      "a place",
      "an object"
    ]
  },
  "Em “os alunos estudam”, qual é o sujeito?": {
    "question": "In ‘os alunos estudam’ (the students study), what is the subject?",
    "explanation": "‘Os alunos’ (the students) are the ones studying."
  },
  "Qual palavra é um advérbio em “ela chegou cedo”?": {
    "question": "Which word is an adverb in ‘ela chegou cedo’ (she arrived early)?",
    "explanation": "‘Cedo’ indicates a circumstance of time."
  },
  "Qual frase está no passado?": {
    "question": "Which Portuguese sentence is in the past tense?",
    "explanation": "‘Cantei’ indicates an action in the past."
  },
  "Qual é o sinônimo de feliz?": {
    "question": "Which Portuguese word is a synonym of ‘feliz’?",
    "explanation": "‘Alegre’ has a meaning similar to ‘feliz’."
  },
  "Qual palavra é um pronome pessoal?": {
    "question": "Which Portuguese word is a personal pronoun?",
    "explanation": "‘Ela’ is a personal pronoun."
  },
  "Na expressão “mar de gente”, ocorre:": {
    "question": "The Portuguese expression ‘mar de gente’ (sea of people) uses:",
    "explanation": "‘Mar de gente’ is a figurative expression for a crowd.",
    "answers": [
      "Literal meaning",
      "Figurative meaning",
      "Punctuation",
      "Rhyme"
    ]
  },
  "Em “estudei, mas estava cansado”, a palavra “mas” indica:": {
    "question": "In ‘estudei, mas estava cansado’ (I studied, but I was tired), ‘mas’ indicates:",
    "explanation": "The conjunction ‘mas’ expresses contrast.",
    "answers": [
      "addition",
      "contrast",
      "explanation",
      "time"
    ]
  },
  "Qual frase usa linguagem figurada?": {
    "question": "Which Portuguese sentence uses figurative language?",
    "explanation": "‘Coração de pedra’ (heart of stone) is a metaphor for insensitivity."
  },
  "Em “estudaremos”, o verbo está no:": {
    "question": "The Portuguese verb ‘estudaremos’ is in the:",
    "explanation": "‘Estudaremos’ is in the future tense.",
    "answers": [
      "past",
      "present",
      "future",
      "infinitive"
    ]
  },
  "Qual é a função da conjunção “portanto”?": {
    "question": "What is the function of the Portuguese conjunction ‘portanto’?",
    "explanation": "‘Portanto’ introduces a conclusion.",
    "answers": [
      "Conclusion",
      "Contrast",
      "Alternation",
      "Time"
    ]
  },
  "Em “estudou bastante, logo passou”, “logo” indica:": {
    "question": "In ‘estudou bastante, logo passou’ (studied hard, therefore passed), ‘logo’ indicates:",
    "explanation": "In this context, ‘logo’ is equivalent to ‘therefore’.",
    "answers": [
      "Place",
      "Conclusion",
      "Doubt",
      "Condition"
    ]
  },
  "Em “se eu estudasse, aprenderia”, a primeira oração expressa:": {
    "question": "In ‘se eu estudasse, aprenderia’ (if I studied, I would learn), the first clause expresses:",
    "explanation": "The conjunction ‘se’ introduces a condition.",
    "answers": [
      "Cause",
      "Condition",
      "Conclusion",
      "Comparison"
    ]
  },
  "Qual figura de linguagem aparece em “o vento cantava”?": {
    "question": "Which figure of speech appears in ‘o vento cantava’ (the wind sang)?",
    "explanation": "Singing is a human action attributed to the wind.",
    "answers": [
      "Personification",
      "Antithesis",
      "Pleonasm",
      "Euphemism"
    ]
  },
  "Qual gênero textual costuma defender uma opinião com argumentos?": {
    "question": "Which type of text typically defends an opinion with arguments?",
    "explanation": "An argumentative essay presents a thesis and supporting arguments.",
    "answers": [
      "Argumentative essay",
      "Recipe",
      "Shopping list",
      "Travel ticket"
    ]
  },
  "Em “as ideias foram discutidas”, a voz verbal é:": {
    "question": "In ‘as ideias foram discutidas’ (the ideas were discussed), the grammatical voice is:",
    "explanation": "The subject receives the action: this is passive voice.",
    "answers": [
      "Active",
      "Passive",
      "Reflexive",
      "Imperative"
    ]
  },
  "Qual parte da planta geralmente absorve água do solo?": {
    "question": "Which part of a plant usually absorbs water from the soil?",
    "explanation": "Roots absorb water and mineral salts.",
    "answers": [
      "Root",
      "Flower",
      "Fruit",
      "Leaf"
    ]
  },
  "Qual destes é um ser vivo?": {
    "question": "Which of these is a living thing?",
    "explanation": "A tree is born, grows, and is a living thing.",
    "answers": [
      "Rock",
      "Tree",
      "Cup",
      "Table"
    ]
  },
  "O Sol é:": {
    "question": "The Sun is:",
    "explanation": "The Sun is the star of our planetary system.",
    "answers": [
      "a star",
      "a planet",
      "a satellite",
      "an ocean"
    ]
  },
  "Qual destes animais é um mamífero?": {
    "question": "Which of these animals is a mammal?",
    "explanation": "Dolphins are mammals and nurse their young.",
    "answers": [
      "Dolphin",
      "Frog",
      "Butterfly",
      "Sardine"
    ]
  },
  "Qual sentido usamos principalmente para ouvir?": {
    "question": "Which sense do we primarily use to hear?",
    "explanation": "Hearing lets us perceive sounds.",
    "answers": [
      "Hearing",
      "Smell",
      "Sight",
      "Taste"
    ]
  },
  "A água sólida é chamada de:": {
    "question": "Solid water is called:",
    "explanation": "When water freezes, it forms ice.",
    "answers": [
      "Vapor",
      "Ice",
      "Rain",
      "Cloud"
    ]
  },
  "O que precisamos para manter o corpo hidratado?": {
    "question": "What do we need to keep the body hydrated?",
    "explanation": "Drinking water helps keep the body hydrated.",
    "answers": [
      "Water",
      "Sand",
      "Paper",
      "Paint"
    ]
  },
  "Qual destes materiais pode ser reciclado?": {
    "question": "Which of these materials can be recycled?",
    "explanation": "Glass can be recycled when disposed of properly.",
    "answers": [
      "Glass bottle",
      "Food scraps",
      "Banana peel",
      "Dry leaf"
    ]
  },
  "Qual astro ilumina a Terra durante o dia?": {
    "question": "Which celestial body lights Earth during the day?",
    "explanation": "The Sun provides light for Earth.",
    "answers": [
      "Sun",
      "Moon",
      "Mars",
      "Saturn"
    ]
  },
  "Que mudança transforma água líquida em vapor?": {
    "question": "Which change turns liquid water into vapor?",
    "explanation": "Evaporation changes a liquid into a gas.",
    "answers": [
      "Melting",
      "Evaporation",
      "Freezing",
      "Condensation"
    ]
  },
  "Qual órgão bombeia sangue pelo corpo?": {
    "question": "Which organ pumps blood around the body?",
    "explanation": "The heart pumps blood through the circulatory system.",
    "answers": [
      "Lung",
      "Liver",
      "Heart",
      "Stomach"
    ]
  },
  "Qual fonte de energia é renovável?": {
    "question": "Which energy source is renewable?",
    "explanation": "Wind is a renewable energy source.",
    "answers": [
      "Coal",
      "Oil",
      "Wind",
      "Natural gas"
    ]
  },
  "Qual gás é essencial para a respiração humana?": {
    "question": "Which gas is essential for human respiration?",
    "explanation": "Oxygen plays a role in cellular respiration.",
    "answers": [
      "Oxygen",
      "Helium",
      "Hydrogen",
      "Neon"
    ]
  },
  "A Terra leva aproximadamente quanto tempo para dar uma volta ao redor do Sol?": {
    "question": "About how long does Earth take to orbit the Sun?",
    "explanation": "Earth's orbit takes approximately one year.",
    "answers": [
      "One day",
      "One month",
      "One year",
      "Ten years"
    ]
  },
  "Qual é o papel dos decompositores?": {
    "question": "What is the role of decomposers?",
    "explanation": "Decomposers break down organic matter and recycle nutrients.",
    "answers": [
      "Produce light",
      "Recycle organic matter",
      "Create rocks",
      "Stop the wind"
    ]
  },
  "Qual estrutura protege o cérebro?": {
    "question": "Which structure protects the brain?",
    "explanation": "The skull protects the brain.",
    "answers": [
      "Skull",
      "Femur",
      "Rib",
      "Pelvis"
    ]
  },
  "O que acontece na condensação?": {
    "question": "What happens during condensation?",
    "explanation": "During condensation, a substance changes from gas to liquid.",
    "answers": [
      "Gas becomes liquid",
      "Liquid becomes gas",
      "Solid becomes gas",
      "Liquid becomes solid"
    ]
  },
  "Qual é a principal fonte de energia para a maioria dos ecossistemas?": {
    "question": "What is the main energy source for most ecosystems?",
    "explanation": "Solar energy supports most food chains.",
    "answers": [
      "Sun",
      "Moon",
      "Soil",
      "Tides"
    ]
  },
  "Qual é a unidade básica dos seres vivos?": {
    "question": "What is the basic unit of living things?",
    "explanation": "The cell is the structural and functional unit of living things.",
    "answers": [
      "Atom",
      "Cell",
      "Organ",
      "Molecule"
    ]
  },
  "Na fotossíntese, plantas utilizam principalmente luz, água e:": {
    "question": "During photosynthesis, plants mainly use light, water, and:",
    "explanation": "Photosynthesis uses carbon dioxide and water, with energy from light.",
    "answers": [
      "oxygen",
      "carbon dioxide",
      "pure nitrogen",
      "table salt"
    ]
  },
  "Qual é o pH de uma solução neutra a 25 °C?": {
    "question": "What is the pH of a neutral solution at 25 °C?",
    "explanation": "At 25 °C, a neutral solution has a pH of 7."
  },
  "Qual organela produz grande parte do ATP na respiração celular?": {
    "question": "Which organelle produces much of the ATP in cellular respiration?",
    "explanation": "Mitochondria participate in aerobic cellular respiration.",
    "answers": [
      "Mitochondrion",
      "Ribosome",
      "Lysosome",
      "Vacuole"
    ]
  },
  "O DNA armazena principalmente:": {
    "question": "DNA primarily stores:",
    "explanation": "DNA contains genetic information.",
    "answers": [
      "Genetic information",
      "Light energy",
      "Water",
      "Oxygen"
    ]
  },
  "Na tabela periódica, elementos são ordenados por:": {
    "question": "In the periodic table, elements are ordered by:",
    "explanation": "The atomic number is the number of protons.",
    "answers": [
      "Atomic number",
      "Color",
      "Object mass",
      "Melting point"
    ]
  },
  "Uma solução com pH 3, a 25 °C, é:": {
    "question": "At 25 °C, a solution with a pH of 3 is:",
    "explanation": "At 25 °C, a pH below 7 indicates an acidic solution.",
    "answers": [
      "Acidic",
      "Neutral",
      "Basic",
      "Always saline"
    ]
  },
  "Qual lei associa força resultante, massa e aceleração?": {
    "question": "Which law relates net force, mass, and acceleration?",
    "explanation": "Newton's second law is expressed as F = m × a.",
    "answers": [
      "Newton's second law",
      "Ohm's law",
      "Mendel's law",
      "Boyle's law"
    ]
  },
  "Em uma cadeia alimentar, produtores são geralmente:": {
    "question": "In a food chain, producers are generally:",
    "explanation": "Producers such as plants make organic matter, usually through photosynthesis.",
    "answers": [
      "Organisms that produce organic matter",
      "Apex predators",
      "Carnivorous animals",
      "Only fungi"
    ]
  }
};
