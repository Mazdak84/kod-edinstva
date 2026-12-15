/* ==========================================================================
   Код единства — логика
   Данные, фильтры, конструктор кода, тест. Без библиотек.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Данные: языковые семьи ---------- */

  const FAMILIES = [
    { id: "ie", name: "Индоевропейская", note: "славянские, иранские, армянский", color: "#c0522c" },
    { id: "tr", name: "Тюркская", note: "от Волги до Алтая и Якутии", color: "#a8712a" },
    { id: "mn", name: "Монгольская", note: "бурятский, калмыцкий", color: "#7d7a24" },
    { id: "ur", name: "Уральская", note: "финно-угорские и самодийские", color: "#2f6f5c" },
    { id: "nc", name: "Нахско-дагестанская", note: "языки Кавказа", color: "#2b5f8a" },
    { id: "tm", name: "Тунгусо-маньчжурская", note: "эвенкийский, нанайский", color: "#6b4c8a" },
    { id: "ck", name: "Чукотско-камчатская", note: "чукотский, корякский", color: "#8f3f5e" }
  ];

  /* ---------- Данные: народы ---------- */

  const PEOPLES = [
    { name: "Русские", fam: "ie", lang: "русский", region: "все регионы России",
      code: { t: "Масленица", d: "Проводы зимы: блины, ярмарка, чучело. Праздник, который знают в каждом регионе." } },
    { name: "Осетины", fam: "ie", lang: "осетинский", region: "Северная Осетия — Алания",
      code: { t: "Джеоргуыба", d: "Осенний праздник в честь Уастырджи. На праздничный стол ставят три осетинских пирога." } },
    { name: "Армяне", fam: "ie", lang: "армянский", region: "Россия · Армения",
      code: { t: "Дудук", d: "Инструмент из абрикосового дерева. Рядом — хачкар, каменный крест с узором." } },
    { name: "Таджики", fam: "ie", lang: "таджикский", region: "Таджикистан · Россия",
      code: { t: "Навруз", d: "Праздник весеннего равноденствия. Сумаляк варят всей махаллёй, ночь напролёт." } },
    { name: "Татары", fam: "tr", lang: "татарский", region: "Татарстан",
      code: { t: "Сабантуй", d: "Праздник плуга: борьба на кушаках, скачки, чак-чак к чаю." } },
    { name: "Башкиры", fam: "tr", lang: "башкирский", region: "Башкортостан",
      code: { t: "Курай", d: "Традиционная продольная флейта. Курай делают, в частности, из полого стебля растения с таким же названием." } },
    { name: "Якуты", fam: "tr", lang: "якутский (саха)", region: "Республика Саха (Якутия)",
      code: { t: "Ысыах", d: "Праздник лета и кумыса. Хомус — варган, олонхо — эпос на много вечеров." } },
    { name: "Тувинцы", fam: "tr", lang: "тувинский", region: "Республика Тыва",
      code: { t: "Хоомей", d: "Горловое пение: один человек звучит как два. Игил — струнный, с конским волосом." } },
    { name: "Буряты", fam: "mn", lang: "бурятский", region: "Республика Бурятия",
      code: { t: "Сагаалган", d: "Белый месяц — Новый год по лунному календарю. Буузы и ёхор, круговой танец." } },
    { name: "Калмыки", fam: "mn", lang: "калмыцкий", region: "Республика Калмыкия",
      code: { t: "Цаган Сар", d: "Белый месяц весны. Борцоки — обрядовое печенье, домбра — две струны." } },
    { name: "Удмурты", fam: "ur", lang: "удмуртский", region: "Удмуртская Республика",
      code: { t: "Гербер", d: "Летний праздник после сева. Перепечи — открытые пирожки с начинкой." } },
    { name: "Марийцы", fam: "ur", lang: "марийский", region: "Республика Марий Эл",
      code: { t: "Пеледыш пайрем", d: "Праздник цветов: песни, хороводы, национальный костюм с монетами." } },
    { name: "Ханты", fam: "ur", lang: "хантыйский", region: "Ханты-Мансийский АО",
      code: { t: "Медвежий праздник", d: "Обрядовый праздник обских угров. Узоры на берёсте — как письмо без букв." } },
    { name: "Ненцы", fam: "ur", lang: "ненецкий", region: "Ямало-Ненецкий АО",
      code: { t: "Оленеводство", d: "Чум, упряжка, каслание по тундре. Календарь здесь измеряют перекочёвками." } },
    { name: "Даргинцы", fam: "nc", lang: "даргинский", region: "Республика Дагестан",
      code: { t: "Кубачи", d: "Аул ювелиров: серебро с чернью, кинжалы и женские украшения — ручная работа." } },
    { name: "Лакцы", fam: "nc", lang: "лакский", region: "Республика Дагестан",
      code: { t: "Балхар", d: "Керамика аула Балхар: посуду лепят руками, без гончарного круга, и расписывают." } },
    { name: "Чеченцы", fam: "nc", lang: "чеченский", region: "Чеченская Республика",
      code: { t: "Каменные башни", d: "Вайнахские башни — жилые и боевые. Строили без раствора, на сухую кладку." } },
    { name: "Эвенки", fam: "tm", lang: "эвенкийский", region: "от Байкала до Амура",
      code: { t: "Кочевая тропа", d: "Оленевод и охотник: стойбище, камусная обувь, бисерный орнамент." } },
    { name: "Нанайцы", fam: "tm", lang: "нанайский", region: "Хабаровский край",
      code: { t: "Рыбья кожа", d: "Халаты и обувь из рыбьей кожи, орнамент в виде спирали и волны." } },
    { name: "Чукчи", fam: "ck", lang: "чукотский", region: "Чукотский АО",
      code: { t: "Кость и яранга", d: "Морзверобойный промысел и резьба по кости: фигурки из клыка моржа." } }
  ];

  const EXHIBITS = {
    "Русские": { file: "blini", label: "Блины к Масленице" },
    "Осетины": { file: "ossetian-pies", label: "Осетинские пироги к празднику" },
    "Армяне": { file: "duduk", label: "Дудук из абрикосового дерева" },
    "Таджики": { file: "sumalyak", label: "Сумаляк готовят в казане" },
    "Татары": { file: "sabantuy", label: "Борьба на поясах на Сабантуе" },
    "Башкиры": { file: "kurai", label: "Традиционная флейта курай" },
    "Якуты": { file: "khomus", label: "Хомус, якутский варган" },
    "Тувинцы": { file: "igil", label: "Игил, тувинский струнный инструмент" },
    "Буряты": { file: "buuzy", label: "Бурятская бууза" },
    "Калмыки": { file: "bortsoki", label: "Борцоки к празднику Цаган Сар" },
    "Удмурты": { file: "perepechi", label: "Перепечи с открытой начинкой" },
    "Марийцы": { file: "meadow-flowers", label: "Цветы к празднику Пеледыш пайрем" },
    "Ханты": { file: "birch", label: "Короб из берёсты с узором" },
    "Ненцы": { file: "chum", label: "Чум и нарты" },
    "Даргинцы": { file: "kubachi-silver", label: "Кубачинское серебро с чернью" },
    "Лакцы": { file: "pottery", label: "Расписной сосуд из Балхара" },
    "Чеченцы": { file: "tower", label: "Каменная башня" },
    "Эвенки": { file: "evenki-boots", label: "Обувь из камуса" },
    "Нанайцы": { file: "robe", label: "Халат из рыбьей кожи" },
    "Чукчи": { file: "walrus-carving", label: "Резная фигурка моржа из кости" }
  };

  /* ---------- Конструктор ---------- */

  const BUILDER = [
    { key: "prazdnik", label: "Праздник", items: ["Сабантуй", "Сагаалган", "Навруз", "Ысыах", "Джеоргуыба", "Пеледыш пайрем", "Цаган Сар", "Масленица"] },
    { key: "remeslo", label: "Ремесло", items: ["Кубачинское серебро", "Балхарская керамика", "Чукотская кость", "Хантыйская берёста", "Нанайский орнамент", "Каменная башня"] },
    { key: "muzyka", label: "Музыка", items: ["Курай", "Хомус", "Хоомей", "Дудук", "Домбра", "Игил", "Морин хуур", "Балалайка"] },
    { key: "ugoshenie", label: "Угощение", items: ["Чак-чак", "Буузы", "Перепечи", "Борцоки", "Осетинские пироги", "Блины"] }
  ];

  /* ---------- Тест ---------- */

  const QUIZ = [
    { q: "К какой семье относится татарский язык?", a: "Тюркская", o: ["Индоевропейская", "Тюркская", "Уральская"] },
    { q: "А удмуртский?", a: "Уральская", o: ["Уральская", "Монгольская", "Нахско-дагестанская"] },
    { q: "Бурятский язык — это…", a: "Монгольская", o: ["Тюркская", "Монгольская", "Тунгусо-маньчжурская"] },
    { q: "К какой семье относится осетинский язык?", a: "Индоевропейская", o: ["Нахско-дагестанская", "Индоевропейская", "Уральская"] },
    { q: "Чукотский язык входит в семью…", a: "Чукотско-камчатская", o: ["Тунгусо-маньчжурская", "Чукотско-камчатская", "Монгольская"] },
    { q: "Нанайский язык — из семьи…", a: "Тунгусо-маньчжурская", o: ["Тунгусо-маньчжурская", "Уральская", "Тюркская"] },
    { q: "Даргинский язык относится к…", a: "Нахско-дагестанская", o: ["Индоевропейская", "Нахско-дагестанская", "Монгольская"] }
  ];

  /* ---------- Утилиты ---------- */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const famById = (id) => FAMILIES.find((f) => f.id === id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Состояние ---------- */

  const state = { family: null, query: "" };

  /* ---------- Печатающийся код ---------- */

  const CODE_TEXT = [
    "const народы = [",
    "  { имя: 'русские',  семья: 'индоевропейская' },",
    "  { имя: 'татары',   семья: 'тюркская' },",
    "  { имя: 'буряты',   семья: 'монгольская' },",
    "  { имя: 'ненцы',    семья: 'уральская' },",
    "  { имя: 'даргинцы', семья: 'нахско-дагестанская' },",
    "];",
    "",
    "народы.map(код).reduce(соединить);",
    "// → «КОД ЕДИНСТВА»"
  ].join("\n");

  function typeCode() {
    const el = $("#typed");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = CODE_TEXT; return; }
    let i = 0;
    (function tick() {
      el.textContent = CODE_TEXT.slice(0, i);
      i += 1;
      if (i <= CODE_TEXT.length) {
        setTimeout(tick, CODE_TEXT[i - 1] === "\n" ? 90 : 14);
      }
    })();
  }

  /* ---------- Счётчики ---------- */

  function counters() {
    const map = [
      ["#stat-peoples", PEOPLES.length],
      ["#stat-families", FAMILIES.length],
      ["#stat-regions", new Set(PEOPLES.map((p) => p.region)).size]
    ];
    map.forEach(([sel, target]) => {
      const el = $(sel);
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = target; return; }
      let n = 0;
      const step = Math.max(1, Math.round(target / 22));
      (function run() {
        n = Math.min(target, n + step);
        el.textContent = n;
        if (n < target) requestAnimationFrame(() => setTimeout(run, 24));
      })();
    });
  }

  /* ---------- Семьи ---------- */

  function renderFamilies() {
    const grid = $("#families-grid");
    if (!grid) return;
    grid.innerHTML = FAMILIES.map((f, i) => {
      const count = PEOPLES.filter((p) => p.fam === f.id).length;
      return '<button class="family" type="button" data-fam="' + f.id + '" ' +
        'aria-pressed="false" style="--fam-color:' + f.color + '">' +
        '<span class="family__dot"></span>' +
        '<span class="family__num">' + String(i + 1).padStart(2, "0") + " · " + count + " " + plural(count, "народ", "народа", "народов") + "</span>" +
        '<span class="family__name">' + esc(f.name) + "</span>" +
        '<span class="family__meta">' + esc(f.note) + "</span>" +
        "</button>";
    }).join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fam]");
      if (!btn) return;
      const id = btn.dataset.fam;
      state.family = state.family === id ? null : id;
      syncFamilyButtons();
      renderPeoples();
      renderChips();
      const target = $("#peoples");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }

  function syncFamilyButtons() {
    document.querySelectorAll(".family").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.fam === state.family));
    });
    const hint = $("#families-hint");
    if (hint) {
      const f = famById(state.family);
      hint.textContent = f
        ? "Выбрана ветвь: " + f.name + ". Нажмите ещё раз, чтобы снять фильтр."
        : "Нажмите на ветвь, чтобы отфильтровать народы. Повторное нажатие снимает фильтр.";
    }
  }

  /* ---------- Чипы ---------- */

  function renderChips() {
    const box = $("#chips");
    if (!box) return;
    const all = [{ id: null, name: "Все" }, ...FAMILIES.map((f) => ({ id: f.id, name: f.name }))];
    box.innerHTML = all.map((f) =>
      '<button class="chip" type="button" data-chip="' + (f.id || "") + '" aria-pressed="' +
      String(state.family === f.id) + '">' + esc(f.name) + "</button>"
    ).join("");
  }

  /* ---------- Народы ---------- */

  function visiblePeoples() {
    const q = state.query.trim().toLowerCase();
    return PEOPLES.filter((p) => {
      if (state.family && p.fam !== state.family) return false;
      if (!q) return true;
      return [p.name, p.lang, p.region, p.code.t, p.code.d, EXHIBITS[p.name].label]
        .join(" ").toLowerCase().includes(q);
    });
  }

  function renderPeoples() {
    const grid = $("#peoples-grid");
    const countEl = $("#count");
    const empty = $("#empty");
    if (!grid) return;

    const list = visiblePeoples();
    grid.innerHTML = list.map((p, i) => {
      const f = famById(p.fam);
      const exhibit = EXHIBITS[p.name];
      const picture = '<figure class="person__figure"><img src="images/' + exhibit.file + '.webp" width="600" height="360" alt="" loading="lazy">' +
        '<figcaption>' + esc(exhibit.label) + '</figcaption></figure>';
      return '<article class="person" style="--fam-color:' + f.color + "; animation-delay:" + Math.min(i * 28, 420) + 'ms">' +
        '<h3 class="person__name">' + esc(p.name) + "</h3>" +
        '<p class="person__lang"><span>язык:</span> ' + esc(p.lang) + "</p>" +
        picture +
        '<p class="person__code"><b>' + esc(p.code.t) + "</b>" + esc(p.code.d) + "</p>" +
        '<div class="person__foot">' +
          '<span class="person__fam">' + esc(f.name) + "</span>" +
          '<span class="person__region">' + esc(p.region) + "</span>" +
        "</div>" +
        "</article>";
    }).join("");

    if (countEl) {
      countEl.textContent = list.length + " " + plural(list.length, "народ", "народа", "народов") +
        (state.family ? " · ветвь «" + famById(state.family).name + "»" : "");
    }
    if (empty) empty.hidden = list.length > 0;
  }

  /* ---------- Конструктор ---------- */

  function renderBuilder() {
    const box = $("#builder-controls");
    if (!box) return;
    box.innerHTML = BUILDER.map((cat, i) =>
      '<div class="field">' +
        '<label for="sel-' + cat.key + '">' + esc(cat.label) + "</label>" +
        '<select id="sel-' + cat.key + '" data-cat="' + i + '">' +
          cat.items.map((v) => "<option>" + esc(v) + "</option>").join("") +
        "</select>" +
      "</div>"
    ).join("");
    box.addEventListener("change", updateCode);
    updateCode();
  }

  function currentPicks() {
    return Array.from(document.querySelectorAll("#builder-controls select")).map((s) => s.value);
  }

  function hashOf(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 0xffff;
    return h.toString(16).toUpperCase().padStart(4, "0");
  }

  function updateCode() {
    const picks = currentPicks();
    const code = $("#builder-code");
    const joined = picks.join(" · ");
    const id = hashOf(joined);
    code.textContent = "Мой код единства № " + id + ". " + BUILDER.map((cat, i) =>
      cat.label + ": " + picks[i]
    ).join(". ");
    code.dataset.raw = joined;
    window.drawPostcard($("#postcard"), BUILDER.map((cat, i) => ({
      label: cat.label,
      value: picks[i]
    })), id);
  }

  function bindBuilder() {
    $("#builder-download").addEventListener("click", () => {
      const id = hashOf($("#builder-code").dataset.raw);
      const download = document.createElement("a");
      download.download = "kod-edinstva-" + id + ".png";
      download.href = $("#postcard").toDataURL("image/png");
      download.click();
      note("Открытка сохранена как PNG.");
    });

    const rnd = $("#builder-random");
    if (rnd) rnd.addEventListener("click", () => {
      document.querySelectorAll("#builder-controls select").forEach((s) => {
        s.selectedIndex = Math.floor(Math.random() * s.options.length);
      });
      updateCode();
      note("Собран случайный код — попробуйте ещё раз или измените элементы вручную.");
    });

    const copy = $("#builder-copy");
    if (copy) copy.addEventListener("click", async () => {
      const text = "Мой код единства: " + ($("#builder-code").dataset.raw || "");
      try {
        await navigator.clipboard.writeText(text);
        note("Код скопирован в буфер обмена.");
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          if (!document.execCommand("copy")) throw new Error("Copy unavailable");
          note("Код скопирован.");
        }
        catch (e) { note("Не удалось скопировать — выделите код вручную."); }
        document.body.removeChild(ta);
      }
    });

    $("#builder-print").addEventListener("click", () => {
      document.body.classList.add("print-postcard");
      window.print();
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("print-postcard"));
  }

  let noteTimer = null;
  function note(msg) {
    const el = $("#builder-note");
    if (!el) return;
    el.textContent = msg;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { el.textContent = ""; }, 4200);
  }

  /* ---------- Тест ---------- */

  const quiz = { i: 0, score: 0, answered: false, done: false };

  function renderQuiz() {
    const qEl = $("#quiz-q"), optsEl = $("#quiz-options"), stepEl = $("#quiz-step"),
      scoreEl = $("#quiz-score"), barEl = $("#quiz-progress"), fbEl = $("#quiz-feedback"),
      nextBtn = $("#quiz-next");
    if (!qEl) return;

    if (quiz.done) {
      const total = QUIZ.length;
      qEl.textContent = quiz.score + " из " + total + " — " +
        (quiz.score === total ? "это отличный результат" : quiz.score >= total - 2 ? "хороший результат" : "есть что повторить");
      optsEl.innerHTML = "";
      fbEl.textContent = "Вернитесь к карточкам, чтобы ещё раз сравнить языки разных семей.";
      stepEl.textContent = "Тест завершён";
      barEl.style.width = "100%";
      nextBtn.disabled = true;
      nextBtn.textContent = "Дальше";
      return;
    }

    const q = QUIZ[quiz.i];
    stepEl.textContent = "Вопрос " + (quiz.i + 1) + " из " + QUIZ.length;
    scoreEl.textContent = quiz.score + " " + plural(quiz.score, "верно", "верно", "верно");
    barEl.style.width = (quiz.i / QUIZ.length) * 100 + "%";
    qEl.textContent = q.q;
    fbEl.textContent = "";
    nextBtn.disabled = true;
    nextBtn.textContent = quiz.i === QUIZ.length - 1 ? "Результат" : "Дальше";
    quiz.answered = false;

    optsEl.innerHTML = q.o.map((o) =>
      '<button class="opt" type="button" data-opt="' + esc(o) + '">' + esc(o) + "</button>"
    ).join("");
  }

  function bindQuiz() {
    const optsEl = $("#quiz-options"), fbEl = $("#quiz-feedback"), nextBtn = $("#quiz-next");
    if (!optsEl) return;

    optsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt]");
      if (!btn || quiz.answered || quiz.done) return;
      quiz.answered = true;
      const q = QUIZ[quiz.i];
      const chosen = btn.dataset.opt;
      const right = chosen === q.a;
      if (right) quiz.score += 1;

      optsEl.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.opt === q.a) b.classList.add("is-right");
        else if (b === btn) b.classList.add("is-wrong");
        else b.classList.add("is-faded");
      });

      fbEl.textContent = right
        ? "Верно. " + q.a + " — правильный ответ."
        : "Правильный ответ: " + q.a + ".";
      $("#quiz-score").textContent = quiz.score + " верно";
      nextBtn.disabled = false;
    });

    nextBtn.addEventListener("click", () => {
      if (!quiz.answered) return;
      if (quiz.i === QUIZ.length - 1) { quiz.done = true; }
      else { quiz.i += 1; }
      renderQuiz();
    });

    $("#quiz-restart").addEventListener("click", () => {
      quiz.i = 0; quiz.score = 0; quiz.done = false; quiz.answered = false;
      renderQuiz();
    });
  }

  /* ---------- Поиск ---------- */

  function bindSearch() {
    const input = $("#search");
    if (!input) return;
    let t = null;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => { state.query = input.value; renderPeoples(); }, 120);
    });
  }

  function bindChips() {
    const box = $("#chips");
    if (!box) return;
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chip]");
      if (!btn) return;
      const id = btn.dataset.chip || null;
      state.family = state.family === id ? null : id;
      syncFamilyButtons();
      renderChips();
      renderPeoples();
    });
  }

  /* ---------- Появление при скролле ---------- */

  function reveals() {
    const items = document.querySelectorAll(".section__head, .families, .toolbar, .builder, .quiz, .about, .sources");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    items.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Старт ---------- */

  function init() {
    renderFamilies();
    renderChips();
    renderPeoples();
    renderBuilder();
    renderQuiz();
    bindBuilder();
    bindQuiz();
    bindSearch();
    bindChips();
    counters();
    reveals();
    typeCode();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
