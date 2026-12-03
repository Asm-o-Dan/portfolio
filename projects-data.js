/**
 * Daniil Gandapas (Asm-o-Dan) — единый источник данных портфолио.
 * Из этих данных рендерятся все три вкладки (Обзор, Лаборатория, Досье) и CLI,
 * поэтому факт правится в одном месте.
 *
 * Правило: всё, что сказано про DrugsEngine, должно находиться в коде по ссылке рядом.
 */

const REPO = "https://github.com/Asm-o-Dan/DrugsEngine";
// Код ниже процитирован из этого коммита main — ссылки не сломаются при следующих изменениях.
const REPO_COMMIT = "f52023b1c804204f0804bfcbb71e1a5604f41d73";
const REPO_BLOB = `${REPO}/blob/${REPO_COMMIT}`;
const PY_REPO = "https://github.com/Asm-o-Dan/DrugsEnginePythonService";
const PY_BLOB = `${PY_REPO}/blob/main`;

const engineerProfile = {
  name: "Даниил Гандапас",
  handle: "Asm-o-Dan",
  role: "C# / .NET Backend Developer",
  level: "Junior",
  summary:
    "Пишу серверные приложения на C# и .NET 8: ASP.NET Core, EF Core, PostgreSQL, MediatR. " +
    "Слоистая архитектура с изолированным доменом, обмен между сервисами через Kafka и RabbitMQ, " +
    "запуск всего стека в Docker Compose, логи и трассировка через Serilog и OpenTelemetry.",
  status: "Ищу работу: Junior .NET Backend, удалённо",
  avatar: "https://github.com/Asm-o-Dan.png?size=320",
  telegram: "@Asm_o_Dan",
  telegramUrl: "https://t.me/Asm_o_Dan",
  email: "dgandapas1@gmail.com",
  githubUrl: "https://github.com/Asm-o-Dan",
  githubLabel: "github.com/Asm-o-Dan",
  resumePdf: "resume.pdf",
  facts: [
    { label: "Позиция", value: "Junior .NET Backend Developer / стажёр" },
    { label: "Формат", value: "Удалённо, полная занятость" },
    { label: "Оформление", value: "ТК РФ (дистанционно), ГПХ, НПД" },
    { label: "Гражданство", value: "Российская Федерация" },
    { label: "Часовой пояс", value: "Тирасполь, UTC+2 (МСК −1)" },
    { label: "Образование", value: "ПГУ им. Т.Г. Шевченко, «Программная инженерия», 3 курс" }
  ],
  coreStack: [
    { name: "C# / .NET 8", note: "ASP.NET Core, async/await, LINQ" },
    { name: "EF Core + PostgreSQL", note: "Fluent-конфигурации, индексы, миграции" },
    { name: "MediatR + FluentValidation", note: "CQRS-команды и запросы, инварианты домена" },
    { name: "Kafka · RabbitMQ", note: "Producer с trace-контекстом, RPC-очередь" },
    { name: "Docker Compose", note: "Postgres → миграции → API, health checks" },
    { name: "Serilog · OpenTelemetry", note: "Структурные логи, трейсы, метрики" }
  ]
};

// =========================================================================
// LAB: DrugsEngine — разбор по реальному коду
// =========================================================================
const drugsEngineLab = {
  title: "DrugsEngine",
  tagline: "Каталог лекарств и цен в аптеках: поиск с опечатками, один товар из разных сетей — одна карточка",
  problem:
    "Фоновые парсеры раз в несколько часов собирают цены с сайтов аптечных сетей «Доктор» и «Столетник». " +
    ".NET-сервис сводит один и тот же товар из разных сетей в одну карточку, хранит цены в PostgreSQL " +
    "и через outbox публикует препараты в Kafka. Python-сервис строит эмбеддинги и кладёт их в Qdrant, " +
    "чтобы искать аналоги по смыслу, а не по точному совпадению названия.",
  repos: [
    { label: "DrugsEngine (.NET)", url: REPO, note: `код ниже — коммит ${REPO_COMMIT.slice(0, 7)} в main` },
    { label: "DrugsEnginePythonService", url: PY_REPO, note: "векторизация и поиск" },
    { label: "DrugsEngine.Web", url: "https://github.com/Asm-o-Dan/DrugsEngine.Web", note: "Next.js-клиент" }
  ],
  numbers: [
    { value: "134", label: "теста: 49 доменных и 85 интеграционных тестов API на настоящем PostgreSQL" },
    { value: "2", label: "аптечные сети в фоновом парсинге: «Доктор» и «Столетник»" },
    { value: "20", label: "исправлений после код-ревью, каждое отдельным коммитом" },
    { value: "3", label: "истории базы, на которых проверены миграции: чистая, после main, после ветки каталога" }
  ],
  // Поток данных: узлы схемы
  flow: [
    { id: "parsers", label: "Парсеры аптек", sub: "Доктор, Столетник", lang: "C#" },
    { id: "app", label: "MediatR-команды", sub: "CreateOrUpdate…", lang: "C#" },
    { id: "pg", label: "PostgreSQL", sub: "EF Core, UoW", lang: "DB" },
    { id: "kafka", label: "Kafka topic", sub: "drugs, outbox", lang: "MQ" },
    { id: "py", label: "Python consumer", sub: "LaBSE эмбеддинги", lang: "Py" },
    { id: "qdrant", label: "Qdrant", sub: "cosine search", lang: "DB" }
  ],
  layers: [
    {
      id: "domain",
      flowIds: ["app"],
      name: "Domain",
      rule: "Без EF Core и ASP.NET: только FluentValidation, ISO3166",
      desc:
        "Сущности проверяют себя сами: валидатор запускается в конструкторе и в каждом методе, меняющем " +
        "состояние, поэтому невалидную цену нельзя создать. Дата цены берётся от источника, а если он её не сообщает, " +
        "меняется только при изменении цены; доменное событие тоже порождается только при реальном изменении. " +
        "Равенство value objects считается через GetEqualityComponents без рефлексии.",
      points: [
        "BaseEntity<T>: Id, валидация, список доменных событий",
        "Value objects: Address, Email",
        "Тесты: Domain.Tests/Entities — сущности и value objects"
      ],
      file: "Domain/Entities/DrugItem.cs",
      url: `${REPO_BLOB}/Domain/Entities/DrugItem.cs`,
      lang: "C#",
      code: `public void UpdateDrugCountAndCost(double count, decimal cost, DateTime? priceUpdatedAt = null,
    StockLevel? stockLevel = null)
{
    StockLevel = stockLevel;
    var changed = Count != count || Cost != cost;
    Count = count;
    Cost = cost;
    SeenAt = DateTime.UtcNow;
    if (priceUpdatedAt is not null) UpdatedAt = priceUpdatedAt.Value;
    else if (changed) UpdatedAt = SeenAt;
    ValidateEntity(new DrugItemValidator());
    if (changed)
        AddDomainEvent(new DrugItemUpdatedEvent());
}`
    },
    {
      id: "application",
      flowIds: ["app"],
      name: "Application",
      rule: "Проектная ссылка только на Domain",
      desc:
        "Сценарии оформлены как команды и запросы MediatR, доступ к данным идёт через интерфейсы с раздельным " +
        "чтением и записью (IReadRepository / IWriteRepository) и IUnitOfWork. Upsert цены сначала " +
        "получает реальные Id препарата и аптеки, затем обновляет или создаёт запись одним SaveChanges. " +
        "Парсер отправляет каждую строку в своей DI-области, поэтому ошибка одной строки не портит остальные.",
      points: [
        "Раздельные интерфейсы чтения и записи для каждого агрегата",
        "Один SaveChangesAsync на сценарий — без частичной записи",
        "OData-запросы вынесены в API (коммит 9928b2e); ссылки Application на EF Core и OData — следующий шаг"
      ],
      file: "Application/UseCases/Commands/DrugItemCommands/CreateOrUpdateDrugItemCommandHandler.cs",
      url: `${REPO_BLOB}/Application/UseCases/Commands/DrugItemCommands/CreateOrUpdateDrugItemCommandHandler.cs`,
      lang: "C#",
      code: `public async Task<Unit> Handle(CreateOrUpdateDrugItemCommand request, CancellationToken cancellationToken)
{
    var parsed = request.DrugItem;
    // Навигационное свойство важнее ключа: парсер создаёт сущности в памяти с новыми Guid, которых нет в БД.
    var drugId = parsed.Drug != null
        ? await mediator.Send(new CreateOrGetDrugCommand(parsed.Drug), cancellationToken)
        : parsed.DrugId;
    var drugStoreId = parsed.DrugStore != null
        ? await mediator.Send(new CreateOrGetDrugStoreCommand(parsed.DrugStore), cancellationToken)
        : parsed.DrugStoreId;

    var existing = await drugItemReadRepository.GetByDrugAndPharmacyAsync(drugId, drugStoreId, cancellationToken);
    if (existing != null)
    {
        existing.UpdateDrugCountAndCost(parsed.Count, parsed.Cost, parsed.ReportedPriceUpdatedAt, parsed.StockLevel);
        await drugItemWriteRepository.UpdateAsync(existing, cancellationToken);
    }
    else
    {
        parsed.DrugId = drugId;
        parsed.DrugStoreId = drugStoreId;
        await drugItemWriteRepository.AddAsync(parsed, cancellationToken);
    }

    await unitOfWork.SaveChangesAsync(cancellationToken);
    return Unit.Value;
}   // сокращено: проверка пустых Id, обнуление навигационных свойств`
    },
    {
      id: "infrastructure",
      flowIds: ["pg", "parsers"],
      name: "Infrastructure · DAL",
      rule: "EF Core, Npgsql, ASP.NET Core, OData",
      desc:
        "DbContext с Fluent-конфигурациями на каждую сущность. Ограничения целостности заданы в базе, " +
        "а не только в коде: уникальный составной индекс не даст завести дубль «препарат + аптека» даже при гонке " +
        "двух парсеров. Поиск по названию терпит опечатки за счёт триграммного индекса pg_trgm.",
      points: [
        "Уникальные индексы (DrugId, DrugStoreId) и (Name, Manufacturer), GIN-индекс pg_trgm по Drug.Name",
        "Страна у препарата необязательна: при удалении страны ссылка обнуляется (SET NULL), каталог не удаляется",
        "Email маппится через ValueConverter, у UserProfile.ExternalId уникальный индекс"
      ],
      file: "Infrastructure/Dal/Configurations/DrugItemConfiguration.cs",
      url: `${REPO_BLOB}/Infrastructure/Dal/Configurations/DrugItemConfiguration.cs`,
      lang: "C#",
      code: `public class DrugItemConfiguration : IEntityTypeConfiguration<DrugItem>
{
    public void Configure(EntityTypeBuilder<DrugItem> builder)
    {
        builder.ToTable(nameof(DrugItem));
        builder.HasKey(d => d.Id);

        builder.Property(d => d.UpdatedAt).HasDefaultValueSql("now()");
        builder.Property(d => d.SeenAt).HasDefaultValueSql("now()");

        // Одна цена препарата в одной аптеке — гарантирует база, а не код.
        builder.HasIndex(d => new { d.DrugId, d.DrugStoreId }).IsUnique();

        builder.HasOne(d => d.Drug)
            .WithMany(d => d.DrugItems)
            .HasForeignKey(di => di.DrugId);

        builder.HasOne(d => d.DrugStore)
            .WithMany(d => d.DrugItems)
            .HasForeignKey(d => d.DrugStoreId);
    }
}   // сокращено: настройки Cost, Count и игнорируемых свойств`
    },
    {
      id: "kafka",
      flowIds: ["kafka"],
      name: "Интеграция · Kafka",
      rule: "Confluent.Kafka + OpenTelemetry, transactional outbox",
      desc:
        "Препарат не отправляется в Kafka внутри транзакции: фоновый DrugPublishWorker забирает новые и изменённые " +
        "препараты (PublishedAt = null) пачкой и отмечает опубликованными только те, доставку которых подтвердил брокер " +
        "(Acks.All). Если Kafka недоступна, ничего не теряется. W3C traceparent кладётся в заголовки сообщения, " +
        "поэтому трейс продолжается в Python-сервисе. Продюсер покрыт 16 тестами.",
      points: [
        "Ключ сообщения — Id препарата; формат согласован с Python-сервисом",
        "Счётчики отправленных сообщений и ошибок в OpenTelemetry Metrics",
        "Ошибка одного сообщения не останавливает пачку; безопасный Dispose через Interlocked"
      ],
      file: "Infrastructure/Kafka/KafkaProducer.cs",
      url: `${REPO_BLOB}/Infrastructure/Kafka/KafkaProducer.cs`,
      lang: "C#",
      code: `using var activity = DrugsEngineTelemetry.KafkaActivitySource.StartActivity("Kafka.PublishDrugs", ActivityKind.Producer);
var delivered = new ConcurrentBag<Guid>();

foreach (var drug in drugs)
{
    var id = drug.Id;
    var message = new Message<string, string>
    {
        Key = id.ToString(),
        Value = JsonSerializer.Serialize(new DrugMessage(
            drug.Id, drug.Name, drug.Manufacturer, drug.CountryCodeId, drug.Form, drug.ActiveIngredient)),
        Headers = TraceHeaders(activity),   // traceparent / tracestate
    };

    producer.Produce(Topic, message, report =>
    {
        if (report.Error.IsError)
            DrugsEngineTelemetry.KafkaProduceErrorsCounter.Add(1);
        else
        {
            DrugsEngineTelemetry.KafkaProducedCounter.Add(1);
            delivered.Add(id);
        }
    });
}

await Task.Run(() => producer.Flush(TimeSpan.FromSeconds(20)), ct);
return delivered.Distinct().ToList();   // сокращено: логирование, обработка исключений`
    },
    {
      id: "vector",
      flowIds: ["py", "qdrant"],
      name: "Поиск · Python + Qdrant",
      rule: "FastAPI, sentence-transformers, qdrant-client",
      desc:
        "Consumer читает топик, дополняет описание препарата через LLM API и строит эмбеддинг моделью LaBSE " +
        "(многоязычная, подходит для русских названий). Векторы хранятся в коллекции Qdrant с косинусной метрикой. " +
        "Поиск повторяется с экспоненциальной задержкой и переподключается к Qdrant при сбое. Запросы на поиск " +
        "приходят через RabbitMQ по схеме RPC (reply_to + correlation_id).",
      points: [
        "Kafka consumer group drug-vectorization-group",
        "RabbitMQ: ack после обработки, nack без повтора для битых сообщений",
        "tenacity: 3 попытки, задержка 2–5 с"
      ],
      file: "app/services/qdrant_service.py",
      url: `${PY_BLOB}/app/services/qdrant_service.py`,
      lang: "Python",
      code: `@retry(stop=stop_after_attempt(3),
       wait=wait_exponential(multiplier=1, min=2, max=5))
def search_vector(self, vector, collection_name="drug_collection",
                  limit=5, score_threshold=None, **filters):
    if not self._validate_vector(vector, collection_name):
        return None

    search_params = {
        "collection_name": collection_name,
        "query_vector": vector,
        "limit": limit,
        "score_threshold": score_threshold,
        "with_payload": True,
    }
    if filters:
        search_params["query_filter"] = Filter(**self._build_filter(**filters))

    with self._client_lock:
        results = self.client.search(**search_params)
    return self._format_search_results(results)`
    },
    {
      id: "ops",
      flowIds: ["pg"],
      name: "Запуск · Docker Compose",
      rule: "Postgres → API (миграции при старте)",
      desc:
        "API стартует только после того, как база прошла healthcheck, и сам применяет миграции. " +
        "Миграции проверены на трёх историях базы — все приходят к одинаковой схеме. У API три эндпоинта здоровья " +
        "(/health — БД, /health/live, /health/ready — БД и Kafka), метрики Prometheus на /metrics, " +
        "каждый запрос получает Correlation ID.",
      points: [
        "Настройки через переменные окружения (Секция__Ключ), OTLP-экспорт трейсов включается адресом коллектора",
        "Общая сеть shared_services_default с Kafka, Python-сервисом и Qdrant",
        "Serilog с обогащением: машина, окружение, поток, correlation id"
      ],
      file: "docker-compose.yml",
      url: `${REPO_BLOB}/docker-compose.yml`,
      lang: "YAML",
      code: `services:
  db:
    image: postgres:16
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]

  app:
    build: { context: ., dockerfile: ./Infrastructure/Dockerfile }
    depends_on:
      db: { condition: service_healthy }
    environment:
      ConnectionStrings__Default: Host=db;Database=drugsengine;Username=postgres;Password=\${POSTGRES_PASSWORD:-postgres}
      Kafka__BootstrapServers: \${KAFKA_BROKER:-kafka:9092}
      SemanticSearch__BaseUrl: http://embedding_service:8000/
      OpenTelemetry__OtlpEndpoint: \${OTLP_ENDPOINT:-}
    networks: [default, shared_services_default]   # сокращено`
    }
  ],
  // Журнал ревью: реальные коммиты из ветки рефакторинга
  reviewLog: [
    { sha: "04cad5f", area: "application", text: "Убрана двойная запись при загрузке препаратов: сохранение стало транзакционным" },
    { sha: "b017dc9", area: "dal", text: "UpdateAsync больше не меняет каскадно весь граф связанных сущностей" },
    { sha: "f874a54", area: "dal", text: "Уникальный составной индекс (DrugId, DrugStoreId) вместо проверки в коде" },
    { sha: "9928b2e", area: "api", text: "Убрано двойное выполнение OData-запроса, Application больше не зависит от OData" },
    { sha: "dd6dc9c", area: "domain", text: "Сравнение value objects без рефлексии — через GetEqualityComponents" },
    { sha: "50d925c", area: "dal", text: "DeleteBehavior.Restrict: удаление страны не уносит весь каталог" },
    { sha: "de3baf2", area: "parsing", text: "Списки аптек кешируются в памяти — лишние HTTP-запросы ушли" },
    { sha: "ae06ddb", area: "dal", text: "CancellationToken прокинут в запросы, добавлен индекс по Drug.Name" }
  ],
  next: [
    "CI в GitHub Actions: сборка и тесты на каждый push",
    "Testcontainers вместо внешнего PostgreSQL в интеграционных тестах",
    "Убрать из Application ссылки на EF Core и OData",
    "Обновить OpenTelemetry до версии без известных уязвимостей"
  ]
};

// =========================================================================
// ПРОЕКТЫ
// =========================================================================
const projectsData = [
  {
    id: "drugs-engine",
    title: "DrugsEngine",
    subtitle: "Каталог лекарств и цен в аптеках с поиском аналогов",
    description:
      "Фоновый сбор цен с сайтов двух аптечных сетей, один товар из разных сетей — одна карточка, API поиска " +
      "с опечатками (pg_trgm), outbox в Kafka и поиск аналогов по эмбеддингам в Qdrant. 134 теста.",
    stack: ["C#", ".NET 8", "ASP.NET Core", "EF Core", "PostgreSQL", "MediatR", "Kafka", "OpenTelemetry", "Docker", "Python", "Qdrant"],
    githubUrl: REPO,
    lab: true
  },
  {
    id: "lirix",
    title: "Lirix",
    subtitle: "Android-компаньон: тексты и аккорды поверх музыкального плеера",
    description:
      "Open-source приложение: синхронный текст и аккорды с автопрокруткой для трека из любого плеера. " +
      "Перехватывает медиа-события через NotificationListenerService, хранит данные в Room и показывает оверлей " +
      "поверх других окон. 13 версий, CI, подписанный каталог правил разбора сайтов (ECDSA).",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Coroutines"],
    githubUrl: "https://github.com/Asm-o-Dan/lirix"
  },
  {
    id: "itskills-english-hub",
    title: "ITSkills English Hub",
    subtitle: "Учебный сервис для студентов академии ITSkills",
    description:
      "Карточки IT-терминов с озвучкой через Web Speech API. Используется на занятиях курса MIT App Inventor.",
    stack: ["JavaScript", "Web Speech API", "GitHub Pages"],
    githubUrl: "https://github.com/Asm-o-Dan/itskills-english-hub"
  },
  {
    id: "asia-capitals-quiz",
    title: "Asia Capitals Quiz",
    subtitle: "Справочник и викторина по 47 странам Азии",
    description: "SPA на Vue 2 с поиском по каталогу, игровым режимом и сохранением рекорда в localStorage.",
    stack: ["Vue.js 2", "Vue Router", "SCSS"],
    githubUrl: "https://github.com/Asm-o-Dan/Final_Work"
  }
];

// =========================================================================
// СТЕК (для Досье)
// =========================================================================
const skillsData = [
  { category: "Язык и платформа", items: ["C#", ".NET 8", "ASP.NET Core Web API", "LINQ", "async/await", "xUnit"] },
  { category: "Данные", items: ["PostgreSQL", "EF Core (Fluent API, миграции)", "Qdrant"] },
  { category: "Архитектура", items: ["Clean Architecture", "CQRS (MediatR)", "FluentValidation", "REST, OData", "Domain events"] },
  { category: "Интеграция и эксплуатация", items: ["Kafka", "RabbitMQ", "Docker, Docker Compose", "Serilog", "OpenTelemetry", "Git, GitFlow"] },
  { category: "Дополнительно", items: ["Python (FastAPI)", "Kotlin (Android)", "JavaScript, Vue 2"] }
];

// =========================================================================
// ОПЫТ И ОБРАЗОВАНИЕ
// =========================================================================
const timelineData = [
  {
    period: "сент. 2023 — дек. 2024",
    role: "Практикум и стажировка C# .NET",
    company: "DEX Technology",
    type: "Стажировка",
    highlights: [
      "Практикум (сент. 2023 — июнь 2024): учебный Telegram-бот на ASP.NET Core, EF Core, PostgreSQL и Quartz.NET.",
      "Стажировка (сент. — дек. 2024): первая версия DrugsEngine — CQRS (MediatR), FluentValidation, EF Core, тесты xUnit."
    ]
  },
  {
    period: "апр. 2025 — сейчас",
    role: "Преподаватель программирования и робототехники",
    company: "ITSkills Academy",
    type: "Работа",
    highlights: [
      "Веду курсы программирования для детей 5–16 лет: Python, Scratch, веб-разработка, LEGO-робототехника.",
      "Сделал ITSkills English Hub для изучения IT-лексики на занятиях."
    ]
  },
  {
    period: "2024 — 2028",
    role: "«Программная инженерия», бакалавриат, 3 курс",
    company: "ПГУ им. Т.Г. Шевченко",
    type: "Образование",
    highlights: ["Структуры данных, алгоритмы, базы данных, архитектура ЭВМ. Диплом признаётся в РФ."]
  }
];

if (typeof window !== "undefined") {
  window.ASM_PORTFOLIO = { engineerProfile, drugsEngineLab, projectsData, skillsData, timelineData };
}
