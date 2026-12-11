'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Dumbbell,
  ExternalLink,
  Mail,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

type Tone = 'lime' | 'lilac' | 'pink' | 'blue';

type QuizOption = {
  title: string;
  text: string;
  next: string;
  tone: Tone;
};

type Question = {
  eyebrow: string;
  title: string;
  lead: string;
  options: QuizOption[];
};

type Result = {
  kicker: string;
  title: string;
  description: string;
  meta?: string;
  href?: string;
  cta?: string;
  promos?: Promo[];
  tone: Tone;
};

type Promo = {
  code: string;
  discount: string;
  validity: string;
  usage?: string;
};

const tracking = 'utm_source=ssp_selector&utm_medium=referral&utm_campaign=ssp2026';
const tracked = (url: string, content: string) => `${url}?${tracking}&utm_content=${content}`;

const questions: Record<string, Question> = {
  start: {
    eyebrow: 'НАЙДИ СВОЙ СЛЕДУЮЩИЙ КУРС',
    title: 'Как хочется двигаться дальше?',
    lead: 'Ответь на несколько вопросов — покажем программу, которая подходит именно сейчас.',
    options: [
      {
        title: 'Super',
        text: 'Хочу интенсивнее, больше нагрузки и заметный спортивный прогресс.',
        next: 'super-format',
        tone: 'lime',
      },
      {
        title: 'Soft',
        text: 'Хочу мягче: восстановление, мобильность и бережную работу с телом.',
        next: 'soft-format',
        tone: 'lilac',
      },
      {
        title: 'Хочу индивидуально',
        text: 'Нужна личная программа под мои цели, состояние и ритм жизни.',
        next: 'result:vip',
        tone: 'pink',
      },
    ],
  },
  'super-format': {
    eyebrow: 'ВЕТКА SUPER',
    title: 'Какой формат хочется?',
    lead: 'Можно сфокусироваться на одной задаче или выбрать комплексную программу.',
    options: [
      { title: 'Короткий фокус', text: 'Одна понятная цель и курс на 2–3 недели.', next: 'super-press', tone: 'lime' },
      { title: 'Комплексная программа', text: 'Система тренировок, питания и последовательный прогресс.', next: 'super-technique', tone: 'lilac' },
      { title: 'Пройти Super Power ещё раз', text: 'Внутри — 6 новых тренировок!', next: 'result:superpower', tone: 'pink' },
    ],
  },
  'super-press': {
    eyebrow: 'КОРОТКИЙ ФОКУС · SUPER',
    title: 'Хочется поработать над прессом?',
    lead: 'Укрепить кор, улучшить осанку и уделить больше внимания животу.',
    options: [
      { title: 'Да, это моя цель', text: 'Покажи курс с фокусом на мышцы кора.', next: 'result:press', tone: 'lime' },
      { title: 'Нет, хочу другое', text: 'Продолжить подбор короткой программы.', next: 'super-booty', tone: 'blue' },
    ],
  },
  'super-booty': {
    eyebrow: 'КОРОТКИЙ ФОКУС · SUPER',
    title: 'А ягодицы?',
    lead: 'Можно сделать акцент на тонусе ног и ягодиц, силе и восстановлении.',
    options: [
      { title: 'Да, хочу этот фокус', text: 'Больше внимания ногам и ягодицам.', next: 'result:booty', tone: 'pink' },
      { title: 'Нет, двигаемся дальше', text: 'Проверить вариант на всё тело.', next: 'super-all', tone: 'blue' },
    ],
  },
  'super-all': {
    eyebrow: 'КОРОТКИЙ ФОКУС · SUPER',
    title: 'Хочется всего понемногу?',
    lead: 'Короткие тренировки, которые постепенно становятся длиннее и сложнее.',
    options: [
      { title: 'Да, идеально', text: 'Начать с малого и плавно наращивать нагрузку.', next: 'result:ladder', tone: 'lilac' },
      { title: 'Не уверена', text: 'Попросить команду #SEKTA помочь с выбором.', next: 'result:support', tone: 'blue' },
    ],
  },
  'super-technique': {
    eyebrow: 'КОМПЛЕКСНАЯ ПРОГРАММА · SUPER',
    title: 'Как с техникой упражнений?',
    lead: 'Это поможет выбрать подходящий темп и стартовую точку.',
    options: [
      { title: 'Всё уверенно', text: 'Готова к интенсивной последовательной нагрузке.', next: 'result:superhuman', tone: 'lime' },
      { title: 'Надо поработать', text: 'Хочу надёжную базу и нарастающую сложность.', next: 'result:basics', tone: 'lilac' },
    ],
  },
  'soft-format': {
    eyebrow: 'ВЕТКА SOFT',
    title: 'Какой формат хочется?',
    lead: 'Выбери короткую программу для конкретной задачи или более длинный маршрут.',
    options: [
      { title: 'Короткая программа', text: 'Мягкая работа с конкретной задачей на 2–3 недели.', next: 'soft-gentle', tone: 'lilac' },
      { title: 'Комплексная программа', text: 'Длинный маршрут с тренировками и рекомендациями.', next: 'soft-kids', tone: 'pink' },
    ],
  },
  'soft-kids': {
    eyebrow: 'КОМПЛЕКСНАЯ ПРОГРАММА · SOFT',
    title: 'Есть дети?',
    lead: 'После родов важны специальная нагрузка, восстановление и реалистичный ритм.',
    options: [
      { title: 'Да', text: 'Хочу программу, созданную специально для мам.', next: 'result:moms', tone: 'pink' },
      { title: 'Нет', text: 'Хочу мягко вернуться к движению и прогрессировать.', next: 'result:care', tone: 'lilac' },
    ],
  },
  'soft-gentle': {
    eyebrow: 'КОРОТКИЙ ФОКУС · SOFT',
    title: 'Хочется совсем мягкий формат?',
    lead: 'Без интенсивной нагрузки — больше внимания ощущениям, мобильности и восстановлению.',
    options: [
      { title: 'Да, максимально мягко', text: 'Выбрать между растяжкой и работой с тазовым дном.', next: 'soft-stretch', tone: 'lilac' },
      { title: 'Можно немного активнее', text: 'Проверить, нужен ли отдельный фокус на спине.', next: 'soft-back', tone: 'lime' },
    ],
  },
  'soft-stretch': {
    eyebrow: 'МЯГКИЙ ФОКУС · SOFT',
    title: 'Как с растяжкой?',
    lead: 'Выбираем между развитием здоровой гибкости и укреплением глубоких мышц кора.',
    options: [
      { title: 'Хочу улучшить', text: 'Есть зажатость, хочется больше гибкости и мобильности.', next: 'result:stretch', tone: 'lilac' },
      { title: 'С растяжкой нормально', text: 'Хочу укрепить тазовое дно и глубокие мышцы живота.', next: 'result:pelvic', tone: 'pink' },
    ],
  },
  'soft-back': {
    eyebrow: 'МЯГКИЙ ФОКУС · SOFT',
    title: 'Беспокоит спина?',
    lead: 'Напряжение в шее, пояснице и усталость от сидячего образа жизни требуют отдельного внимания.',
    options: [
      { title: 'Да', text: 'Хочу расслабить спину и улучшить осанку.', next: 'result:healthy-back', tone: 'lime' },
      { title: 'Нет', text: 'Хочу мягко поддерживать тонус и общее самочувствие.', next: 'result:women-health', tone: 'pink' },
    ],
  },
};

const superPowerPromos: Promo[] = [
  {
    code: 'DOITAGAIN_SP26',
    discount: 'Скидка 2 000 ₽ на повторное прохождение',
    validity: 'С 24.12.2026 по 20.01.2027 включительно',
    usage: 'Не более 2 применений на ученика',
  },
];

const complexPromos: Promo[] = [
  {
    code: 'HERO_SP26',
    discount: 'Скидка 1 000 ₽ на комплексные программы любого формата',
    validity: 'Действует с 24.12.2026 по 19.03.2027',
  },
];

const results: Record<string, Result> = {
  superpower: {
    kicker: 'КО ВТОРОМУ СТАРТУ ПОДГОТОВИЛИ',
    title: 'Soft / Super Power',
    description: 'Ко второму старту подготовили шесть новых тренировок — можно пройти программу ещё раз в знакомом ритме и по обновлённому маршруту.',
    meta: '6 новых тренировок · знакомый формат',
    href: tracked('https://sektaschool.ru/online/winterpower', 'super_power_repeat'),
    promos: superPowerPromos,
    tone: 'pink',
  },
  vip: {
    kicker: 'ИНДИВИДУАЛЬНЫЙ МАРШРУТ',
    title: 'Премиальный формат VIP',
    description: 'Куратор соберёт личную программу под твою цель, самочувствие, график и предпочтения — от тренировок и питания до работы с привычками.',
    meta: 'Индивидуальная длительность · личный куратор',
    href: tracked('https://sektaschool.ru/online/sektavip', 'vip'),
    tone: 'pink',
  },
  basics: {
    kicker: 'КОМПЛЕКСНАЯ ПРОГРАММА',
    title: 'Базовый курс',
    description: 'Сбалансированная программа с нарастающей сложностью: помогает улучшить форму, развить выносливость и уверенно освоить технику.',
    meta: '10 недель · для любого уровня подготовки',
    href: tracked('https://sektaschool.ru/online/basics', 'basics'),
    promos: complexPromos,
    tone: 'lilac',
  },
  care: {
    kicker: 'МЯГКИЙ СТАРТ',
    title: 'Заботливый курс',
    description: 'Бережная работа с тренировками и питанием для тех, кто хочет вернуться к активности без изнуряющей нагрузки.',
    meta: '10 недель · плавная интенсивность',
    href: tracked('https://sektaschool.ru/online/care', 'care'),
    promos: complexPromos,
    tone: 'lilac',
  },
  moms: {
    kicker: 'ВОЗВРАЩЕНИЕ К СЕБЕ',
    title: 'Для мам',
    description: 'Программа послеродового восстановления с адаптированными тренировками, работой с диастазом и тазовым дном и решениями для жизни с ребёнком.',
    meta: '10 недель · бережное восстановление',
    href: tracked('https://sektaschool.ru/online/workingmom', 'working_mom'),
    promos: complexPromos,
    tone: 'pink',
  },
  press: {
    kicker: 'ФОКУСНЫЙ КУРС',
    title: 'Курс на пресс',
    description: 'Тренировки для глубокой проработки мышц кора, укрепления спины, улучшения осанки и тонуса живота.',
    meta: '3 недели · 21 основная тренировка',
    href: tracked('https://sektaschool.ru/online/shorts/abs_core_back', 'abs_core'),
    tone: 'lime',
  },
  booty: {
    kicker: 'ФОКУСНЫЙ КУРС',
    title: 'Красивые ягодицы',
    description: 'Силовые, интервальные тренировки и растяжка с акцентом на ноги и ягодицы.',
    meta: '3 недели · сила, тонус и восстановление',
    href: tracked('https://sektaschool.ru/online/shorts/booty_sculpt', 'booty_sculpt'),
    tone: 'pink',
  },
  ladder: {
    kicker: 'КОРОТКИЙ СТАРТ',
    title: 'Лесенка',
    description: 'Четырнадцать тренировок с постепенным ростом нагрузки: каждый день добавляется всего одно упражнение и одна минута.',
    meta: '2 недели · начать можно с одной минуты',
    href: tracked('https://sektaschool.ru/online/lesenka', 'lesenka'),
    tone: 'lilac',
  },
  stretch: {
    kicker: 'АВТОРСКИЙ ФОКУСНЫЙ КУРС',
    title: 'Гибкость и растяжка',
    description: 'Здоровая гибкость через расслабление, мобильность суставов, дыхание и силовую растяжку.',
    meta: '2 недели · 12 тренировок',
    href: tracked('https://sektaschool.ru/online/shorts/stretch', 'stretch'),
    tone: 'lilac',
  },
  pelvic: {
    kicker: 'ФОКУСНЫЙ КУРС',
    title: 'Женское здоровье: тазовое дно',
    description: 'Комплекс для укрепления мышц тазового дна и глубоких мышц кора, улучшения дыхания, мобильности и осанки.',
    meta: '3 недели · 18 тренировок',
    href: tracked('https://sektaschool.ru/online/shorts/pelvic_floor', 'pelvic_floor'),
    tone: 'pink',
  },
  'healthy-back': {
    kicker: 'АВТОРСКИЙ ФОКУСНЫЙ КУРС',
    title: 'Здоровая спина',
    description: 'Мягкая комплексная работа со спиной, шеей и поясницей, мобильностью позвоночника и осанкой.',
    meta: '3 недели · тренировки до 25 минут',
    href: tracked('https://sektaschool.ru/online/shorts/healthy_back', 'healthy_back'),
    tone: 'lime',
  },
  'women-health': {
    kicker: 'ФОКУСНЫЙ КУРС',
    title: 'Женское здоровье',
    description: 'Мягкая программа для тонуса, бодрости и уверенного возвращения к тренировкам после перерыва.',
    meta: '3 недели · кардио, тонус, йога и мобильность',
    href: tracked('https://sektaschool.ru/online/shorts/woman_health', 'woman_health'),
    tone: 'pink',
  },
  support: {
    kicker: 'ПОДБЕРЁМ ВМЕСТЕ',
    title: 'Напиши команде #SEKTA',
    description: 'Расскажи, какие курсы уже проходила, чего хочется сейчас и есть ли ограничения. Команда поможет найти подходящий следующий шаг.',
    meta: 'info@sektaschool.ru',
    href: 'mailto:info@sektaschool.ru?subject=%D0%9F%D0%BE%D0%BC%D0%BE%D0%B3%D0%B8%D1%82%D0%B5%20%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D1%80%D0%B0%D1%82%D1%8C%20%D1%81%D0%BB%D0%B5%D0%B4%D1%83%D1%8E%D1%89%D0%B8%D0%B9%20%D0%BA%D1%83%D1%80%D1%81',
    cta: 'Написать письмо',
    tone: 'blue',
  },
};

const superhumanLevels = [
  {
    level: '01',
    title: 'Уровень 1',
    text: 'Интенсивный старт и глубокое знакомство с возможностями тела.',
    href: tracked('https://sektaschool.ru/online/superhuman', 'superhuman_lvl1'),
  },
  {
    level: '02',
    title: 'Уровень 2',
    text: 'Продолжение прогресса: новые тренировки, питание и нагрузка.',
    href: tracked('https://sektaschool.ru/online/superhumanlvl2', 'superhuman_lvl2'),
  },
  {
    level: '03',
    title: 'Уровень 3',
    text: 'Силовой этап с гантелями для рельефа и выносливости.',
    href: tracked('https://sektaschool.ru/online/superhumanlvl3', 'superhuman_lvl3'),
    dumbbells: true,
  },
];

function PromoList({ promos }: { promos: Promo[] }) {
  return (
    <section className="promo-list" aria-label="Промокоды">
      {promos.map((promo) => (
        <div className="promo-card" key={promo.code}>
          <span>ПРОМОКОД</span>
          <code>{promo.code}</code>
          <strong>{promo.discount}</strong>
          <small>{promo.validity}</small>
          {promo.usage && <small>{promo.usage}</small>}
        </div>
      ))}
    </section>
  );
}

function ResultView({ resultId, onReset }: { resultId: string; onReset: () => void }) {
  if (resultId === 'superhuman') {
    return (
      <div className="result-view result-lime">
        <p className="eyebrow">ПОСЛЕДОВАТЕЛЬНЫЙ МАРШРУТ</p>
        <div className="result-heading">
          <div>
            <h1>СуперЧеловек</h1>
            <p className="lead">Три уровня идут по порядку. Начни с первого непройденного — третий уровень добавляет силовую работу с гантелями.</p>
          </div>
          <span className="result-badge"><Sparkles aria-hidden="true" /> SUPER</span>
        </div>
        <div className="level-grid">
          {superhumanLevels.map((item, index) => (
            <div className="level-wrap" key={item.level}>
              <a className="level-card" href={item.href} target="_blank" rel="noreferrer">
                <span className="level-number">{item.level}</span>
                {item.dumbbells && <Dumbbell className="dumbbell" aria-label="Уровень с гантелями" />}
                <strong>{item.title}</strong>
                <small>{item.text}</small>
                <ExternalLink aria-hidden="true" />
              </a>
              {index < superhumanLevels.length - 1 && <ArrowRight className="level-arrow" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <PromoList promos={complexPromos} />
        <Button className="restart-button" onClick={onReset}><RotateCcw aria-hidden="true" /> Начать заново</Button>
      </div>
    );
  }

  const result = results[resultId];
  if (!result) return null;
  const isMail = result.href?.startsWith('mailto:');

  return (
    <div className={`result-view result-${result.tone}`}>
      <p className="eyebrow">{result.kicker}</p>
      <div className="result-heading">
        <div>
          <h1>{result.title}</h1>
          <p className="lead">{result.description}</p>
        </div>
        <span className="result-badge">{isMail ? <Mail aria-hidden="true" /> : <Sparkles aria-hidden="true" />} ТВОЙ РЕЗУЛЬТАТ</span>
      </div>
      {result.meta && <p className="result-meta">{result.meta}</p>}
      {result.promos && <PromoList promos={result.promos} />}
      <div className="result-actions">
        {result.href && (
          <a className="primary-link" href={result.href} target={isMail ? undefined : '_blank'} rel={isMail ? undefined : 'noreferrer'}>
            {result.cta ?? 'Посмотреть курс'} {isMail ? <Mail aria-hidden="true" /> : <ExternalLink aria-hidden="true" />}
          </a>
        )}
        <Button className="restart-button" onClick={onReset}><RotateCcw aria-hidden="true" /> Начать заново</Button>
      </div>
    </div>
  );
}

export default function Home() {
  const [history, setHistory] = useState<string[]>(['start']);
  const current = history[history.length - 1];
  const isResult = current.startsWith('result:');
  const resultId = isResult ? current.slice(7) : '';
  const question = isResult ? null : questions[current];
  const progress = isResult ? 100 : Math.min(88, 16 + history.length * 18);

  const choose = (next: string) => setHistory((items) => [...items, next]);
  const back = () => setHistory((items) => items.length > 1 ? items.slice(0, -1) : items);
  const reset = () => setHistory(['start']);

  return (
    <main className="site-shell">
      <header className="topbar">
        <button className="brand" onClick={reset} aria-label="#Sekta и Soft Super Power — начать заново">
          {/* Static GitHub Pages build uses public SVG assets. */}
          {/* oxlint-disable-next-line next/no-img-element */}
          <img className="brand-sekta" src="brand/logo-sekta.svg" alt="#Sekta" />
          <span className="brand-cross" aria-hidden="true">×</span>
          {/* oxlint-disable-next-line next/no-img-element */}
          <img className="brand-logo" src="brand/logo-soft-super-power.svg" alt="Soft Super Power" />
        </button>
      </header>

      <section className="quiz-wrap" aria-label="Подбор следующего курса">
        <div className="quiz-card" aria-live="polite">
          <div className="progress-row">
            <span>{String(Math.min(history.length, 9)).padStart(2, '0')}</span>
            <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
            <span>{isResult ? 'ГОТОВО' : 'ПОДБОР'}</span>
          </div>

          {question && (
            <div className={`question-view${current === 'start' ? ' question-start' : ''}`} key={current}>
              <p className="eyebrow">{question.eyebrow}</p>
              <h1>{question.title}</h1>
              <p className="lead">{question.lead}</p>
              <div className={`direction-grid options-${Math.min(question.options.length, 3)}`}>
                {question.options.map((option) => (
                  <Button key={option.title} className={`choice-card choice-${option.tone}`} onClick={() => choose(option.next)}>
                    <span className="choice-copy"><strong>{option.title}</strong><small>{option.text}</small></span>
                    <ArrowRight className="choice-arrow" aria-hidden="true" />
                  </Button>
                ))}
              </div>
            </div>
          )}

          {isResult && <ResultView resultId={resultId} onReset={reset} />}

          {history.length > 1 && !isResult && (
            <div className="navigation-actions">
              <Button className="back-button" onClick={back}><ArrowLeft aria-hidden="true" /> Назад</Button>
              <Button className="side-reset" onClick={reset}><RotateCcw aria-hidden="true" /> Сначала</Button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
