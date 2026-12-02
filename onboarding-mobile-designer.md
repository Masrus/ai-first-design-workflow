# Онбординг Дизайнер, Mobile

Первая неделя в команде дизайна cTrader: с кем познакомиться, что поставить, как мы ведём задачи и где искать контекст.

Подчёркнутые термины кликабельны — короткая расшифровка прямо на странице.

## Доступы

Отмечай по мере получения. Что-то может прийти не в первый день — если чего-то не хватает, напиши HR или Александру.

[ ] Рабочая Google-почта — на неё приходят уведомления из YouTrack

[ ] YouTrack — проекты Design Team, в первую очередь MD

[ ] Figma — команда [Designers](https://www.figma.com/files/1319594932253726065/team/1319984029441159338)

[ ] VPN — [инструкция](https://docs.google.com/document/d/1PV8mOzwxy8EsVnvHBqOd4dQQ76HICid62UAaef-lIjc/edit), нужен для тестового стенда и внутренних ресурсов

[ ] Telegram — рабочие чаты — список на странице [«Ритм команды»](https://masrus.github.io/ai-first-design-workflow/#/rhythm?lang=ru), добавят постепенно

[ ] Mobbin — общий аккаунт команды, креды лежат в чате дизайнеров

### Профили

Чтобы в файлах и задачах сразу было видно, кто над чем работает.

[ ] Figma — фото, имя и фамилия, должность

[ ] YouTrack — фото, имя и фамилия, должность

[ ] [PeopleForce](https://spotware.peopleforce.io/) — самому заполняются Licenses & certifications, Family Members и срок действия резидент-пермита. Остальные данные вносит HR

## Знакомство с продуктом

### Пройди cTrader как пользователь

Половина задач первого месяца будет про эти экраны.

[ ] Поставить [cTrader](https://apps.apple.com/cy/app/ctrader-cfd-trading-charts/id767428811) и пройти регистрацию целиком

[ ] Завести демо-счёт

[ ] Посмотреть watchlist

[ ] Посмотреть чарт и торговлю с графика

[ ] Пройти создание ордера

### То же самое у нашего брокера

TopFX — не отдельная платформа, а брокерская версия cTrader: в ней работают только аккаунты TopFX, тогда как обычное приложение поддерживает разных брокеров.

[ ] Поставить TopFX cTrader — [App Store](https://apps.apple.com/cy/app/topfx-ctrader-forex-stocks/id850238682) · [Google Play](https://play.google.com/store/apps/details?id=com.topfx.ct)

[ ] Сравнить с обычным cTrader — чем отличается брендинг и пользовательский опыт

## Maestro — с первой недели

1. **Получи permanent token в YouTrack** — открой Profile, затем Account Security, затем Permanent Tokens.
2. **Поставь Maestro** — инструкция для macOS и Windows на [ctrader-maestro.pages.dev](https://ctrader-maestro.pages.dev/). Инсталлятор поднимет зависимости и спросит токен.
3. **Прогони `/cortana`** на маленькой учебной фиче — увидишь весь цикл: спек, вопросы, вайрфрейм.
4. **Сделай вайрфрейм через `/studio-mobile`** и задеплой его через `/studio-deploy`. Это твой лейн.
5. **Прочитай пару эталонных тикетов** в `knowledge-base/examples/yt-tickets/` — принятый у нас стиль постановки.

Те же шаги и остальные команды — в карточке Maestro на странице [«Инструменты»](https://masrus.github.io/ai-first-design-workflow/#/tools?lang=ru).

## Про компанию

Прочитать **Benefits Directory** и **Cyprus Guide** — бенефиты Spotware и жизнь на Кипре. Ссылки на странице [«Я потерялся»](https://masrus.github.io/ai-first-design-workflow/#/lost/company?lang=ru), обе работают через VPN.

Обучающий курс присылает learning & development менеджер — он приходит сам в течение первого месяца.

## Дизайн-система

У нас две дизайн-системы, и у каждой своя роль.

### DS cTrader Summer 2025

Источник правды: то, что реально используется в cTrader. При расхождении с Atlas правильный ответ здесь — и скажи команде, что разъехалось.

### Atlas

Новая, заточенная под AI. Задумана как копия Summer 2025, но местами уже разошлась. Компоненты и их пропсы — в `studio/.ds-index.md`.

### Правила дизайн-системы

Три коротких правила (deprecated-компоненты, `accent/*`, порядок слоёв фона) собраны на [этапе 04 процесса](https://masrus.github.io/ai-first-design-workflow/#/workflow/stage-04?lang=ru).

### JTBD-сценарии

Структура файлов в Figma: сгруппированы по задачам пользователя — Discovery, Trading from Watchlist, Chart Trading, Positions / Modify, Algo, Control.

## Как мы работаем

### [AI-first Design Workflow](https://masrus.github.io/ai-first-design-workflow/#/workflow?lang=ru)

Основной источник: весь процесс от брифа и исследования до передачи в разработку и дизайн-ревью. Там же [инструменты](https://masrus.github.io/ai-first-design-workflow/#/tools?lang=ru) команды: Maestro, генераторы ассетов и презентаций, Фидбек Аналайзер и другие.

### [ai-in-design-team](https://masrus.github.io/ai-in-design-team/)

Что уже собрано командой вокруг AI — проекты и эксперименты.

### [OKR и отчёты](https://docs.google.com/spreadsheets/d/1DGNITe_tW3OqsJY0zDqxb6FjosqfMZhM9-J9RyLAlHk/edit?gid=586685272#gid=586685272)

Таблица команды: чем мы живём в этом квартале и как считаем результат.

## Встречи и чаты

Недельный ритм команды: Design Planning в понедельник, пятничная встреча «Смотрим макеты, штурмим и планируем», 1:1 с Александром и Product Design Peer Review. Время, описания и список рабочих чатов — на странице [«Ритм команды»](https://masrus.github.io/ai-first-design-workflow/#/rhythm?lang=ru).

## Первая задача

Возьми небольшую задачу и проведи её целиком по процессу.

### Блок-схема и вайрфреймы до макета

На этих двух шагах становится видно, как задача устроена целиком.

### Покажи драфт команде

На промежуточном этапе обсуждать удобнее, чем по готовому макету. Раз в неделю выкладывай наработки в Product Design Peer Review.

## Команда

Александр МамыринHead of Iterative Design and Conversion — руководитель, @mamyrin

Valeriia BulgakovaProduct Designer — мобильная команда, твоя прямая коллега

Polina KrasnovaUX Researcher — к ней за исследованиями и тестированием интерфейсов. Её нет в чате дизайнеров, пиши напрямую

Radzivon ObukhProduct Designer — отвечает за большинство AI-активностей команды

Vitaly SavinovskiyProduct Designer — TopFX и cBridge

Polina KorchuganovaProduct Designer

## Где что искать

Твои основные места на первое время:

[MD](https://yt.ctrader.com/projects/MD) · Design MobileМобильные приложения. Твой дом.

[Мобилки](https://www.figma.com/files/1319594932253726065/folder/178868209)Продуктовые файлы мобильного направления.

[Дизайн-системы](https://www.figma.com/files/1319594932253726065/folder/234556274)Summer 2025, Atlas и остальные библиотеки.

[TopFX](https://www.figma.com/files/1319594932253726065/folder/625607062)Наш собственный брокер.

Всё остальное — остальные проекты YouTrack, папки и команды Figma, системы, Maestro и референсы (Apple HIG, Material Design 3, иконки, мудборд) — на странице [«Я потерялся»](https://masrus.github.io/ai-first-design-workflow/#/lost?lang=ru). Там же задачи на технику и доступы (проект NOC).
