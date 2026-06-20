import sceneAge from '../../assets/quiz/scene-age.png';
import sceneSkinType from '../../assets/quiz/scene-skin-type.png';
import sceneSpf from '../../assets/quiz/scene-spf.png.png';
import sceneIssues from '../../assets/quiz/scene-issues.png';
import sceneBudget from '../../assets/quiz/scene-budget.png';
import sceneCleanser from '../../assets/quiz/scene-cleanser.png';
import sceneAllergens from '../../assets/quiz/scene-allergens.png';
import sceneImportance from '../../assets/quiz/scene-importance.png';
import sceneActives from '../../assets/quiz/scene-actives.png';
import sceneExperience from '../../assets/quiz/scene-experience.png';
import sceneProblems from '../../assets/quiz/scene-problems.png';

// Quiz step definitions (step 0 = intro QuizScreen1, handled separately)
export const STEPS = [
  {
    id: 'age',
    type: 'input',
    questionStep: 1,
    note: 'Солнечный луч скользит по чашке с чаем.',
    noteBody:
      'Большинство людей начинают замечать изменения кожи после 33. Но сам процесс начинается гораздо раньше: кожа постепенно медленнее восстанавливается и удерживает влагу. Поэтому возраст помогает мне понять, на какие механизмы стоит обратить внимание в первую очередь.',
    question: 'Сколько тебе лет?',
    placeholder: 'Введите возраст',
    scene: sceneAge,
  },
  {
    id: 'skin_type',
    type: 'single',
    questionStep: 2,
    note: 'Солнце подсвечивает маленькое зеркало на столе.',
    noteBody:
      '— Жирная кожа может быть обезвоженной, а сухая — одновременно чувствительной. Поэтому по ощущениям не всегда понятно, что ей действительно нужно. Чтобы не гадать и не советовать универсальные средства, сначала определим твой тип кожи.',
    question: 'Какая у тебя кожа?',
    options: [
      { label: 'Жирная — блестит, поры заметны', value: 'oily' },
      { label: 'Сухая — бывает стянутость, шелушение', value: 'dry' },
      { label: 'Комбинированная — Т-зона жирная, щёки сухие', value: 'combination' },
      { label: 'Нормальная — в целом всё хорошо', value: 'normal' },
      { label: 'Чувствительная — легко реагирует на новые средства', value: 'sensitive' },
      { label: 'Не знаю — не уверена', value: 'unknown' },
    ],
    scene: sceneSkinType,
  },
  {
    id: 'tip_spf',
    type: 'tip',
    noteLabel: 'Вот тебе интересный факт',
    title: 'SPF – каждый день ♡',
    body: 'Даже если за окном облачно, ультрафиолет всё равно влияет на кожу. Крем с SPF 30–50 помогает защищать кожу от фотостарения, пигментации и поддерживать ровный тон.',
    highlight: 'Наноси SPF последним шагом утреннего ухода',
    scene: sceneSpf,
  },
  {
    id: 'concerns',
    type: 'multi',
    max: 3,
    questionStep: 3,
    note: 'Солнечный луч листает открытую тетрадь с заметками.',
    noteBody:
      'Кожа редко решает одну проблему. Например, обезвоженность может обострять жирный блеск, а воспаления — делать поры заметнее. Поэтому давай наметим сразу несколько задач: какой уход частично может быть наиболее полезным именно сейчас.',
    question: 'Выбери до трёх:',
    options: [
      { label: 'Акне и высыпания', value: 'acne' },
      { label: 'Жирный блеск', value: 'oiliness' },
      { label: 'Сухость и шелушение', value: 'dryness' },
      { label: 'Расширенные поры', value: 'pores' },
      { label: 'Морщины и потеря упругости', value: 'aging' },
      { label: 'Чувствительность и покраснение', value: 'sensitivity' },
      { label: 'Ничего конкретного — просто хочу базовый уход', value: null },
    ],
    scene: sceneIssues,
  },
  {
    id: 'budget',
    type: 'single',
    questionStep: 4,
    note: 'Солнце мягко освещает стол, чашку и аккуратно разложенные баночки.',
    noteBody:
      '— Любопытно, что стоимость средства часто определяется не ингредиентами, а упаковкой, маркетингом и брендом. Один и тот же актив может встречаться и в аптечном креме, и в люксовом. Поэтому бюджет помогает мне сузить поиск, а не оценить качество ухода.',
    question: 'На сколько ориентируемся?',
    subQuestion: '(стоимость одной косметички, хватит на 2–3 месяца)',
    options: [
      { label: 'До 3 500 ₽ – бюджетно и практично', value: 'low' },
      { label: '3 500 – 8 000 ₽ – средний сегмент', value: 'mid' },
      { label: 'От 8 000 ₽ – готова к более дорогим средствам', value: 'high' },
    ],
    scene: sceneBudget,
  },
  {
    id: 'tip_cleanser',
    type: 'tip',
    noteLabel: 'Вот тебе ещё один полезный совет',
    title: 'Очищение без скраба ♡',
    body: 'Слишком агрессивное очищение может нарушить защитный барьер кожи. Лучше выбирать мягкие средства, которые убирают загрязнения, но не оставляют ощущения стянутости.',
    highlight: 'Если после умывания хочется срочно нанести крем — очищение, скорее всего, слишком жёсткое',
    scene: sceneCleanser,
  },
  {
    id: 'allergens',
    type: 'multi',
    questionStep: 5,
    note: 'Солнце медленно просматривает список ингредиентов в тетради.',
    noteBody:
      'Большинство нежелательных реакций вызывает не сам уход, а отдельные компоненты в составе. Причём чувствительность может появиться даже к тому, что человек раньше спокойно использовал годами. Поэтому этот вопрос важно не пропустить.',
    question: 'Есть что-то, чего точно стоит избегать?',
    options: [
      { label: 'Отдушки', value: 'fragrance' },
      { label: 'Спирт в составе', value: 'alcohol' },
      { label: 'Силиконы', value: 'silicone' },
      { label: 'Кислоты (АНА/ВНА)', value: 'acid' },
      { label: 'Нет, аллергий нет', value: null },
    ],
    scene: sceneAllergens,
  },
  {
    id: 'values',
    type: 'multi',
    questionStep: 6,
    note: 'На столе появляются разные магнетические: минималистичная и сточки.',
    noteBody:
      'Исследования показывают, что люди гораздо реже пропускают уход, если он состоит из небольшого количества простых шагов. Поэтому минимализм в уходе — это не лень, а то, к чему действительно стоит стремиться.',
    question: 'Что важно при выборе?',
    subQuestion: 'можно несколько',
    options: [
      { label: 'Минимализм – только самое основное', value: 'minimalism' },
      { label: 'Веган', value: 'vegan' },
      { label: 'Без тестов на животных', value: 'cruelty_free' },
    ],
    scene: sceneImportance,
  },
  {
    id: 'tip_actives',
    type: 'tip',
    noteLabel: 'Ещё один полезный совет по уходу',
    title: 'Активы – постепенно ♡',
    body: 'Ретинол, кислоты и витамин С лучше вводить не все сразу. Начинай с одного активного средства, используй его 2–3 раза в неделю и наблюдай за реакцией кожи.',
    highlight: 'Новые средства лучше тестировать по одному — так легче понять, что действительно подходит',
    scene: sceneActives,
  },
  {
    id: 'experience',
    type: 'single',
    questionStep: 7,
    note: 'Солнечный луч падает на полку с аккуратно расставленными баночками.',
    noteBody:
      'Некоторые ингредиенты работают по принципу "тренировки". Например, ретинол или кислоты часто нужно время, чтобы привыкнуть к ним. Поэтому один и тот же уход может быть отличным выбором для опытного человека и слишком активным для новичка.',
    question: 'Как давно занимаешься уходом?',
    options: [
      { label: 'Недавно начала – базовый уход или почти ничего', value: 'beginner' },
      { label: 'Уже разбираюсь – есть основной уход', value: 'intermediate' },
      { label: 'Давно и осознанно – читаю составы, знаю о чём к чему', value: 'expert' },
    ],
    scene: sceneExperience,
  },
  {
    id: 'conditions',
    type: 'multi',
    questionStep: 8,
    note: 'Солнце становится мягче и внимательнее, будто при пускает свет.',
    noteBody:
      'И последнее: иногда коже нужен особый подход, и тогда я должна быть осторожнее в рекомендациях.',
    question: 'Есть ли что-то из этого?',
    options: [
      { label: 'Беременность или кормление', value: 'pregnancy' },
      { label: 'Розацеа или купероз', value: 'rosacea' },
      { label: 'Дерматит или псориаз', value: 'dermatitis' },
      { label: 'Ничего из перечисленного', value: null },
    ],
    scene: sceneProblems,
  },
];

export const TOTAL_QUESTION_STEPS = 8;

// Transform quiz answers → backend RecommendRequest
export function buildRequest(answers) {
  const concerns = (answers.concerns || []).filter(Boolean);
  const allergens = (answers.allergens || []).filter(Boolean);
  const values = answers.values || [];

  return {
    budget: answers.budget || 'low',
    concerns,
    vegan: values.includes('vegan'),
    cruelty_free: values.includes('cruelty_free'),
    minimalism: values.includes('minimalism'),
    allergens,
  };
}
