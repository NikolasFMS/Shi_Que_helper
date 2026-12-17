import type { AuthenticCard } from '../types/game';

/**
 * Authentic 3-question cards in the exact style of «Куча вопросов»:
 * - 10 real box cards (orig-1 .. orig-10)
 * - 20 user-added cards (orig-65 .. orig-84)
 * - 30 newly crafted cards matching the box's tri-tone DNA (orig-85 .. orig-114)
 * Total: 60 cards (180 questions) in RU & EN.
 */
export const ORIGINAL_CARDS_RU: AuthenticCard[] = [
  // --- 10 оригинальных карт из коробки ---
  {
    cardId: 'orig-1',
    questions: [
      { id: 'orig-1-1', text: 'Назовите лучший способ игнорировать назойливого человека?' },
      { id: 'orig-1-2', text: 'Каким звуком вы могли бы быть?' },
      { id: 'orig-1-3', text: 'О чём вы больше всего жалеете в интимном плане?' },
    ],
  },
  {
    cardId: 'orig-2',
    questions: [
      { id: 'orig-2-1', text: 'Какой бабушкой вы бы были?' },
      { id: 'orig-2-2', text: 'Что самое лучшее в проживании за границей?' },
      { id: 'orig-2-3', text: 'Какая ваша главная сексуальная фантазия?' },
    ],
  },
  {
    cardId: 'orig-18',
    label: '№ 18',
    questions: [
      { id: 'orig-18-1', text: 'Какая самая нелепая причина для расставания?' },
      { id: 'orig-18-2', text: 'В кого бы вы переродились?' },
      { id: 'orig-18-3', text: 'Как избежать болезни после проявления первых симптомов?' },
    ],
  },
  {
    cardId: 'orig-n1',
    label: '№ 1',
    questions: [
      { id: 'orig-n1-1', text: 'Каким прилагательным вы описали бы свой первый секс?' },
      { id: 'orig-n1-2', text: 'Какое самое тупое изобретение человечества?' },
      { id: 'orig-n1-3', text: 'Какую часть своей жизни вы бы поставили на автопилот?' },
    ],
  },
  {
    cardId: 'orig-4',
    questions: [
      { id: 'orig-4-1', text: 'Какими были бы ваши последние слова? Что бы вы сказали?' },
      { id: 'orig-4-2', text: 'Что вы специально делаете, чтобы выбесить других?' },
      { id: 'orig-4-3', text: 'Что для вас означает «как дома»?' },
    ],
  },
  {
    cardId: 'orig-n3',
    label: '№ 3',
    questions: [
      { id: 'orig-n3-1', text: 'Что бы вы хотели в себе поменять, чтобы стать сексуальнее?' },
      { id: 'orig-n3-2', text: 'Какой своей неудачей вы больше всего гордитесь?' },
      { id: 'orig-n3-3', text: 'Назовите такой способ умереть, чтобы попасть во все газеты?' },
    ],
  },
  {
    cardId: 'orig-64',
    label: '№ 64',
    questions: [
      { id: 'orig-64-1', text: 'Какое качество делает вас особенным?' },
      { id: 'orig-64-2', text: 'Какая еда улучшает ваше самочувствие после плохого дня?' },
      { id: 'orig-64-3', text: 'Что вы в первую очередь делаете после секса?' },
    ],
  },
  {
    cardId: 'orig-62',
    label: '№ 62',
    questions: [
      { id: 'orig-62-1', text: 'В каком телешоу вы могли бы с лёгкостью выиграть?' },
      { id: 'orig-62-2', text: 'Какой ваш самый большой детский страх?' },
      { id: 'orig-62-3', text: 'Если бы ваш партнёр захотел связать вас, на что бы вы согласились?' },
    ],
  },
  {
    cardId: 'orig-45',
    label: '№ 45',
    questions: [
      { id: 'orig-45-1', text: 'Какое правило номер один, чтобы оставаться в форме?' },
      { id: 'orig-45-2', text: 'Какой личной победой вы больше всего гордитесь?' },
      { id: 'orig-45-3', text: 'Что бы вы написали в своём завещании?' },
    ],
  },
  {
    cardId: 'orig-10',
    questions: [
      { id: 'orig-10-1', text: 'После чего вы бы могли сказать: «Да, жизнь удалась»?' },
      { id: 'orig-10-2', text: 'Как лучше всего разбудить человека, который вас бесит?' },
      { id: 'orig-10-3', text: 'Татуировку с каким словом или фразой вы бы сделали на своей заднице?' },
    ],
  },

  // --- 20 добавленных пользователем карт (№ 65 – № 84) ---
  {
    cardId: 'orig-65',
    label: '№ 65',
    questions: [
      { id: 'orig-65-1', text: 'Какую самую странную вещь вы когда-либо покупали?' },
      { id: 'orig-65-2', text: 'За что вас можно было бы выгнать из рая?' },
      { id: 'orig-65-3', text: 'Какой комплимент вы мечтаете услышать в постели?' },
    ],
  },
  {
    cardId: 'orig-66',
    label: '№ 66',
    questions: [
      { id: 'orig-66-1', text: 'Какую ложь вы чаще всего говорите самому себе?' },
      { id: 'orig-66-2', text: 'С каким животным вы бы точно не хотели поменяться телами?' },
      { id: 'orig-66-3', text: 'Какой самый нелепый повод заставил бы вас отменить свидание?' },
    ],
  },
  {
    cardId: 'orig-67',
    label: '№ 67',
    questions: [
      { id: 'orig-67-1', text: 'Какой ваш самый бесполезный талант?' },
      { id: 'orig-67-2', text: 'Что вы сделали бы первым делом, если бы стали невидимым на сутки?' },
      { id: 'orig-67-3', text: 'Какую тайну о своей личной жизни вы никогда не расскажете родителям?' },
    ],
  },
  {
    cardId: 'orig-68',
    label: '№ 68',
    questions: [
      { id: 'orig-68-1', text: 'Какую знаменитость вы бы пригласили на ужин, чтобы испортить ей вечер?' },
      { id: 'orig-68-2', text: 'Какое самое глупое преступление вы могли бы совершить случайно?' },
      { id: 'orig-68-3', text: 'Что самое странное вы когда-либо делали ради секса?' },
    ],
  },
  {
    cardId: 'orig-69',
    label: '№ 69',
    questions: [
      { id: 'orig-69-1', text: 'Какую привычку вы скрываете от окружающих?' },
      { id: 'orig-69-2', text: 'Если бы ваша жизнь была реалити-шоу, как бы оно называлось?' },
      { id: 'orig-69-3', text: 'С кем из присутствующих вы бы согласились провести ночь на необитаемом острове?' },
    ],
  },
  {
    cardId: 'orig-70',
    label: '№ 70',
    questions: [
      { id: 'orig-70-1', text: 'Какую самую нелепую вещь вы делали, чтобы произвести впечатление?' },
      { id: 'orig-70-2', text: 'Какой закон вы бы ввели, если бы стали диктатором на один день?' },
      { id: 'orig-70-3', text: 'Какую часть своего тела вы считаете самой привлекательной?' },
    ],
  },
  {
    cardId: 'orig-71',
    label: '№ 71',
    questions: [
      { id: 'orig-71-1', text: 'Какую покупку вы до сих пор пытаетесь оправдать?' },
      { id: 'orig-71-2', text: 'Как бы вы назвали собственную секту?' },
      { id: 'orig-71-3', text: 'Какой самый неожиданный сексуальный опыт вы хотели бы попробовать?' },
    ],
  },
  {
    cardId: 'orig-72',
    label: '№ 72',
    questions: [
      { id: 'orig-72-1', text: 'Какой самый странный повод заставляет вас ревновать?' },
      { id: 'orig-72-2', text: 'Какую известную историческую личность вы бы заблокировали в социальных сетях?' },
      { id: 'orig-72-3', text: 'Какой вопрос о вашей сексуальной жизни вы боитесь услышать?' },
    ],
  },
  {
    cardId: 'orig-73',
    label: '№ 73',
    questions: [
      { id: 'orig-73-1', text: 'Какую свою фотографию вы бы никогда не показали будущему работодателю?' },
      { id: 'orig-73-2', text: 'Что бы вы сделали, если бы проснулись в теле своего начальника?' },
      { id: 'orig-73-3', text: 'Какой самый странный сексуальный фетиш вам доводилось встречать?' },
    ],
  },
  {
    cardId: 'orig-74',
    label: '№ 74',
    questions: [
      { id: 'orig-74-1', text: 'Какую фразу вы чаще всего произносите, когда врёте?' },
      { id: 'orig-74-2', text: 'Какую работу вы бы согласились выполнять только за огромные деньги?' },
      { id: 'orig-74-3', text: 'Что самое постыдное вы делали, будучи уверены, что вас никто не видит?' },
    ],
  },
  {
    cardId: 'orig-75',
    label: '№ 75',
    questions: [
      { id: 'orig-75-1', text: 'Какой самый нелепый слух о себе вы могли бы запустить?' },
      { id: 'orig-75-2', text: 'Если бы вам пришлось всю жизнь носить один костюм, что бы это было?' },
      { id: 'orig-75-3', text: 'Какой эксперимент в отношениях вы никогда не решались предложить?' },
    ],
  },
  {
    cardId: 'orig-76',
    label: '№ 76',
    questions: [
      { id: 'orig-76-1', text: 'Какую вещь вы бы украли, если бы точно знали, что вас не поймают?' },
      { id: 'orig-76-2', text: 'Какой самый абсурдный бизнес вы могли бы открыть?' },
      { id: 'orig-76-3', text: 'С кем из знаменитостей вы бы пошли на свидание, даже зная, что это катастрофа?' },
    ],
  },
  {
    cardId: 'orig-77',
    label: '№ 77',
    questions: [
      { id: 'orig-77-1', text: 'Какое ваше самое большое guilty pleasure?' },
      { id: 'orig-77-2', text: 'Что бы вы сделали, если бы на один день стали президентом другой страны?' },
      { id: 'orig-77-3', text: 'Какой самый неловкий момент случался с вами во время близости?' },
    ],
  },
  {
    cardId: 'orig-78',
    label: '№ 78',
    questions: [
      { id: 'orig-78-1', text: 'Какой ваш самый странный критерий при выборе партнёра?' },
      { id: 'orig-78-2', text: 'Какую вещь вы бы запретили человечеству навсегда?' },
      { id: 'orig-78-3', text: 'Что вы никогда не признаете своим бывшим партнёрам?' },
    ],
  },
  {
    cardId: 'orig-79',
    label: '№ 79',
    questions: [
      { id: 'orig-79-1', text: 'За какой поступок вам до сих пор немного стыдно?' },
      { id: 'orig-79-2', text: 'Какую самую абсурдную теорию заговора вы могли бы придумать?' },
      { id: 'orig-79-3', text: 'Какую самую неприличную мысль вы ловили себя на том, чтобы озвучить?' },
    ],
  },
  {
    cardId: 'orig-80',
    label: '№ 80',
    questions: [
      { id: 'orig-80-1', text: 'Какой самый странный повод заставил бы вас сменить имя?' },
      { id: 'orig-80-2', text: 'Какую знаменитость вы бы взяли с собой на ограбление банка?' },
      { id: 'orig-80-3', text: 'Какое самое неожиданное место подходит для поцелуев?' },
    ],
  },
  {
    cardId: 'orig-81',
    label: '№ 81',
    questions: [
      { id: 'orig-81-1', text: 'Какую свою черту характера вы бы монетизировали?' },
      { id: 'orig-81-2', text: 'Если бы ваши мысли транслировались вслух, в какой ситуации вы бы пропали?' },
      { id: 'orig-81-3', text: 'Что вы считаете самым привлекательным в человеке без одежды?' },
    ],
  },
  {
    cardId: 'orig-82',
    label: '№ 82',
    questions: [
      { id: 'orig-82-1', text: 'Какое самое глупое решение оказалось одним из лучших в вашей жизни?' },
      { id: 'orig-82-2', text: 'Какой предмет из вашего дома мог бы рассказать самую компрометирующую историю?' },
      { id: 'orig-82-3', text: 'Какой секретный навык мог бы сделать вас идеальным любовником?' },
    ],
  },
  {
    cardId: 'orig-83',
    label: '№ 83',
    questions: [
      { id: 'orig-83-1', text: 'Какую фразу вы бы написали на своём надгробии, чтобы все засмеялись?' },
      { id: 'orig-83-2', text: 'Какую самую странную вещь вы бы сделали за миллион долларов?' },
      { id: 'orig-83-3', text: 'Какой вопрос вы бы задали человеку, с которым собираетесь провести ночь?' },
    ],
  },
  {
    cardId: 'orig-84',
    label: '№ 84',
    questions: [
      { id: 'orig-84-1', text: 'Какую самую нелепую причину вы использовали, чтобы избежать встречи?' },
      { id: 'orig-84-2', text: 'Если бы вам пришлось выбрать новое имя по последнему съеденному блюду, как бы вас звали?' },
      { id: 'orig-84-3', text: 'Что в вашем поведении во время флирта выглядит совершенно нелепо?' },
    ],
  },

  // --- 30 новых карточек в аутентичном стиле коробки (№ 85 – № 114) ---
  {
    cardId: 'orig-85',
    label: '№ 85',
    questions: [
      { id: 'orig-85-1', text: 'Назовите лучший способ испортить первое свидание за одну минуту?' },
      { id: 'orig-85-2', text: 'Каким запахом вы бы точно не хотели обладать?' },
      { id: 'orig-85-3', text: 'За какую сумму вы бы согласились сняться в откровенной фотосессии?' },
    ],
  },
  {
    cardId: 'orig-86',
    label: '№ 86',
    questions: [
      { id: 'orig-86-1', text: 'Каким соседом вы были бы, если бы перестали сдерживаться?' },
      { id: 'orig-86-2', text: 'Что обязательно должно прозвучать на ваших похоронах?' },
      { id: 'orig-86-3', text: 'Какая песня гарантированно убьёт романтическое настроение?' },
    ],
  },
  {
    cardId: 'orig-87',
    label: '№ 87',
    questions: [
      { id: 'orig-87-1', text: 'В чём вы притворяетесь взрослым, хотя вообще ничего не понимаете?' },
      { id: 'orig-87-2', text: 'Какой предмет вы бы положили в капсулу времени, чтобы сбить с толку потомков?' },
      { id: 'orig-87-3', text: 'Какое стоп-слово идеально подошло бы именно вам?' },
    ],
  },
  {
    cardId: 'orig-88',
    label: '№ 88',
    questions: [
      { id: 'orig-88-1', text: 'Каким словом вы бы описали свою личную жизнь в этом году?' },
      { id: 'orig-88-2', text: 'Что для вас мгновенно превращает обычный день в праздник?' },
      { id: 'orig-88-3', text: 'От какого органа вы бы отказались ради суперсилы, и ради какой?' },
    ],
  },
  {
    cardId: 'orig-89',
    label: '№ 89',
    questions: [
      { id: 'orig-89-1', text: 'Как лучше всего вежливо выпроводить засидевшихся гостей?' },
      { id: 'orig-89-2', text: 'Кем вы точно были в прошлой жизни, судя по вашим повадкам?' },
      { id: 'orig-89-3', text: 'Что вы способны простить красивому человеку, но никогда — обычному?' },
    ],
  },
  {
    cardId: 'orig-90',
    label: '№ 90',
    questions: [
      { id: 'orig-90-1', text: 'После какого поступка вы поняли, что окончательно повзрослели?' },
      { id: 'orig-90-2', text: 'Назовите самую дурацкую причину, по которой вы могли бы подраться?' },
      { id: 'orig-90-3', text: 'Где находится самое безумное место, в котором вы хотели бы заняться любовью?' },
    ],
  },
  {
    cardId: 'orig-91',
    label: '№ 91',
    questions: [
      { id: 'orig-91-1', text: 'Какой совет вы бы дали себе за минуту до самого позорного дня?' },
      { id: 'orig-91-2', text: 'Какой бытовой прибор лучше всего описывает ваш характер?' },
      { id: 'orig-91-3', text: 'Что вы делаете, когда случайно замечаете, что кто-то флиртует с вашим партнёром?' },
    ],
  },
  {
    cardId: 'orig-92',
    label: '№ 92',
    questions: [
      { id: 'orig-92-1', text: 'Чего вам категорически не хватает для полного счастья прямо сейчас?' },
      { id: 'orig-92-2', text: 'Как бы вы объяснили инопланетянам, зачем люди платят за спортзал?' },
      { id: 'orig-92-3', text: 'Что быстрее всего способно вас возбудить, хотя звучит совсем не романтично?' },
    ],
  },
  {
    cardId: 'orig-93',
    label: '№ 93',
    questions: [
      { id: 'orig-93-1', text: 'С какого слова должно начинаться идеальное утро воскресенья?' },
      { id: 'orig-93-2', text: 'На что вы готовы поспорить, зная, что точно проиграете?' },
      { id: 'orig-93-3', text: 'Какой ваш недостаток неожиданно нравится другим людям?' },
    ],
  },
  {
    cardId: 'orig-94',
    label: '№ 94',
    questions: [
      { id: 'orig-94-1', text: 'Что вы всегда откладываете до последнего, хотя делать это ровно пять минут?' },
      { id: 'orig-94-2', text: 'Если бы вам выдали кнопку стирания одного воспоминания — что бы исчезло?' },
      { id: 'orig-94-3', text: 'Какой комплимент от незнакомца вас бы одновременно напугал и порадовал?' },
    ],
  },
  {
    cardId: 'orig-95',
    label: '№ 95',
    questions: [
      { id: 'orig-95-1', text: 'Как распознать человека, с которым точно нельзя ехать в отпуск?' },
      { id: 'orig-95-2', text: 'Какую песню вы бы пели, если бы шли грабить ювелирный магазин?' },
      { id: 'orig-95-3', text: 'О чём вы думаете, когда секс оказывается хуже, чем вы ожидали?' },
    ],
  },
  {
    cardId: 'orig-96',
    label: '№ 96',
    questions: [
      { id: 'orig-96-1', text: 'Что бы вы в первую очередь удалили из своего телефона перед проверкой?' },
      { id: 'orig-96-2', text: 'Каким вымышленным злодеем вы могли бы стать, если бы не поленились?' },
      { id: 'orig-96-3', text: 'За какую ерунду вы готовы немедленно влюбиться в человека?' },
    ],
  },
  {
    cardId: 'orig-97',
    label: '№ 97',
    questions: [
      { id: 'orig-97-1', text: 'Назовите самый верный способ быстро поссориться с родственниками за ужином?' },
      { id: 'orig-97-2', text: 'Если бы вы могли нанять двойника на один день в неделю, куда бы его отправили?' },
      { id: 'orig-97-3', text: 'Какую фразу лучше никогда не произносить сразу после оргазма?' },
    ],
  },
  {
    cardId: 'orig-98',
    label: '№ 98',
    questions: [
      { id: 'orig-98-1', text: 'Какой навык из школы реально пригодился бы в зомби-апокалипсисе?' },
      { id: 'orig-98-2', text: 'Чем вы гордитесь втайне, потому что вслух это звучит слишком странно?' },
      { id: 'orig-98-3', text: 'На что вы готовы ради идеального массажа спины прямо сейчас?' },
    ],
  },
  {
    cardId: 'orig-99',
    label: '№ 99',
    questions: [
      { id: 'orig-99-1', text: 'Каким начальником вы бы были, если бы вам досталась целая корпорация?' },
      { id: 'orig-99-2', text: 'Какой самый нелепый сувенир вы привозили или получали в подарок?' },
      { id: 'orig-99-3', text: 'Что может заставить вас сбежать из чужой квартиры посреди ночи?' },
    ],
  },
  {
    cardId: 'orig-100',
    label: '№ 100',
    questions: [
      { id: 'orig-100-1', text: 'Какую суперспособность вы бы использовали исключительно ради лени?' },
      { id: 'orig-100-2', text: 'Что люди постоянно неверно думают о вас при первом знакомстве?' },
      { id: 'orig-100-3', text: 'Как бы назывался фильм для взрослых, основанный на вашей биографии?' },
    ],
  },
  {
    cardId: 'orig-101',
    label: '№ 101',
    questions: [
      { id: 'orig-101-1', text: 'Что вы умеете делать подозрительно хорошо без всякого обучения?' },
      { id: 'orig-101-2', text: 'Какую мелодию вы бы поставили на звук вашего появления в комнате?' },
      { id: 'orig-101-3', text: 'С какого возраста, по-вашему, официально начинается «молодость прошла»?' },
    ],
  },
  {
    cardId: 'orig-102',
    label: '№ 102',
    questions: [
      { id: 'orig-102-1', text: 'Как понять, что вечеринка официально вышла из-под контроля?' },
      { id: 'orig-102-2', text: 'Если бы вам пришлось прожить год без одного чувства, от какого бы вы отказались?' },
      { id: 'orig-102-3', text: 'Что бы вы прошептали на ухо человеку, чтобы он потерял дар речи?' },
    ],
  },
  {
    cardId: 'orig-103',
    label: '№ 103',
    questions: [
      { id: 'orig-103-1', text: 'Какая мелочь в поведении других людей мгновенно выводит вас из себя?' },
      { id: 'orig-103-2', text: 'Куда бы вы потратили миллион, если бы его нужно было спустить за три часа?' },
      { id: 'orig-103-3', text: 'В каком костюме вы бы точно не смогли сдержать смех во время ролевой игры?' },
    ],
  },
  {
    cardId: 'orig-104',
    label: '№ 104',
    questions: [
      { id: 'orig-104-1', text: 'Какую профессию вы бы провалили в первые десять минут работы?' },
      { id: 'orig-104-2', text: 'Что вы берёте с собой, если на сборы из горящего дома есть 30 секунд?' },
      { id: 'orig-104-3', text: 'Какое правило вы придумали бы для своего идеального свидания?' },
    ],
  },
  {
    cardId: 'orig-105',
    label: '№ 105',
    questions: [
      { id: 'orig-105-1', text: 'Что вы говорите себе, чтобы оправдать поздний набег на холодильник?' },
      { id: 'orig-105-2', text: 'Какое животное идеально заменило бы вас на рабочих созвонах?' },
      { id: 'orig-105-3', text: 'Какой самый дерзкий шаг вы когда-либо делали, чтобы соблазнить кого-то?' },
    ],
  },
  {
    cardId: 'orig-106',
    label: '№ 106',
    questions: [
      { id: 'orig-106-1', text: 'После чего вы готовы навсегда вычеркнуть человека из списка друзей?' },
      { id: 'orig-106-2', text: 'Какую бесполезную новость вы бы пустили бегущей строкой по всем каналам?' },
      { id: 'orig-106-3', text: 'Что в чужой спальне мгновенно заставило бы вас передумать и уйти?' },
    ],
  },
  {
    cardId: 'orig-107',
    label: '№ 107',
    questions: [
      { id: 'orig-107-1', text: 'Какой самый тупой совет из интернета вы действительно проверили на себе?' },
      { id: 'orig-107-2', text: 'Каким праздником вы бы заменили понедельник?' },
      { id: 'orig-107-3', text: 'Как бы вы описали свой стиль поцелуев названием какого-нибудь блюда?' },
    ],
  },
  {
    cardId: 'orig-108',
    label: '№ 108',
    questions: [
      { id: 'orig-108-1', text: 'За что вас точно запомнят бывшие одноклассники или коллеги?' },
      { id: 'orig-108-2', text: 'Если бы вы могли подслушать один разговор из истории, что бы это было?' },
      { id: 'orig-108-3', text: 'Что бы вы сделали, если бы ваш партнёр предложил пригласить третьего?' },
    ],
  },
  {
    cardId: 'orig-109',
    label: '№ 109',
    questions: [
      { id: 'orig-109-1', text: 'Как лучше всего сделать вид, что вы внимательно слушаете, хотя давно отключились?' },
      { id: 'orig-109-2', text: 'Какой предмет одежды человечество должно срочно сжечь и забыть?' },
      { id: 'orig-109-3', text: 'О каком своём секрете вы расскажете только под страхом пыток щекоткой?' },
    ],
  },
  {
    cardId: 'orig-110',
    label: '№ 110',
    questions: [
      { id: 'orig-110-1', text: 'Что вы сделаете в первую очередь, если завтра отменят интернет навсегда?' },
      { id: 'orig-110-2', text: 'Каким персонажем мультфильма вы бы точно переспали, если бы он был реальным?' },
      { id: 'orig-110-3', text: 'Какое правило этикета вы нарушаете с особым удовольствием?' },
    ],
  },
  {
    cardId: 'orig-111',
    label: '№ 111',
    questions: [
      { id: 'orig-111-1', text: 'Какой талант вы бы выбрали, если бы им можно было пользоваться только пьяным?' },
      { id: 'orig-111-2', text: 'Что для вас верный признак того, что человек врёт прямо в глаза?' },
      { id: 'orig-111-3', text: 'Какое сообщение бывшему вы так и не решились отправить?' },
    ],
  },
  {
    cardId: 'orig-112',
    label: '№ 112',
    questions: [
      { id: 'orig-112-1', text: 'Назовите самую странную вещь, из-за которой вы когда-либо плакали?' },
      { id: 'orig-112-2', text: 'Как бы вы выживали на необитаемом острове, имея только скотч и смартфон без связи?' },
      { id: 'orig-112-3', text: 'Что вы считаете изменой, хотя большинство людей так не думает?' },
    ],
  },
  {
    cardId: 'orig-113',
    label: '№ 113',
    questions: [
      { id: 'orig-113-1', text: 'Какой предмет из прошлого века вы бы вернули в повседневную моду?' },
      { id: 'orig-113-2', text: 'За какую выходку вас могли бы навсегда забанить в приличном ресторане?' },
      { id: 'orig-113-3', text: 'Какая часть прелюдии, по-вашему, преступно недооценена?' },
    ],
  },
  {
    cardId: 'orig-114',
    label: '№ 114',
    questions: [
      { id: 'orig-114-1', text: 'Какую фразу вы мечтаете услышать от врача, но боитесь услышать от партнёра?' },
      { id: 'orig-114-2', text: 'Что вы делаете, чтобы выглядеть умнее, чем вы есть в данный момент?' },
      { id: 'orig-114-3', text: 'Если бы вам разрешили безнаказанно разыграть весь город, что бы вы устроили?' },
    ],
  },
];

export const ORIGINAL_CARDS_EN: AuthenticCard[] = [
  // --- 10 authentic box cards ---
  {
    cardId: 'orig-1',
    questions: [
      { id: 'orig-1-1', text: 'What is the best way to ignore an annoying person?' },
      { id: 'orig-1-2', text: 'If you were a sound, which sound would you be?' },
      { id: 'orig-1-3', text: 'What is your biggest regret in your intimate life?' },
    ],
  },
  {
    cardId: 'orig-2',
    questions: [
      { id: 'orig-2-1', text: 'What kind of grandparent would you be?' },
      { id: 'orig-2-2', text: 'What is the best part about living abroad?' },
      { id: 'orig-2-3', text: 'What is your number-one secret fantasy?' },
    ],
  },
  {
    cardId: 'orig-18',
    label: '#18',
    questions: [
      { id: 'orig-18-1', text: 'What is the most ridiculous reason to break up with someone?' },
      { id: 'orig-18-2', text: 'Who or what would you want to be reincarnated as?' },
      { id: 'orig-18-3', text: 'How do you dodge getting sick right after the first symptoms hit?' },
    ],
  },
  {
    cardId: 'orig-n1',
    label: '#1',
    questions: [
      { id: 'orig-n1-1', text: 'What single adjective best describes your very first time?' },
      { id: 'orig-n1-2', text: 'What is the dumbest human invention in history?' },
      { id: 'orig-n1-3', text: 'Which part of your daily life would you put on permanent autopilot?' },
    ],
  },
  {
    cardId: 'orig-4',
    questions: [
      { id: 'orig-4-1', text: 'What would your famous last words be?' },
      { id: 'orig-4-2', text: 'What do you intentionally do just to push other people’s buttons?' },
      { id: 'orig-4-3', text: 'What makes a place truly feel “like home” to you?' },
    ],
  },
  {
    cardId: 'orig-n3',
    label: '#3',
    questions: [
      { id: 'orig-n3-1', text: 'What would you change about yourself to feel sexier?' },
      { id: 'orig-n3-2', text: 'Which personal failure are you secretly proudest of?' },
      { id: 'orig-n3-3', text: 'Name a wildly memorable way to go out that makes every front page.' },
    ],
  },
  {
    cardId: 'orig-64',
    label: '#64',
    questions: [
      { id: 'orig-64-1', text: 'What quality makes you genuinely one of a kind?' },
      { id: 'orig-64-2', text: 'What comfort food instantly rescues a terrible day?' },
      { id: 'orig-64-3', text: 'What is the very first thing you do right after intimacy?' },
    ],
  },
  {
    cardId: 'orig-62',
    label: '#62',
    questions: [
      { id: 'orig-62-1', text: 'Which TV game show could you effortlessly win?' },
      { id: 'orig-62-2', text: 'What was your biggest childhood fear?' },
      { id: 'orig-62-3', text: 'If your partner suggested tying you up, what would you agree to?' },
    ],
  },
  {
    cardId: 'orig-45',
    label: '#45',
    questions: [
      { id: 'orig-45-1', text: 'What is your number-one rule for staying in shape?' },
      { id: 'orig-45-2', text: 'Which personal victory are you proudest of?' },
      { id: 'orig-45-3', text: 'What unexpected line would you put in your will?' },
    ],
  },
  {
    cardId: 'orig-10',
    questions: [
      { id: 'orig-10-1', text: 'What moment would make you say: “Yep, life was a success”?' },
      { id: 'orig-10-2', text: 'What is the ultimate way to wake up someone who annoys you?' },
      { id: 'orig-10-3', text: 'What word or phrase would you tattoo on your backside?' },
    ],
  },

  // --- 20 user-provided cards (#65 – #84) ---
  {
    cardId: 'orig-65',
    label: '#65',
    questions: [
      { id: 'orig-65-1', text: 'What is the strangest thing you have ever bought?' },
      { id: 'orig-65-2', text: 'What would get you kicked straight out of heaven?' },
      { id: 'orig-65-3', text: 'What compliment do you secretly dream of hearing in bed?' },
    ],
  },
  {
    cardId: 'orig-66',
    label: '#66',
    questions: [
      { id: 'orig-66-1', text: 'What lie do you tell yourself most often?' },
      { id: 'orig-66-2', text: 'Which animal would you absolutely refuse to swap bodies with?' },
      { id: 'orig-66-3', text: 'What is the most absurd reason that would make you cancel a date?' },
    ],
  },
  {
    cardId: 'orig-67',
    label: '#67',
    questions: [
      { id: 'orig-67-1', text: 'What is your most completely useless talent?' },
      { id: 'orig-67-2', text: 'What is the very first thing you would do if you turned invisible for 24 hours?' },
      { id: 'orig-67-3', text: 'What secret about your love life will you never tell your parents?' },
    ],
  },
  {
    cardId: 'orig-68',
    label: '#68',
    questions: [
      { id: 'orig-68-1', text: 'Which celebrity would you invite to dinner just to ruin their evening?' },
      { id: 'orig-68-2', text: 'What is the dumbest crime you could accidentally commit?' },
      { id: 'orig-68-3', text: 'What is the weirdest thing you have ever done to get laid?' },
    ],
  },
  {
    cardId: 'orig-69',
    label: '#69',
    questions: [
      { id: 'orig-69-1', text: 'What odd habit do you carefully hide from everyone else?' },
      { id: 'orig-69-2', text: 'If your life were a reality TV show, what would it be called?' },
      { id: 'orig-69-3', text: 'Who in this room would you agree to spend a night with on a desert island?' },
    ],
  },
  {
    cardId: 'orig-70',
    label: '#70',
    questions: [
      { id: 'orig-70-1', text: 'What is the most ridiculous thing you did just to impress someone?' },
      { id: 'orig-70-2', text: 'What single law would you pass if you became dictator for one day?' },
      { id: 'orig-70-3', text: 'Which part of your body do you consider the most attractive?' },
    ],
  },
  {
    cardId: 'orig-71',
    label: '#71',
    questions: [
      { id: 'orig-71-1', text: 'What purchase are you still desperately trying to justify?' },
      { id: 'orig-71-2', text: 'What would you name your own cult?' },
      { id: 'orig-71-3', text: 'What unexpected intimate experience would you love to try?' },
    ],
  },
  {
    cardId: 'orig-72',
    label: '#72',
    questions: [
      { id: 'orig-72-1', text: 'What is the weirdest thing that instantly makes you jealous?' },
      { id: 'orig-72-2', text: 'Which historical figure would you immediately block on social media?' },
      { id: 'orig-72-3', text: 'What question about your sex life do you dread being asked?' },
    ],
  },
  {
    cardId: 'orig-73',
    label: '#73',
    questions: [
      { id: 'orig-73-1', text: 'Which photo of yourself would you never show a future employer?' },
      { id: 'orig-73-2', text: 'What would you do if you woke up in your boss’s body?' },
      { id: 'orig-73-3', text: 'What is the strangest fetish you have ever heard of or encountered?' },
    ],
  },
  {
    cardId: 'orig-74',
    label: '#74',
    questions: [
      { id: 'orig-74-1', text: 'What phrase do you say most often when you are lying?' },
      { id: 'orig-74-2', text: 'What job would you only take for an obscene amount of money?' },
      { id: 'orig-74-3', text: 'What is the most shameful thing you did when you thought nobody was watching?' },
    ],
  },
  {
    cardId: 'orig-75',
    label: '#75',
    questions: [
      { id: 'orig-75-1', text: 'What is the most ridiculous rumor you could start about yourself?' },
      { id: 'orig-75-2', text: 'If you had to wear one costume for the rest of your life, what would it be?' },
      { id: 'orig-75-3', text: 'What relationship experiment have you never dared to suggest?' },
    ],
  },
  {
    cardId: 'orig-76',
    label: '#76',
    questions: [
      { id: 'orig-76-1', text: 'What would you steal if you knew with 100% certainty you wouldn’t be caught?' },
      { id: 'orig-76-2', text: 'What is the most absurd business you could realistically launch?' },
      { id: 'orig-76-3', text: 'Which celebrity would you still date even knowing it would end in disaster?' },
    ],
  },
  {
    cardId: 'orig-77',
    label: '#77',
    questions: [
      { id: 'orig-77-1', text: 'What is your biggest unapologetic guilty pleasure?' },
      { id: 'orig-77-2', text: 'What would you do if you became president of another country for one day?' },
      { id: 'orig-77-3', text: 'What is the most awkward moment that ever happened to you during intimacy?' },
    ],
  },
  {
    cardId: 'orig-78',
    label: '#78',
    questions: [
      { id: 'orig-78-1', text: 'What is your weirdest dealbreaker when choosing a partner?' },
      { id: 'orig-78-2', text: 'What one thing would you ban humanity from ever using again?' },
      { id: 'orig-78-3', text: 'What will you never admit to any of your exes?' },
    ],
  },
  {
    cardId: 'orig-79',
    label: '#79',
    questions: [
      { id: 'orig-79-1', text: 'What past stunt still makes you slightly embarrassed today?' },
      { id: 'orig-79-2', text: 'What is the most absurd conspiracy theory you could invent right now?' },
      { id: 'orig-79-3', text: 'What inappropriate thought have you caught yourself almost saying out loud?' },
    ],
  },
  {
    cardId: 'orig-80',
    label: '#80',
    questions: [
      { id: 'orig-80-1', text: 'What bizarre reason would convince you to legally change your name?' },
      { id: 'orig-80-2', text: 'Which celebrity would you pick as your getaway partner for a bank heist?' },
      { id: 'orig-80-3', text: 'What is the most unexpected spot that turns out to be great for kissing?' },
    ],
  },
  {
    cardId: 'orig-81',
    label: '#81',
    questions: [
      { id: 'orig-81-1', text: 'Which personality trait of yours would you turn into a paid subscription?' },
      { id: 'orig-81-2', text: 'If your thoughts aired on a loudspeaker, which situation would ruin you instantly?' },
      { id: 'orig-81-3', text: 'What do you find most attractive about someone with no clothes on?' },
    ],
  },
  {
    cardId: 'orig-82',
    label: '#82',
    questions: [
      { id: 'orig-82-1', text: 'What dumb decision turned out to be one of the best choices of your life?' },
      { id: 'orig-82-2', text: 'Which object in your home could tell the most incriminating story about you?' },
      { id: 'orig-82-3', text: 'What secret skill would turn you into the ultimate lover?' },
    ],
  },
  {
    cardId: 'orig-83',
    label: '#83',
    questions: [
      { id: 'orig-83-1', text: 'What epitaph would you put on your tombstone just to make people laugh?' },
      { id: 'orig-83-2', text: 'What is the weirdest stunt you would pull off for a million dollars?' },
      { id: 'orig-83-3', text: 'What one question would you ask someone before spending the night together?' },
    ],
  },
  {
    cardId: 'orig-84',
    label: '#84',
    questions: [
      { id: 'orig-84-1', text: 'What is the most ridiculous excuse you ever used to bail on plans?' },
      { id: 'orig-84-2', text: 'If your new name were the last dish you ate, what would people call you?' },
      { id: 'orig-84-3', text: 'What do you do while flirting that looks completely ridiculous?' },
    ],
  },

  // --- 30 newly crafted box-style cards (#85 – #114) ---
  {
    cardId: 'orig-85',
    label: '#85',
    questions: [
      { id: 'orig-85-1', text: 'What is the fastest way to ruin a first date in under a minute?' },
      { id: 'orig-85-2', text: 'What scent would you absolutely refuse to smell like forever?' },
      { id: 'orig-85-3', text: 'How much money would it take for you to do a spicy photoshoot?' },
    ],
  },
  {
    cardId: 'orig-86',
    label: '#86',
    questions: [
      { id: 'orig-86-1', text: 'What kind of neighbor would you become if you stopped holding back?' },
      { id: 'orig-86-2', text: 'What track absolutely must play at your funeral?' },
      { id: 'orig-86-3', text: 'Which song is guaranteed to kill a romantic mood immediately?' },
    ],
  },
  {
    cardId: 'orig-87',
    label: '#87',
    questions: [
      { id: 'orig-87-1', text: 'Where do you pretend to be a competent adult while having zero clue?' },
      { id: 'orig-87-2', text: 'What item would you bury in a time capsule just to confuse future humans?' },
      { id: 'orig-87-3', text: 'What safe word would fit your personality best?' },
    ],
  },
  {
    cardId: 'orig-88',
    label: '#88',
    questions: [
      { id: 'orig-88-1', text: 'What single word best sums up your love life this year?' },
      { id: 'orig-88-2', text: 'What tiny thing instantly turns an ordinary day into a celebration?' },
      { id: 'orig-88-3', text: 'Which body part would you trade for a superpower, and which power?' },
    ],
  },
  {
    cardId: 'orig-89',
    label: '#89',
    questions: [
      { id: 'orig-89-1', text: 'What is the politest way to kick out guests who refuse to leave?' },
      { id: 'orig-89-2', text: 'Judging by your habits, who were you definitely in a past life?' },
      { id: 'orig-89-3', text: 'What would you forgive in someone ridiculously hot, but never in anyone else?' },
    ],
  },
  {
    cardId: 'orig-90',
    label: '#90',
    questions: [
      { id: 'orig-90-1', text: 'What moment made you realize you were officially a grown-up?' },
      { id: 'orig-90-2', text: 'What is the pettiest reason you could actually get into a fistfight?' },
      { id: 'orig-90-3', text: 'What is the wildest location where you would secretly love to hook up?' },
    ],
  },
  {
    cardId: 'orig-91',
    label: '#91',
    questions: [
      { id: 'orig-91-1', text: 'What advice would you whisper to yourself one minute before your most embarrassing day?' },
      { id: 'orig-91-2', text: 'Which household appliance best describes your personality?' },
      { id: 'orig-91-3', text: 'What do you do when you notice someone shamelessly flirting with your partner?' },
    ],
  },
  {
    cardId: 'orig-92',
    label: '#92',
    questions: [
      { id: 'orig-92-1', text: 'What one thing is missing right now for you to be completely happy?' },
      { id: 'orig-92-2', text: 'How would you explain to aliens why humans pay money to lift heavy metal?' },
      { id: 'orig-92-3', text: 'What unexpectedly turns you on even though it sounds totally unromantic?' },
    ],
  },
  {
    cardId: 'orig-93',
    label: '#93',
    questions: [
      { id: 'orig-93-1', text: 'What first word should kick off the ultimate Sunday morning?' },
      { id: 'orig-93-2', text: 'What ridiculous bet would you accept even knowing you will lose?' },
      { id: 'orig-93-3', text: 'Which flaw of yours somehow makes people like you even more?' },
    ],
  },
  {
    cardId: 'orig-94',
    label: '#94',
    questions: [
      { id: 'orig-94-1', text: 'What five-minute chore do you procrastinate on like it is a marathon?' },
      { id: 'orig-94-2', text: 'If you got a button to erase one single memory forever, what vanishes?' },
      { id: 'orig-94-3', text: 'What compliment from a stranger would both flatter and terrify you?' },
    ],
  },
  {
    cardId: 'orig-95',
    label: '#95',
    questions: [
      { id: 'orig-95-1', text: 'How can you instantly spot someone you should never go on vacation with?' },
      { id: 'orig-95-2', text: 'What song would you blast while robbing a jewelry store?' },
      { id: 'orig-95-3', text: 'What goes through your head when intimacy turns out way worse than expected?' },
    ],
  },
  {
    cardId: 'orig-96',
    label: '#96',
    questions: [
      { id: 'orig-96-1', text: 'What is the very first thing you delete from your phone before handing it over?' },
      { id: 'orig-96-2', text: 'Which fictional villain could you become if you weren’t too lazy?' },
      { id: 'orig-96-3', text: 'What tiny gesture makes you fall for someone on the spot?' },
    ],
  },
  {
    cardId: 'orig-97',
    label: '#97',
    questions: [
      { id: 'orig-97-1', text: 'What is the surest way to start an argument at a family dinner?' },
      { id: 'orig-97-2', text: 'If you could hire a clone one day a week, where would you send them?' },
      { id: 'orig-97-3', text: 'What sentence should nobody ever say right after a climax?' },
    ],
  },
  {
    cardId: 'orig-98',
    label: '#98',
    questions: [
      { id: 'orig-98-1', text: 'Which school skill would actually save you in a zombie apocalypse?' },
      { id: 'orig-98-2', text: 'What are you secretly proud of because saying it out loud sounds unhinged?' },
      { id: 'orig-98-3', text: 'What would you trade right now for a world-class back massage?' },
    ],
  },
  {
    cardId: 'orig-99',
    label: '#99',
    questions: [
      { id: 'orig-99-1', text: 'What kind of boss would you be if you inherited a huge corporation?' },
      { id: 'orig-99-2', text: 'What is the most bizarre souvenir you ever bought or received?' },
      { id: 'orig-99-3', text: 'What would make you sneak out of someone’s apartment in the middle of the night?' },
    ],
  },
  {
    cardId: 'orig-100',
    label: '#100',
    questions: [
      { id: 'orig-100-1', text: 'Which superpower would you use purely out of extreme laziness?' },
      { id: 'orig-100-2', text: 'What do people constantly misjudge about you on a first meeting?' },
      { id: 'orig-100-3', text: 'What would an adult parody movie based on your life be titled?' },
    ],
  },
  {
    cardId: 'orig-101',
    label: '#101',
    questions: [
      { id: 'orig-101-1', text: 'What are you suspiciously good at without ever being trained?' },
      { id: 'orig-101-2', text: 'What entrance theme song should play every time you walk into a room?' },
      { id: 'orig-101-3', text: 'At what exact moment does someone officially cross into “old”?' },
    ],
  },
  {
    cardId: 'orig-102',
    label: '#102',
    questions: [
      { id: 'orig-102-1', text: 'What is the clearest sign that a party has officially gone off the rails?' },
      { id: 'orig-102-2', text: 'If you had to spend a year missing one sense, which one goes?' },
      { id: 'orig-102-3', text: 'What could you whisper in someone’s ear to leave them completely speechless?' },
    ],
  },
  {
    cardId: 'orig-103',
    label: '#103',
    questions: [
      { id: 'orig-103-1', text: 'What tiny human habit instantly sends your blood pressure through the roof?' },
      { id: 'orig-103-2', text: 'How would you burn through a million dollars if you only had three hours?' },
      { id: 'orig-103-3', text: 'Which roleplay outfit would make it impossible for you to stop laughing?' },
    ],
  },
  {
    cardId: 'orig-104',
    label: '#104',
    questions: [
      { id: 'orig-104-1', text: 'Which job would you get fired from within the first ten minutes?' },
      { id: 'orig-104-2', text: 'You have 30 seconds to evacuate your home — what weird thing do you grab?' },
      { id: 'orig-104-3', text: 'What house rule would you set for your ideal date night?' },
    ],
  },
  {
    cardId: 'orig-105',
    label: '#105',
    questions: [
      { id: 'orig-105-1', text: 'What lie do you tell yourself to justify a midnight fridge raid?' },
      { id: 'orig-105-2', text: 'Which animal could seamlessly replace you on work video calls?' },
      { id: 'orig-105-3', text: 'What is the boldest move you ever pulled to seduce someone?' },
    ],
  },
  {
    cardId: 'orig-106',
    label: '#106',
    questions: [
      { id: 'orig-106-1', text: 'What single offense gets someone permanently cut from your friend list?' },
      { id: 'orig-106-2', text: 'What completely pointless breaking news ticker would you broadcast worldwide?' },
      { id: 'orig-106-3', text: 'What could you spot in someone’s bedroom that makes you turn around and leave?' },
    ],
  },
  {
    cardId: 'orig-107',
    label: '#107',
    questions: [
      { id: 'orig-107-1', text: 'What terrible internet life hack did you actually test on yourself?' },
      { id: 'orig-107-2', text: 'What holiday would you invent to replace Mondays forever?' },
      { id: 'orig-107-3', text: 'Which dish best describes your kissing style?' },
    ],
  },
  {
    cardId: 'orig-108',
    label: '#108',
    questions: [
      { id: 'orig-108-1', text: 'What stunt will your old classmates or coworkers definitely remember you for?' },
      { id: 'orig-108-2', text: 'If you could eavesdrop on one conversation in history, which would you pick?' },
      { id: 'orig-108-3', text: 'How would you react if your partner suggested inviting a third person?' },
    ],
  },
  {
    cardId: 'orig-109',
    label: '#109',
    questions: [
      { id: 'orig-109-1', text: 'What is the best trick for looking deeply engaged while totally zoning out?' },
      { id: 'orig-109-2', text: 'Which piece of clothing should humanity permanently erase from existence?' },
      { id: 'orig-109-3', text: 'What secret would you only confess under relentless tickle torture?' },
    ],
  },
  {
    cardId: 'orig-110',
    label: '#110',
    questions: [
      { id: 'orig-110-1', text: 'What is the very first thing you do if the internet vanishes forever tomorrow?' },
      { id: 'orig-110-2', text: 'Which cartoon character would you shamelessly hook up with if they were real?' },
      { id: 'orig-110-3', text: 'Which etiquette rule do you break with genuine joy?' },
    ],
  },
  {
    cardId: 'orig-111',
    label: '#111',
    questions: [
      { id: 'orig-111-1', text: 'What talent would you pick if it only worked while tipsy?' },
      { id: 'orig-111-2', text: 'What is your dead giveaway that someone is lying straight to your face?' },
      { id: 'orig-111-3', text: 'What text to an ex did you type out and never quite hit send on?' },
    ],
  },
  {
    cardId: 'orig-112',
    label: '#112',
    questions: [
      { id: 'orig-112-1', text: 'What is the weirdest thing that has ever actually made you cry?' },
      { id: 'orig-112-2', text: 'How do you survive a desert island with only duct tape and an offline phone?' },
      { id: 'orig-112-3', text: 'What counts as cheating to you even though most people disagree?' },
    ],
  },
  {
    cardId: 'orig-113',
    label: '#113',
    questions: [
      { id: 'orig-113-1', text: 'Which item from last century would you bring back into everyday fashion?' },
      { id: 'orig-113-2', text: 'What stunt would earn you a lifetime ban from a fancy restaurant?' },
      { id: 'orig-113-3', text: 'Which part of foreplay do you think is criminally underrated?' },
    ],
  },
  {
    cardId: 'orig-114',
    label: '#114',
    questions: [
      { id: 'orig-114-1', text: 'What phrase is great to hear from a doctor, but terrifying from a lover?' },
      { id: 'orig-114-2', text: 'What is your go-to trick for looking smarter than you feel in the moment?' },
      { id: 'orig-114-3', text: 'If you could prank your entire city without consequences, what would you stage?' },
    ],
  },
];
