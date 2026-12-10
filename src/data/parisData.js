export const STATS = [
  {
    id: 1,
    number: '20',
    label: 'Historycznych dzielnic ułożonych jak spirala ślimaka',
  },
  {
    id: 2,
    number: '130+',
    label: 'Muzeów i galerii sztuki dostępnych dla zwiedzających',
  },
  {
    id: 3,
    number: '37',
    label: 'Mostów łączących brzegi Sekwany w granicach miasta',
  },
  {
    id: 4,
    number: '302',
    label: 'Stacje paryskiego metra ułatwiające szybkie poruszanie się',
  },
]

export const ATTRACTIONS = [
  {
    id: 1,
    title: 'Wieża Eiffla (Tour Eiffel)',
    tag: 'Symbol miasta',
    category: 'Architektura',
    image:
      'https://cdn-imgix.headout.com/media/images/32925826cac2130f2b9174ff2aa09635-Experience-Images.jpg?auto=compress%2Cformat&ar=16%3A10&crop=faces%2Ccenter&fit=crop&w=3840&q=50',
    alt: 'Wieża Eiffla w Paryżu widoczna w słoneczny dzień na tle błękitnego nieba',
    description:
      'Zbudowana w 1889 roku na Wystawę Światową żelazna konstrukcja o wysokości 330 metrów. Z jej trzech tarasów widokowych rozciąga się niezapomniana panorama całego Paryża, a co wieczór o pełnej godzinie wieża rozbłyska tysiącami świateł.',
  },
  {
    id: 2,
    title: 'Muzeum w Luwrze (Musée du Louvre)',
    tag: 'Sztuka i historia',
    category: 'Sztuka i kultura',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/500px-Louvre_Museum_Wikimedia_Commons.jpg?utm_source=pl.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
    alt: 'Szklana piramida na dziedzińcu Muzeum w Luwrze oświetlona o zmierzchu',
    description:
      'Dawny pałac królewski i jedno z największych muzeów sztuki na świecie. Charakterystyczne wejście przez szklaną piramidę prowadzi do sal, w których zobaczysz m.in. obraz „Mona Lisa” Leonarda da Vinci oraz rzeźbę Wenus z Milo.',
  },
  {
    id: 3,
    title: 'Wzgórze Montmartre i Sacré-Cœur',
    tag: 'Dzielnica artystów',
    category: 'Sztuka i kultura',
    image:
      'https://wycieczkownia.pl/wp-content/uploads/2020/03/SACR%C3%89-COEUR1.jpg',
    alt: 'Biała Bazylika Sacré-Cœur na szczycie zielonego wzgórza Montmartre',
    description:
      'Najwyżej położona dzielnica Paryża z białą bazyliką Sacré-Cœur na szczycie. Dawniej tworzyły tu legendy malarstwa, takie jak Pablo Picasso czy Vincent van Gogh, a dziś na placu du Tertre można zamówić własny portret u ulicznych malarzy.',
  },
  {
    id: 4,
    title: 'Katedra Notre-Dame',
    tag: 'Architektura gotycka',
    category: 'Architektura',
    image:
      'https://media.istockphoto.com/id/1674959033/pl/zdj%C4%99cie/katedra-notre-dame-de-paris-w-pary%C5%BCu-francja.jpg?s=612x612&w=0&k=20&c=5_LgHDE7P_FT-1Y4rP1LirfJG2b0Oz2g3XGSlffsbS4=',
    alt: 'Gotycka fasada katedry Notre-Dame w Paryżu z dwiema charakterystycznymi wieżami',
    description:
      'Arcydzieło francuskiego gotyku położone na wyspie Île de la Cité na Sekwanie. Jej budowa rozpoczęła się w XII wieku. Katedra słynie z imponujących rozet witrażowych, kamiennych gargulców oraz powieści Victora Hugo.',
  },
]

export const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Skąd wzięła się nazwa "Miasto Świateł" (La Ville Lumière)?',
    answer:
      'Przydomek ten ma podwójne znaczenie. Po pierwsze, w XVIII wieku Paryż był intelektualnym centrum europejskiego Oświecenia. Po drugie, w 1828 roku jako jedno z pierwszych miast w Europie wprowadził gazowe oświetlenie uliczne na Wielkich Bulwarach.',
  },
  {
    id: 2,
    question: 'Czy Wieża Eiffla naprawdę zmienia swoją wysokość?',
    answer:
      'Tak! Ponieważ wieża jest wykonana z metalu, pod wpływem wysokich temperatur latem metal rozszerza się (zjawisko rozszerzalności cieplnej), przez co konstrukcja może być latem nawet o 15 centymetrów wyższa niż podczas mroźnej zimy.',
  },
  {
    id: 3,
    question: 'Jak najtaniej i najwygodniej poruszać się po Paryżu?',
    answer:
      'Najlepszym środkiem transportu jest paryskie metro oraz piesze spacery wzdłuż Sekwany. Warto zaopatrzyć się w kartę komunikacji miejskiej Navigo Easy lub kupować bilety w aplikacji mobilnej Île-de-France Mobilités. Osoby poniżej 26. roku życia z krajów UE wchodzą za darmo do większości państwowych muzeów (w tym do Luwru)!',
  },
]

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: '1. Nad jaką rzeką leży Paryż?',
    correctAnswer: 'b',
    options: [
      { value: 'a', label: 'Nad Loarą' },
      { value: 'b', label: 'Nad Sekwaną' },
      { value: 'c', label: 'Nad Rodanem' },
    ],
  },
  {
    id: 'q2',
    question: '2. W którym roku ukończono budowę Wieży Eiffla?',
    correctAnswer: 'a',
    options: [
      { value: 'a', label: 'W 1889 roku' },
      { value: 'b', label: 'W 1925 roku' },
      { value: 'c', label: 'W 1789 roku' },
    ],
  },
  {
    id: 'q3',
    question: '3. Na ile historycznych dzielnic (arrondissements) podzielony jest Paryż?',
    correctAnswer: 'b',
    options: [
      { value: 'a', label: '12 dzielnic' },
      { value: 'b', label: '20 dzielnic' },
      { value: 'c', label: '35 dzielnic' },
    ],
  },
]