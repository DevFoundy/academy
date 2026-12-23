export default {
  id: "software-architecture-system-design",
  version: 1,
  status: "published",
  title: "Software Architecture and System Design",
  subtitle: "Make, justify and document design decisions for systems at scale",
  summary:
    "Learn to design software systems the way working architects do: state quality goals as measurable scenarios, estimate load, choose architectural styles and data strategies, build in reliability, run systems in production and record decisions others can review.",
  description: `Architecture is the set of decisions that are expensive to change later: how a system is split, where its data lives, how its parts talk and how it fails. This course teaches you to make those decisions deliberately, to put numbers on them and to explain them to the people who will live with them.

Each module starts from a concrete problem, such as a checkout that slows to a crawl during a sale, a cache that serves stale prices or a payment charged twice after a retry. You then learn the idea behind the fix, work through an example and look honestly at the trade-offs, including when *not* to use the technique. Reliability mechanisms such as retries with jitter, circuit breakers, rate limiters and idempotent handlers are shown as small, runnable JavaScript programs, and you build several of them yourself. Those that depend on time take an injected clock, so you can test them without waiting for real time to pass.

The course ends with a design package for a system of your choice: quality-attribute scenarios, a capacity estimate, C4 diagrams, architecture decision records, a failure-mode analysis, a security and release view, a tested prototype of one reliability mechanism, and notes from a design review, with a peer or on your own.`,
  school: "cs",
  track: "Software Engineering",
  level: "advanced",
  audience: "Developers who have built and shipped a small web application and now want to design, review and evolve larger systems with confidence.",
  updated: "2026-12",
  tags: [
    "software architecture", "system design", "quality attributes", "capacity estimation", "microservices", "modular monolith",
    "event-driven", "replication", "partitioning", "caching", "consistency", "retries", "idempotency", "circuit breaker",
    "rate limiting", "outbox", "saga", "observability", "slo", "incident response", "adr", "c4 model",
  ],
  skills: [
    "Express quality goals as measurable quality-attribute scenarios",
    "Estimate traffic, storage and bandwidth from stated assumptions",
    "Choose between monolith, microservices and event-driven styles and justify the choice",
    "Design data storage with replication, partitioning and caching trade-offs in mind",
    "Build reliability mechanisms: retries with jitter, idempotent consumers, rate limiters and outbox relays",
    "Define SLIs, SLOs and error budgets and lead a blameless incident review",
    "Record decisions as ADRs and communicate structure with C4 diagrams",
  ],
  objectives: [
    "Explain what makes a decision architectural and analyse its trade-offs against stated quality attributes",
    "Produce back-of-the-envelope capacity estimates and availability calculations you can defend",
    "Compare layered, modular monolith, microservice and event-driven styles for a given team and problem",
    "Apply replication, partitioning, consistency models and caching to match real access patterns",
    "Implement retries with jitter, idempotent consumers, rate limiters and an outbox relay, and explain how timeouts, circuit breakers and sagas behave when calls fail",
    "Operate systems with observability, SLOs, structured incident response and blameless postmortems",
    "Document, review and evolve an architecture with ADRs, C4 diagrams and fitness functions",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals", "databases-sql"],
    knowledge: [
      "You have built and deployed at least one small web application with a database",
      "You understand basic HTTP: requests, responses, status codes and headers",
      "You can read JavaScript that uses functions, objects, arrays and closures",
    ],
  },
  resources: [
    { title: "The C4 model for visualising software architecture", url: "https://c4model.com/", note: "The official description of context, container, component and code diagrams" },
    { title: "Architectural Decision Records", url: "https://adr.github.io/", note: "Templates, tooling and background for ADRs" },
    { title: "Site Reliability Engineering: Service Level Objectives", url: "https://sre.google/sre-book/service-level-objectives/", note: "Chapter of Google's SRE book on SLIs, SLOs and SLAs" },
    { title: "Site Reliability Engineering: Addressing Cascading Failures", url: "https://sre.google/sre-book/addressing-cascading-failures/", note: "Overload, retries, timeouts and load shedding in depth" },
    { title: "The Site Reliability Workbook: Alerting on SLOs", url: "https://sre.google/workbook/alerting-on-slos/", note: "Burn-rate alerting worked through step by step" },
    { title: "Microservices (Martin Fowler and James Lewis)", url: "https://martinfowler.com/articles/microservices.html", note: "A widely cited description of the style and its characteristics" },
    { title: "Circuit Breaker (Martin Fowler)", url: "https://martinfowler.com/bliki/CircuitBreaker.html", note: "Short explanation of the pattern with a state diagram" },
    { title: "Patterns of Distributed Systems", url: "https://martinfowler.com/articles/patterns-of-distributed-systems/", note: "Catalogue of patterns behind replication, leaders and logs" },
    { title: "CAP theorem (Wikipedia)", url: "https://en.wikipedia.org/wiki/CAP_theorem", note: "Background, definitions and the formal proof" },
  ],
  glossary: [
    { term: "Architecture decision", definition: "A design choice that shapes the structure or quality of a whole system and is costly to reverse." },
    { term: "Quality attribute", definition: "A measurable property of a system other than its features, such as latency, availability, security or modifiability." },
    { term: "Quality-attribute scenario", definition: "A testable statement of a quality goal: a stimulus, the conditions it arrives in and a measurable response." },
    { term: "Percentile latency", definition: "The response time below which a given share of requests fall; p99 is the time 99% of requests beat." },
    { term: "Availability", definition: "The fraction of time, or of requests, for which a system does its job correctly." },
    { term: "Modular monolith", definition: "One deployable application divided internally into modules with explicit, enforced boundaries." },
    { term: "Microservice", definition: "A small, independently deployable service that owns one business capability and its data." },
    { term: "Conway's law", definition: "The observation that systems tend to mirror the communication structure of the organisation that builds them." },
    { term: "At-least-once delivery", definition: "A messaging guarantee that every message arrives, possibly more than once, so consumers must tolerate duplicates." },
    { term: "Replication", definition: "Keeping copies of the same data on several machines for durability, availability or read capacity." },
    { term: "Partitioning", definition: "Splitting a dataset across machines by key so each machine holds and serves only part of it. Also called sharding." },
    { term: "Consistent hashing", definition: "A way of mapping keys to nodes on a ring so that adding or removing a node moves only a small share of keys." },
    { term: "Cache-aside", definition: "A caching approach in which the application reads the cache, falls back to the database on a miss and fills the cache itself." },
    { term: "Idempotency key", definition: "A client-supplied identifier that lets a server recognise a repeated request and return the original result instead of acting twice." },
    { term: "Circuit breaker", definition: "A component that stops calling a failing dependency for a cooling-off period, then lets trial requests through to test recovery." },
    { term: "Transactional outbox", definition: "Writing an outgoing event to a table in the same database transaction as the state change, then publishing it from that table." },
    { term: "Saga", definition: "A long-running business transaction made of local steps, each with a compensating action that undoes it if a later step fails." },
    { term: "SLO", definition: "Service level objective: a target for a service level indicator over a time window, such as 99.9% of requests succeeding over 30 days." },
    { term: "Error budget", definition: "The amount of unreliability an SLO allows, such as 0.1% of requests in the window, which teams can spend on change and risk." },
    { term: "ADR", definition: "Architecture decision record: a short document capturing one decision, its context and its consequences." },
    { term: "C4 model", definition: "A set of four zoom levels for architecture diagrams: system context, containers, components and code." },
    { term: "Fitness function", definition: "An automated check that measures whether the system still meets an architectural goal as it changes." },
  ],
  modules: [
    {
      id: "what-architecture-is-for",
      title: "What architecture is for",
      summary: "Treat architecture as a set of costly decisions, state quality goals as measurable scenarios and estimate load before you design.",
      lessons: [
        {
          id: "architecture-as-decisions",
          title: "Architecture as decisions and trade-offs",
          objectives: [
            "Distinguish architectural decisions from local design decisions",
            "Describe a decision as options weighed against quality attributes",
            "Recognise the cost of deciding too early and too late",
          ],
          body: `## A problem you have probably met

A small team builds a booking app for a chain of climbing gyms. In the first month, every choice feels cheap: which web framework, which database, whether to put the payment code in the same process as everything else. Eighteen months later, three of those choices dominate every planning meeting. The single database is the bottleneck on busy evenings. The payment code cannot be changed without redeploying the whole app. And nobody remembers why sessions were stored in memory, which is why adding a second server logged everyone out.

None of these choices was wrong when it was made. What went wrong is that nobody recognised them as *architectural*: decisions that are expensive to reverse and that shape how the whole system behaves.

## What makes a decision architectural

A useful working definition: a decision is architectural when it is **costly to change later** and it **affects a quality the whole system has**, such as speed, availability, security or how easily the team can change it. Picking a variable name is not architectural. Choosing whether two parts of the system share a database usually is.

You can test a decision with three questions:

1. **Blast radius.** If this turns out wrong, how much code, data or how many teams must change?
2. **Reversibility.** Can you undo it in a day, or does it need a migration, a rewrite or a contract change with other teams?
3. **Quality impact.** Does it move a system-wide property, such as latency or recovery time, or only the internals of one module?

High answers on any of the three mean the decision deserves deliberate thought and a written record. Low answers mean you should decide quickly and move on.

## Every option is a trade-off

Architects rarely choose between a good option and a bad one. They choose which quality to favour. Here is the gym team's session-storage decision written as a trade-off rather than a preference:

| Option | Latency | Survives restart | Scales to many servers | Operational cost |
|---|---|---|---|---|
| In-process memory | Fastest | No | No (sticky sessions needed) | None |
| Shared cache service | Fast | Usually | Yes | One more service to run |
| Signed token in a cookie | No lookup | Yes | Yes | Revocation is harder |

No row wins every column. The right choice depends on which qualities this product needs most. A gym booking app with two servers and a need to log people out after a password change might pick the shared cache. A read-only public catalogue might pick signed tokens.

\`\`\`text
  business goals ---> quality attributes ---> decisions
  (sell passes,       (p95 < 300 ms,         (shared cache,
   no double           99.9% available,       one database,
   bookings)           safe payments)         queue for email)
        ^                                          |
        +------- feedback from production ---------+
\`\`\`

The diagram is the core loop of this course. Goals become measurable qualities. Qualities drive decisions. Production tells you whether the decisions worked.

## Deciding at the right time

Deciding too early locks in guesses. Deciding too late means the code base has already decided for you, usually badly. A practical rule is the *last responsible moment*: delay an architectural decision until not deciding starts to cost you, then decide with the best evidence you have. Meanwhile, keep options open cheaply, for example by hiding the session store behind one small interface so that swapping it later is a local change.

## Common mistakes

- **Treating architecture as diagrams.** Boxes and arrows describe decisions. They are not the decisions, and they go stale when nobody records the reasoning.
- **Copying a famous company's design.** A design built for millions of users and hundreds of engineers carries costs a five-person team cannot pay.
- **Optimising one quality silently.** Making something faster almost always costs something else, such as consistency, simplicity or money. Name the cost out loud.
- **Never revisiting.** A decision that was right for 500 users can be wrong for 500,000. Record the assumptions so you notice when they stop holding.

Later modules give you tools for each step of the loop: measurable scenarios, estimates, styles, data strategies, reliability patterns and decision records.`,
          keyTerms: [
            { term: "Architectural decision", definition: "A choice that is costly to reverse and affects a system-wide quality." },
            { term: "Blast radius", definition: "How much of the system, data or organisation must change if a decision turns out wrong." },
            { term: "Last responsible moment", definition: "The point after which delaying a decision costs more than making it with current evidence." },
          ],
          exercise: {
            type: "classify",
            title: "Architectural or local?",
            prompt: "Sort each decision from the climbing-gym booking app. Use the three tests from the lesson: blast radius, reversibility and quality impact.",
            categories: ["Architectural decision", "Local design decision"],
            items: [
              { text: "Whether the booking and payment features share one database", category: "Architectural decision" },
              { text: "Whether a helper function returns null or an empty array when no slots match", category: "Local design decision" },
              { text: "Storing user sessions in server memory instead of a shared store", category: "Architectural decision" },
              { text: "Renaming a private variable from slotList to availableSlots", category: "Local design decision" },
              { text: "Sending confirmation emails through a queue instead of inline during checkout", category: "Architectural decision" },
              { text: "Choosing a for loop or Array.map inside one pricing function", category: "Local design decision" },
            ],
            explain: "The architectural items each affect a system-wide quality (scalability, checkout latency, independent deployment) and are expensive to undo once data and code depend on them. The local items can be changed in minutes without anyone outside the module noticing.",
          },
          check: [
            {
              type: "single",
              prompt: "Which question best tells you whether a decision deserves an architecture record?",
              options: [
                "Would undoing it require a data migration?",
                "Does it involve a framework or library chosen by the team?",
                "Was it discussed in a meeting with senior engineers?",
                "Can it be drawn as a box on the system diagram?",
              ],
              answer: 0,
              feedback: [
                "Correct. Cost of reversal is one of the defining tests of an architectural decision.",
                "Many library choices are trivially reversible. Using a framework is not the test; cost of change is.",
                "Who discussed it says nothing about its blast radius or reversibility.",
                "Diagrams describe structure, but many architectural decisions, such as a consistency model, are not a box.",
              ],
              explain: "A decision is architectural when it is costly to reverse and affects a system-wide quality. Reversibility is the most direct test.",
            },
            {
              type: "scenario",
              scenario: "A team of four is starting a new internal tool for about 200 staff. One engineer proposes splitting it into nine services from day one, \"like the big tech companies do\".",
              prompt: "What is the strongest architectural objection?",
              options: [
                "Nine services is too few for a modern system",
                "Services cannot be used for internal tools",
                "It pays heavy operational costs for scale it does not need",
                "Service boundaries must always be decided by the database team",
              ],
              answer: 2,
              feedback: [
                "The number of services is not a goal. Fewer is usually better for a small team and small load.",
                "Internal tools can use any style. The objection is about cost versus need, not tool type.",
                "Correct. Copying a design built for a different scale imports its costs without its benefits.",
                "Boundaries follow business capabilities and team structure, not one team's ownership.",
              ],
              explain: "Copying a large organisation's architecture imports costs, such as deployment, monitoring and network failure handling, that a four-person team and 200 users do not justify.",
            },
          ],
          takeaways: [
            "An architectural decision is costly to reverse and moves a system-wide quality.",
            "Every option trades one quality for another; name the cost explicitly.",
            "Decide at the last responsible moment and keep options open behind small interfaces.",
          ],
        },
        {
          id: "quality-attribute-scenarios",
          title: "Quality-attribute scenarios, latency budgets and availability",
          objectives: [
            "Write a measurable quality-attribute scenario",
            "Split an end-to-end latency target into a per-hop budget",
            "Calculate the availability of serial and redundant components",
          ],
          body: `## "It should be fast and reliable"

A product manager asks for a checkout that is "fast and always up". Every engineer nods, and every engineer pictures something different. One thinks fast means under two seconds on average. Another thinks it means under 100 ms for every request. Nobody can test "always up". Vague goals cannot guide decisions, and they cannot tell you when you are done.

## Quality-attribute scenarios

A **quality-attribute scenario** turns a vague wish into a testable statement. A widely used six-part form comes from the Software Engineering Institute's architecture work:

| Part | Checkout example |
|---|---|
| Source | A signed-in customer |
| Stimulus | Submits an order |
| Artifact | The checkout API |
| Environment | Normal load: up to 300 orders per minute |
| Response | Order is accepted and confirmed |
| Response measure | 99% of submissions complete within 800 ms |

You can write scenarios for any quality. An availability scenario might be: "When one database replica fails during peak load, reads continue with no more than 30 seconds of errors." A modifiability scenario might be: "A developer adds a new payment method in under three days without changing the order module."

Scenarios do two jobs. They tell you which qualities matter most, and they become acceptance tests for the architecture.

## Percentiles, not averages

Latency goals use **percentiles**. The p99 is the time that 99% of requests beat. Averages hide pain: if 98 requests take 100 ms and 2 take 5 seconds, the average is about 200 ms, which sounds fine, yet two customers in every hundred wait five seconds. Users who make many requests per page view meet the slow tail far more often than the average suggests.

## Latency budgets

When one request crosses several components, the end-to-end target must be split into a **latency budget** per hop, with headroom.

\`\`\`text
  p99 target for "submit order": 800 ms
  +-----------+   +---------+   +---------+   +-----------+
  | gateway   |-->| orders  |-->| stock   |-->| payment   |
  | 20 ms     |   | 80 ms   |   | 100 ms  |   | 450 ms    |
  +-----------+   +---------+   +---------+   +-----------+
  sum of budgets: 650 ms     headroom: 150 ms
\`\`\`

The payment provider gets the biggest share because you cannot make it faster. Budgets make trade-offs visible: if the stock check needs 300 ms, something else must shrink or the work must move off the critical path, for example into an asynchronous step after the order is accepted.

Treat the sum as a planning guide, not a proof, because percentiles do not add up. If each of four hops is independently slow for 1% of requests, almost 4% of requests meet at least one slow hop. Always measure the end-to-end p99 as well as each hop.

## Availability arithmetic

**Availability** is the fraction of time, or of requests, in which the system works. Engineers talk in "nines". Each extra nine cuts allowed downtime by ten:

\`\`\`javascript
function downtimeMinutesPerMonth(availability) {
  const minutesInMonth = 30 * 24 * 60;
  return (1 - availability) * minutesInMonth;
}
const targets = [0.99, 0.999, 0.9999];
for (const a of targets) {
  const pct = (a * 100).toFixed(2) + "%";
  console.log(pct + " allows " + downtimeMinutesPerMonth(a).toFixed(1) + " min/month");
}
// Output:
// 99.00% allows 432.0 min/month
// 99.90% allows 43.2 min/month
// 99.99% allows 4.3 min/month
\`\`\`

Four minutes a month is less time than it takes most people to notice an alert, open a laptop and log in. That is why each extra nine usually needs automation, redundancy and a lot more money.

**Serial dependencies multiply.** If a request needs the gateway, the orders service and the database, and each is independently available 99.9% of the time, the request succeeds only when all three are up: 0.999 × 0.999 × 0.999, about 99.7%. Adding a dependency never raises availability.

**Redundancy helps.** Two independent replicas, each 99% available, fail together only 1% × 1% = 0.01% of the time, so the pair is 99.99% available. The catch is the word *independent*. Two replicas in the same rack, on the same power supply or running the same buggy release fail together, and the arithmetic no longer applies.

\`\`\`javascript
function serial(parts) {
  return parts.reduce((acc, a) => acc * a, 1);
}
function redundant(a, copies) {
  return 1 - Math.pow(1 - a, copies);
}
console.log("serial: " + (serial([0.999, 0.999, 0.999]) * 100).toFixed(2) + "%");
console.log("pair:   " + (redundant(0.99, 2) * 100).toFixed(2) + "%");
// Output:
// serial: 99.70%
// pair:   99.99%
\`\`\`

## Common mistakes

- **Targets without a load or environment.** "p99 under 800 ms" at 10 orders a minute is a different promise from the same target at 300.
- **Promising more nines than your dependencies have.** A checkout cannot be more available than the payment provider it calls synchronously, unless you design a way to accept orders while the provider is down.
- **Assuming failures are independent.** Shared networks, regions, configuration and deployments create correlated failures.`,
          keyTerms: [
            { term: "Quality-attribute scenario", definition: "Source, stimulus, artifact, environment, response and response measure: a testable quality goal." },
            { term: "Latency budget", definition: "The share of an end-to-end latency target allotted to each component on the request path." },
            { term: "p99", definition: "The 99th percentile: the response time that 99% of requests beat." },
          ],
          exercise: {
            type: "predict",
            title: "Availability of a checkout chain",
            language: "javascript",
            code: `const parts = { gateway: 0.9995, orders: 0.999, database: 0.9995, payments: 0.995 };
let total = 1;
for (const name of Object.keys(parts)) {
  total = total * parts[name];
}
console.log((total * 100).toFixed(2) + "%");`,
            prompt: "Each component is independently available as shown, and a checkout needs all four. What does this print?",
            accept: ["99.30%"],
            explain: "Serial availabilities multiply: 0.9995 × 0.999 × 0.9995 × 0.995 is about 0.99301, printed as 99.30%. The weakest link, the 99.5% payment provider, dominates the result, and the chain is less available than any single part.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement is a usable quality-attribute scenario?",
              options: [
                "The search page should feel fast for every user on every device",
                "At 50 searches/s, 95% of search requests return within 300 ms",
                "Search must run on the fastest database engine we can buy",
                "Search latency must be noticeably improved by the next release",
              ],
              answer: 1,
              feedback: [
                "\"Feel fast\" cannot be measured or tested.",
                "Correct. It names a load, a measurable response and a percentile.",
                "This prescribes a solution rather than stating a measurable goal.",
                "Improved by how much, under what load? It cannot be tested.",
              ],
              explain: "A scenario needs a stimulus, an environment such as load, and a measurable response. Only the 50 searches/s statement has all three.",
            },
            {
              type: "fill",
              prompt: "Two independent replicas are each 99% available. The pair is available unless both fail, so its availability is ____ %.",
              accept: ["99.99", "99.99%"],
              explain: "Both fail together with probability 0.01 × 0.01 = 0.0001, so the pair is available 1 − 0.0001 = 99.99% of the time, as long as the failures really are independent.",
            },
            {
              type: "multi",
              prompt: "Which changes would actually make the availability arithmetic for a redundant pair more trustworthy?",
              options: [
                "Placing the replicas in different availability zones",
                "Rolling out new releases to one replica at a time",
                "Giving both replicas identical hardware from the same batch",
                "Using a single shared configuration file pushed to both at once",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. Separate zones remove shared power and network as a common cause.",
                "Correct. A staggered rollout stops one bad release taking down both copies together.",
                "Identical batches can share a defect, which makes failures more correlated, not less.",
                "A bad config pushed everywhere at once fails both replicas together.",
              ],
              explain: "Redundancy arithmetic assumes independent failures. Anything that removes a shared cause, such as a shared zone or a simultaneous rollout, makes the assumption closer to true.",
            },
          ],
          takeaways: [
            "Turn vague goals into scenarios with a stimulus, environment and measurable response.",
            "Use percentiles for latency, split end-to-end targets into per-hop budgets with headroom, and still measure the whole path.",
            "Serial dependencies multiply availability down; independent redundancy multiplies failure probability down.",
          ],
        },
        {
          id: "capacity-estimation",
          title: "Back-of-the-envelope capacity estimation",
          objectives: [
            "Convert user numbers into average and peak requests per second",
            "Estimate storage growth and bandwidth from stated assumptions",
            "Use Little's law to estimate concurrency",
          ],
          body: `## Why estimate at all?

A neighbourhood marketplace app called Swapshelf lets people list unwanted items and message buyers. The founders ask whether one database server will cope next year. Without numbers, the answer is a feeling. With twenty minutes and a few stated assumptions, it becomes an argument others can check and correct.

Back-of-the-envelope estimation does not predict the future precisely. It tells you the **order of magnitude**: whether you need one server or fifty, megabytes or terabytes. That is enough to rule out designs that are far too small or wildly over-built.

## The method

1. **Write down every assumption**, with a source or a reason. Assumptions you can see can be argued with.
2. **Convert to per-second rates.** A day has 86,400 seconds. Rounding to 100,000 makes mental arithmetic easy, but it understates rates by about 14%, so say so if you do it.
3. **Apply a peak factor.** Traffic is not flat. Evenings, launches and sales concentrate load. A factor of 2 to 10 is common; pick one and say why.
4. **Separate reads from writes.** They scale differently, and many systems read far more than they write.
5. **Round aggressively** and keep one or two significant figures.

## A worked example

Assumptions for Swapshelf next year:

| Assumption | Value | Reason |
|---|---|---|
| Daily active users | 200,000 | Growth plan in the business case |
| Page views per user per day | 30 | Current analytics |
| New listings per user per day | 0.1 | One listing every ten days |
| Size of a listing row | 2 KB | Text fields and metadata |
| Photos per listing | 3 at 300 KB | Compressed by the client |
| Peak factor | 4 | Evening traffic in current data |

The estimator below turns these into rates. Keeping it as code means anyone can change an assumption and rerun it.

\`\`\`javascript
const SECONDS_PER_DAY = 86400;
const a = { dau: 200000, viewsPerUser: 30, listingsPerUser: 0.1,
  rowBytes: 2000, photoBytes: 300000, photosPerListing: 3, peak: 4 };

const readsPerSec = (a.dau * a.viewsPerUser) / SECONDS_PER_DAY;
const writesPerSec = (a.dau * a.listingsPerUser) / SECONDS_PER_DAY;
const listingsPerDay = a.dau * a.listingsPerUser;
const rowGBPerYear = (listingsPerDay * a.rowBytes * 365) / 1e9;
const photoBytesPerDay = listingsPerDay * a.photosPerListing * a.photoBytes;
const photoTBPerYear = (photoBytesPerDay * 365) / 1e12;

const peakReads = readsPerSec * a.peak;
const peakWrites = writesPerSec * a.peak;
console.log("reads/s avg " + readsPerSec.toFixed(0) + ", peak " + peakReads.toFixed(0));
console.log("writes/s avg " + writesPerSec.toFixed(2) + ", peak " + peakWrites.toFixed(2));
console.log("listing rows: " + rowGBPerYear.toFixed(1) + " GB/year");
console.log("photos: " + photoTBPerYear.toFixed(2) + " TB/year");
// Output:
// reads/s avg 69, peak 278
// writes/s avg 0.23, peak 0.93
// listing rows: 14.6 GB/year
// photos: 6.57 TB/year
\`\`\`

The numbers tell a clear story. Fewer than 300 page views per second at peak is well within what one well-indexed relational database and a couple of application servers usually handle. Fewer than one write per second is tiny. Listing rows, at about 15 GB a year, fit comfortably on one machine. The photos are the real growth: several terabytes a year. That points to object storage plus a content delivery network for images, and an ordinary database for everything else. You have found the one part of the design that needs special treatment.

## Bandwidth and concurrency

**Bandwidth** is rate times size. If each page view downloads 500 KB at peak, 278 views/s means about 139 MB/s leaving your servers, most of it photos. That is a strong reason to serve images from a CDN rather than from the application.

**Little's law** links throughput and latency: the average number of requests in the system equals the arrival rate times the average time each spends inside. This estimate treats one page view as one request to the application; if a page makes five API calls, multiply the rate by five. At 278 requests/s with 200 ms per request, about 278 × 0.2 ≈ 56 requests are in flight at once. That number sizes connection pools and worker counts. If latency doubles during an incident, concurrency doubles too, which is how a slow dependency exhausts a connection pool.

## Common mistakes

- **Hiding assumptions.** A result without its assumptions cannot be reviewed or updated.
- **Forgetting the peak.** Averages size a system that falls over every evening.
- **False precision.** Reporting "277.78 requests/s" suggests accuracy you do not have. Round it.
- **Ignoring replication and backups.** Three replicas and 30 days of backups multiply raw storage several times.
- **Skipping the sanity check.** Compare the result with something known, such as current traffic, before trusting it.`,
          keyTerms: [
            { term: "Peak factor", definition: "The ratio between peak and average traffic, used to size for the busiest period." },
            { term: "Little's law", definition: "Average items in a system equal arrival rate times average time in the system (L = λW)." },
            { term: "Order of magnitude", definition: "A power-of-ten scale; estimation aims to land on the right one rather than an exact figure." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a reusable capacity estimator",
            prompt: `Write \`estimate(a)\` for the Swapshelf team. It receives an object with \`dau\`, \`requestsPerUser\`, \`peak\`, \`writesPerUser\` and \`bytesPerWrite\`, and returns an object with:

- \`avgRps\`: average requests per second (use 86,400 seconds per day),
- \`peakRps\`: average times the peak factor,
- \`storageGBPerYear\`: writes per day × bytes per write × 365, in decimal gigabytes (divide by 1e9).

Return raw numbers; do not round. The tests allow a small tolerance.`,
            starter: `function estimate(a) {
  // return { avgRps, peakRps, storageGBPerYear }
  return { avgRps: 0, peakRps: 0, storageGBPerYear: 0 };
}`,
            solution: `function estimate(a) {
  const SECONDS_PER_DAY = 86400;
  const avgRps = (a.dau * a.requestsPerUser) / SECONDS_PER_DAY;
  const peakRps = avgRps * a.peak;
  const writesPerDay = a.dau * a.writesPerUser;
  const storageGBPerYear = (writesPerDay * a.bytesPerWrite * 365) / 1e9;
  return { avgRps, peakRps, storageGBPerYear };
}`,
            tests: [
              { name: "average rps for 864,000 requests a day is 10", check: "Math.abs(estimate({ dau: 86400, requestsPerUser: 10, peak: 3, writesPerUser: 0, bytesPerWrite: 0 }).avgRps - 10) < 1e-9" },
              { name: "peak applies the peak factor", check: "Math.abs(estimate({ dau: 86400, requestsPerUser: 10, peak: 3, writesPerUser: 0, bytesPerWrite: 0 }).peakRps - 30) < 1e-9" },
              { name: "storage for 1,000 writes/day of 1 MB is 365 GB/year", check: "Math.abs(estimate({ dau: 1000, requestsPerUser: 1, peak: 1, writesPerUser: 1, bytesPerWrite: 1e6 }).storageGBPerYear - 365) < 1e-6" },
              { name: "Swapshelf peak is about 278 rps", check: "Math.round(estimate({ dau: 200000, requestsPerUser: 30, peak: 4, writesPerUser: 0.1, bytesPerWrite: 2000 }).peakRps) === 278" },
            ],
            hints: [
              "Requests per day are dau × requestsPerUser. Divide by 86,400 for a per-second rate.",
              "Storage is a daily amount multiplied by 365, then divided by 1e9 to get decimal gigabytes.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your estimate shows 40 average requests/s and 2 TB of new video uploads per month. The rest of the data grows by about 5 GB a month.",
              prompt: "Which design conclusion follows most directly from these numbers?",
              options: [
                "Shard the relational database across several machines now",
                "Move all data to a NoSQL store for better scaling",
                "Treat video specially: object storage plus a CDN",
                "Add a cache in front of every request to cut load",
              ],
              answer: 2,
              feedback: [
                "Forty requests/s and 5 GB a month are small; sharding adds complexity with no need.",
                "Nothing in the numbers shows the relational store struggling with the non-video data.",
                "Correct. Video dominates growth and bandwidth, so it gets dedicated storage and delivery.",
                "At 40 requests/s a cache everywhere adds invalidation problems without a clear benefit.",
              ],
              explain: "Estimation is about finding the part of the system that is out of scale with the rest. Here that is video storage and delivery, not request rate.",
            },
            {
              type: "single",
              prompt: "A service handles 500 requests/s with an average latency of 40 ms. A dependency slows and latency rises to 400 ms at the same arrival rate. By Little's law, what happens to requests in flight?",
              options: [
                "They stay at about 20 with the arrival rate unchanged",
                "They rise tenfold, from about 20 to about 200 requests",
                "They fall as requests queue at the client",
                "They rise from about 2 to about 20",
              ],
              answer: 1,
              feedback: [
                "Little's law multiplies arrival rate by time in system, so longer latency raises concurrency.",
                "Correct. 500 × 0.04 = 20 before; 500 × 0.4 = 200 after. Pools sized for 20 will run out.",
                "Arrival rate is unchanged in the scenario, so in-flight work grows rather than shrinks.",
                "The arithmetic is off by ten: 500 × 0.04 is 20, not 2.",
              ],
              explain: "L = λW. Multiplying latency by ten multiplies in-flight requests by ten, which is how slow dependencies exhaust thread and connection pools.",
            },
          ],
          takeaways: [
            "Write every assumption down so the estimate can be reviewed and rerun.",
            "Convert to per-second rates, apply a peak factor and separate reads from writes.",
            "Look for the part of the system that is out of scale with the rest; it drives the design.",
            "Little's law turns rate and latency into concurrency, which sizes pools and workers.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A ride-sharing startup's architect is deciding whether the driver-location feature should write to the same database as billing. Billing data is small but must never be lost; location updates arrive thousands of times a second and are useless after a minute.",
            prompt: "Which framing of this decision is most useful?",
            options: [
              "Pick the database the team already knows best",
              "Compare options on durability, write throughput and cost of change",
              "Use a single database to keep the whole system as simple as possible",
              "Use two databases, one per microservice",
            ],
            answer: 1,
            feedback: [
              "Familiarity matters, but it is one input. It does not address the very different quality needs.",
              "Correct. The two workloads differ in the qualities they need, so the comparison must name them.",
              "Simplicity is a real quality, but stating it as the only criterion ignores the conflict between the workloads.",
              "Nothing here requires microservices. The question is about the qualities each workload needs.",
            ],
            explain: "Architectural choices are trade-offs between qualities. Naming the competing qualities (durability versus write throughput) makes the options comparable.",
          },
          {
            type: "single",
            prompt: "A request passes through four components in series, each independently 99.9% available. About how available is the request path?",
            options: [
              "99.9%, the same as each component",
              "99.6%",
              "99.99%, with the parts backing each other up",
              "96.0%",
            ],
            answer: 1,
            feedback: [
              "Serial dependencies multiply. The path is less available than any one part.",
              "Correct. 0.999 to the power 4 is about 0.996.",
              "Serial components do not back each other up; each one is another way to fail.",
              "That would be four components at 99% each, not 99.9%.",
            ],
            explain: "Availability of components in series is the product of their availabilities: 0.999⁴ ≈ 0.996.",
          },
          {
            type: "multi",
            prompt: "Which are good reasons to state latency goals as percentiles such as p99 rather than averages?",
            options: [
              "Averages can look healthy while a slow tail hurts real users",
              "Users who make many requests per page meet the tail often",
              "Percentiles are cheaper to compute and store than plain averages",
              "Percentiles prevent spikes",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. A few very slow requests barely move the average.",
              "Correct. A page with 20 backend calls hits a 1-in-100 slow call far more often than 1 in 100 page loads.",
              "Percentiles usually cost more to compute, since they need distributions or histograms.",
              "Measuring the tail does not prevent it; it only makes it visible.",
            ],
            explain: "Percentiles expose the tail that averages hide, and the tail is what heavy users experience.",
          },
          {
            type: "code",
            prompt: "Complete the function so it returns the availability of components in series.",
            language: "javascript",
            code: "function serial(parts) {\n  return parts.reduce((acc, a) => acc ____ a, 1);\n}\nconsole.log(serial([0.99, 0.99]).toFixed(4));",
            accept: ["*"],
            explain: "Serial availability is the product of each part's availability, so the reducer multiplies, starting from 1.",
          },
          {
            type: "fill",
            prompt: "A system receives 100 requests per second and each request spends 0.3 seconds inside it on average. By Little's law about ____ requests are in flight.",
            accept: ["30", "thirty"],
            explain: "L = λW = 100 × 0.3 = 30 concurrent requests.",
          },
          {
            type: "order",
            prompt: "Put the steps of a back-of-the-envelope estimate in a sensible order.",
            items: [
              "Write down each assumption with its source",
              "Convert daily volumes into per-second rates",
              "Apply a peak factor and split reads from writes",
              "Estimate storage and bandwidth from rates and sizes",
              "Sanity-check the result against known traffic",
            ],
            explain: "Assumptions come first so they can be reviewed. Rates and peaks follow, then derived quantities, and finally a sanity check against reality.",
          },
          {
            type: "scenario",
            scenario: "An availability target of 99.99% per month is proposed for an internal reporting tool. The on-call engineer usually takes about 15 minutes to acknowledge and start working on a page.",
            prompt: "What is the most important problem with this target?",
            options: [
              "About 4 min/month is less than one human response",
              "Internal tools are legally barred from having availability targets",
              "99.99% is lower than what any modern cloud service can offer",
              "Monthly targets are less strict than yearly targets",
            ],
            answer: 0,
            feedback: [
              "Correct. A single incident handled by a human would spend the whole month's budget several times over.",
              "There is no such rule. The issue is whether the target is achievable and worth the cost.",
              "Many managed services publish targets at or below this level; it is demanding, not low.",
              "Shorter windows are usually stricter, since one bad day has nowhere to hide.",
            ],
            explain: "Each nine cuts allowed downtime by ten. 99.99% allows about 4.3 minutes a month, so a human-speed response cannot meet it without automation and redundancy.",
          },
        ],
      },
    },
    {
      id: "architectural-styles",
      title: "Architectural styles",
      summary: "Compare layered and modular monoliths, microservices and event-driven designs, including their real costs and when not to use them.",
      lessons: [
        {
          id: "layered-and-modular-monolith",
          title: "Layered and modular monoliths",
          objectives: [
            "Describe the layered style and its typical failure mode",
            "Explain how a modular monolith slices by business capability",
            "Judge when a monolith is the right starting point",
          ],
          body: `## The four-year-old application

A regional veterinary chain runs one web application for bookings, medical records, invoicing and stock. It started clean, with a classic three-layer structure. Four years later, adding a "pet insurance claim" feature means touching 23 files across every layer, two developers keep breaking each other's work, and nobody can say which code is allowed to read the invoices table. The team's first instinct is to "split it into microservices". Before doing that, it is worth understanding what went wrong inside the monolith, because splitting a tangled system usually produces a tangled *distributed* system.

## The layered style

The **layered style** organises code by technical role:

\`\`\`text
  +------------------------------------------+
  | presentation  (controllers, templates)   |
  +------------------------------------------+
  | application / business logic (services)  |
  +------------------------------------------+
  | data access   (repositories, SQL)        |
  +------------------------------------------+
  | database                                 |
  +------------------------------------------+
  each layer calls only the layer below it
\`\`\`

Layers are easy to learn and give a clear place for each kind of code. Their weakness is that a single business feature is smeared across every layer. Nothing in the structure says that invoicing code should not reach into medical-records tables, so over time everything depends on everything. The layers are clean; the *features* are not.

## The modular monolith

A **modular monolith** is still one deployable application with one database server, but it is divided by **business capability** instead of, or as well as, technical layer:

\`\`\`text
  +------------------ one deployable ------------------+
  | +-----------+   +-----------+   +---------------+  |
  | | bookings  |-->| records   |   | invoicing     |  |
  | | api | db  |   | api | db  |<--| api | db      |  |
  | +-----------+   +-----------+   +---------------+  |
  |  modules call each other only via public APIs      |
  +----------------------------------------------------+
\`\`\`

Each module owns its tables, which may live in a separate schema of the same database, and exposes a small public interface. Other modules call that interface and never touch the tables directly. Inside a module you can still use layers.

The key word is **enforced**. A folder called \`invoicing\` does nothing if any file can import any other. Teams enforce boundaries with build rules, lint rules or architecture tests that fail when a forbidden dependency appears. How to design those module boundaries and the dependency rule inside a code base is covered in depth in [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code). This lesson stays at the system level: why the style exists and when to choose it.

## Why start here

A modular monolith keeps the cheap parts of a monolith and fixes the expensive part:

| Concern | Tangled monolith | Modular monolith | Microservices |
|---|---|---|---|
| Deploy | One unit | One unit | Many units |
| Calls between parts | In-process | In-process | Network |
| Transactions across parts | Easy | Possible, but discouraged | Hard (sagas) |
| Boundaries | Implicit, eroding | Explicit, enforced | Explicit, enforced by the network |
| Independent scaling | No | No | Yes |
| Operational cost | Low | Low | High |

In-process calls do not time out, do not need retries and are not split by network partitions. One deployment pipeline and one log stream are much easier to run. If a boundary turns out wrong, moving code between modules is a refactor, not a migration between two services with their own data stores.

There is an evolutionary bonus too. A module with its own data and a narrow API is already most of the way to being a service. If one capability later needs independent scaling or a separate release cadence, you can extract it with far less risk than carving it out of a tangle.

## When not to use it

- **Very different runtime needs.** If one part needs GPUs, or must scale to hundreds of instances while the rest needs two, one deployable forces them to scale together.
- **Many independent teams.** Thirty teams releasing one artifact queue behind each other's changes and test failures. Some separation of deployment becomes worth its cost.
- **Different reliability or security zones.** Card-payment handling may need to run in a separately audited, isolated environment.

## Common mistakes

- **Modules that share tables.** If two modules write the same table, the boundary is fiction. Pick one owner.
- **"Shared" or "common" modules that grow without limit.** They become the new tangle. Keep them small and stable.
- **Splitting before understanding.** If you cannot draw clean module boundaries inside one process, you will not draw clean service boundaries across a network.`,
          keyTerms: [
            { term: "Layered style", definition: "Organising code by technical role, with each layer calling only the one below." },
            { term: "Modular monolith", definition: "One deployable divided into business-capability modules with enforced public interfaces and owned data." },
            { term: "Business capability", definition: "Something the business does, such as invoicing or bookings, used as a unit of ownership." },
          ],
          exercise: {
            type: "match",
            title: "Match the style to its trait",
            prompt: "Match each architectural style or term to the statement that best describes it.",
            pairs: [
              ["Layered monolith", "Organised by technical role; one feature touches every layer"],
              ["Modular monolith", "One deployable split by business capability with enforced APIs"],
              ["Microservices", "Independently deployable units that talk over the network"],
              ["Tangled monolith", "Any code may call any other code or read any table"],
            ],
            explain: "Layered and modular monoliths are both single deployables; the difference is whether the main division follows technical roles or business capabilities. Microservices move the boundary onto the network, and a tangled monolith has no enforced boundaries at all.",
          },
          check: [
            {
              type: "single",
              prompt: "In a modular monolith, what makes a module boundary real rather than decorative?",
              options: [
                "Each module lives in its own folder with a clear name",
                "A build or test rule fails when code bypasses a module's public API",
                "Each module is written by a different developer",
                "Modules are deployed in separate containers",
              ],
              answer: 1,
              feedback: [
                "Folders are a convention. Without enforcement, imports across them creep in.",
                "Correct. Automated enforcement is what stops boundaries eroding over time.",
                "Ownership helps, but people move on and nothing stops a cross-boundary import.",
                "Separate containers would make them services, not modules of one monolith.",
              ],
              explain: "Boundaries survive only when something checks them automatically, such as an architecture test or a dependency lint rule.",
            },
            {
              type: "scenario",
              scenario: "A team of six runs a modular monolith for a language-learning site. One module transcodes uploaded audio, needs 20 times the CPU of the rest at peak and is updated weekly; everything else is updated daily.",
              prompt: "What is the most reasonable next step?",
              options: [
                "Split every module into a separate microservice",
                "Keep everything in one deployable and buy bigger servers",
                "Extract only the audio module into its own deployable",
                "Merge the audio code into the other modules",
              ],
              answer: 2,
              feedback: [
                "Only one module has different runtime needs. Splitting all of them pays costs with no benefit.",
                "Scaling everything for one module's CPU peak wastes money, and it couples their releases.",
                "Correct. The audio module has a clear runtime reason to scale separately, and its boundary already exists.",
                "Merging removes the boundary that makes extraction cheap, and does not address the CPU need.",
              ],
              explain: "Extract a service when one capability has a concrete reason, such as different scaling, to run separately. A clean module boundary makes that extraction cheap.",
            },
          ],
          takeaways: [
            "Layers organise by technical role; modular monoliths organise by business capability.",
            "Boundaries only hold when tooling enforces them.",
            "A modular monolith is a strong default and a cheap stepping stone to services.",
          ],
        },
        {
          id: "microservices",
          title: "Microservices: real costs and good boundaries",
          objectives: [
            "List the concrete costs microservices add",
            "Draw service boundaries around business capabilities and data ownership",
            "Apply Conway's law when planning services and teams",
          ],
          body: `## A tempting split

An online bookshop with eight engineers splits its monolith into twelve services in one quarter: catalogue, search, cart, pricing, promotions, orders, payments, stock, shipping, reviews, users and notifications. Three months later, a page that used to make one database query makes nine network calls. A promotion change needs coordinated releases of pricing, cart and orders. Every incident starts with twenty minutes of working out which service actually failed. The team has built a **distributed monolith**: all the costs of distribution, none of the independence.

## What microservices are for

A **microservice** is a small, independently deployable service that owns one business capability and its data. The benefits are real when you need them:

- **Independent deployment.** A team can release its service many times a day without coordinating with others.
- **Independent scaling.** The search service can run 40 instances while the reviews service runs two.
- **Fault isolation.** A crash in reviews does not take down checkout, if the callers are designed for it.
- **Technology freedom.** A service can use the store or language that suits its job.

## What they cost

Each benefit is paid for with problems that a single process does not have:

| Cost | What it means in practice |
|---|---|
| Network calls | Every call can time out, fail halfway or arrive twice |
| Distributed data | No transactions across services; joins become API calls |
| Consistency | Data in different services is briefly out of step |
| Operations | Pipelines, dashboards, alerts and on-call for each service |
| Debugging | One user request spans many logs; you need tracing |
| Versioning | Changing an API means supporting old and new clients |
| Testing | Integration needs contract tests or shared environments |

The well-known fallacies of distributed computing, such as "the network is reliable" and "latency is zero", are exactly the assumptions a monolith lets you make and microservices take away.

## Drawing boundaries

Good boundaries make most changes local to one service. Three heuristics help:

1. **Business capability, not technical layer.** "Shipping" is a good service. "Database service" or "validation service" is not, because every feature needs it.
2. **One owner per piece of data.** Each table has exactly one service that writes it. Others ask that service or keep a read-only copy fed by its events.
3. **High cohesion inside, few calls across.** If two services must call each other on every request, or always change together, they are probably one service.

\`\`\`text
  bad: split by layer          good: split by capability
  +------+ +------+ +-----+    +--------+ +-------+ +------+
  | UI   | | logic| | data|    | orders | | stock | | ship |
  +------+ +------+ +-----+    | api+db | | api+db| |api+db|
  every feature crosses all    +--------+ +-------+ +------+
\`\`\`

## Conway's law

Melvin Conway observed that organisations design systems that mirror their own communication structure. If three teams build an online shop, expect roughly three major parts, with interfaces shaped by how those teams talk to each other. For microservices, this means service boundaries and team boundaries must agree. A service owned jointly by two teams becomes a negotiation; a team that owns five unrelated services becomes a bottleneck. Some organisations deliberately shape teams to get the architecture they want, a move often called the *inverse Conway manoeuvre*.

The practical rule: **one team should be able to change, deploy and operate a service without waiting for another team.** If that is not true, the boundary is in the wrong place, or the organisation is.

## When not to use them

- **Small teams.** With fewer engineers than services, everyone is on call for everything and independence buys little.
- **Unclear domains.** In a new product, boundaries move every month. Moving a boundary between modules is a refactor; between services, it is a data migration.
- **No operational maturity.** Without automated deployment, central logging, tracing and alerting, many services means many blind spots.
- **Strong cross-entity transactions.** If most operations must update several capabilities atomically, splitting them forces you into sagas everywhere.

## Common mistakes

- **Shared database between services.** It couples schemas and releases, which defeats independent deployment.
- **Chatty synchronous chains.** A request that calls A, which calls B, which calls C, multiplies latency and availability risk, as you calculated in the first module.
- **Nano-services.** Services so small that a single feature always spans several of them.`,
          keyTerms: [
            { term: "Distributed monolith", definition: "Services that must be changed and deployed together: distribution's costs without its independence." },
            { term: "Conway's law", definition: "Systems tend to mirror the communication structure of the organisations that build them." },
            { term: "Data ownership", definition: "The rule that exactly one service writes a given piece of data; others read through it or from its events." },
          ],
          exercise: {
            type: "reflect",
            title: "Should this split happen?",
            prompt: "Think of an application you have worked on, or use the online bookshop from the lesson. Pick one candidate service you might extract. Argue for and against extracting it, using the cost table and boundary heuristics. End with a recommendation and the one piece of evidence that would change your mind.",
            guidance: `A strong answer:

- names the business capability and the data the new service would own, and confirms that no other part writes that data;
- identifies at least two costs from the table that would actually bite, such as new network calls on a hot path or a lost transaction;
- states a concrete benefit, such as different scaling needs or a different release cadence, with numbers if possible;
- considers team ownership (Conway's law): which team would run it, and whether they could deploy alone;
- ends with a clear recommendation and a falsifiable condition, for example "if the search load stays under 50 requests/s, keep it as a module".`,
          },
          check: [
            {
              type: "multi",
              prompt: "Which signs suggest a set of services is really a distributed monolith?",
              options: [
                "Most features need coordinated releases of several services",
                "Several services read and write the same database tables",
                "Each service has its own deployment pipeline and its own dashboards",
                "Services publish events that others consume",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. Needing lock-step releases means the services are not independent.",
                "Correct. A shared schema couples services at the data level.",
                "Separate pipelines are a sign of independence, not of coupling.",
                "Publishing events is a normal way to decouple services.",
              ],
              explain: "A distributed monolith shows up as coordinated releases and shared data. Independent pipelines and event publishing are normal for genuinely independent services.",
            },
            {
              type: "single",
              prompt: "Which proposed service is most likely to have a good boundary?",
              options: [
                "A validation service that all other services call before saving",
                "A shipping service that owns shipments and carrier integrations",
                "A database service that runs SQL on behalf of other services",
                "A utilities service for date formatting and string helpers",
              ],
              answer: 1,
              feedback: [
                "Validation is needed by every feature, so every change touches it. That is a technical layer.",
                "Correct. Shipping is a business capability with data it alone owns.",
                "This is a shared data layer behind an API; it couples every service's schema.",
                "Shared helpers belong in a library, not a networked service.",
              ],
              explain: "Boundaries around business capabilities with their own data keep most changes local. Technical layers spread every feature across many services.",
            },
            {
              type: "fill",
              prompt: "The observation that systems tend to mirror the communication structure of the organisation that designs them is known as ____ law.",
              accept: ["Conway's", "Conway’s", "Conway", "Conways"],
              explain: "Conway's law, after Melvin Conway, links team structure and system structure. Service boundaries work best when they match team boundaries.",
            },
          ],
          takeaways: [
            "Microservices buy independent deployment and scaling at the price of network, data and operational complexity.",
            "Draw boundaries around business capabilities with exactly one owner per piece of data.",
            "Align service boundaries with team boundaries, or expect Conway's law to fight you.",
          ],
        },
        {
          id: "event-driven-messaging",
          title: "Event-driven systems and messaging",
          objectives: [
            "Choose between a work queue and publish/subscribe",
            "Compare choreography and orchestration for multi-step processes",
            "Write a consumer that is safe under at-least-once delivery",
          ],
          body: `## Checkout is slow because of email

A concert-merchandise shop sends a confirmation email, updates loyalty points and notifies the warehouse inside the checkout request. When the email provider has a slow afternoon, checkout p99 jumps from 400 ms to 6 seconds, and some orders fail even though payment succeeded. None of those three tasks needs to finish before the customer sees "thank you". They are side effects that can happen a few seconds later.

**Messaging** lets a service hand work to others without waiting for it. The checkout service records the order, publishes an \`OrderPlaced\` message and returns. Other components react in their own time.

## Queues and publish/subscribe

Two shapes cover most needs:

\`\`\`text
  work queue (one consumer per message)
  producer --> [ m3 m2 m1 ] --> worker A
                           \\--> worker B   (compete)

  publish/subscribe (every subscriber gets a copy)
  publisher --> topic --+--> email service
                        +--> loyalty service
                        +--> warehouse service
\`\`\`

- A **work queue** spreads tasks across competing workers. Each message is handled by one of them. Use it for jobs such as resizing images or sending one email.
- **Publish/subscribe** delivers a copy of each event to every subscriber. Use it when several independent parts react to the same fact, such as an order being placed.

Messages decouple *time* as well as code: if the loyalty service is down for ten minutes and its subscription is durable, its messages wait and are processed when it returns. Checkout never noticed. Check this setting, because some publish/subscribe systems drop messages for subscribers that are offline.

## Choreography or orchestration

When a process has several steps across services, there are two ways to coordinate it:

| | Choreography | Orchestration |
|---|---|---|
| How | Each service reacts to events and emits new ones | A coordinator tells each service what to do next |
| Process visible in | Many places | One place |
| Coupling | Services know event names | Orchestrator knows every step |
| Good for | Simple fan-out side effects | Multi-step flows with compensation |
| Risk | Hard to see or change the whole flow | Orchestrator becomes a bottleneck or a god service |

Choreography suits "when an order is placed, several things happen". Orchestration suits "reserve stock, then take payment, then book a courier, and undo earlier steps if a later one fails". You will work through that second kind, called a saga, in the module on reliability.

## At-least-once delivery

Most brokers guarantee **at-least-once delivery**: a message is redelivered if the consumer does not acknowledge it in time. The consumer might have done the work and crashed just before acknowledging, so the work arrives again. Duplicates are not a rare bug; they are part of the contract.

The answer is an **idempotent consumer**: processing the same message twice has the same effect as processing it once. A simple way is to record the IDs of messages already handled, ideally in the same transaction as the work itself:

\`\`\`javascript
function makeLoyaltyConsumer() {
  const processed = new Set();
  const points = {};
  function handle(msg) {
    if (processed.has(msg.id)) return "skipped " + msg.id;
    points[msg.customer] = (points[msg.customer] || 0) + msg.amount;
    processed.add(msg.id);
    return "applied " + msg.id;
  }
  return { handle, points };
}
const consumer = makeLoyaltyConsumer();
const deliveries = [
  { id: "m1", customer: "ana", amount: 10 },
  { id: "m2", customer: "ana", amount: 5 },
  { id: "m1", customer: "ana", amount: 10 },
];
for (const d of deliveries) console.log(consumer.handle(d));
console.log("ana has " + consumer.points.ana + " points");
// Output:
// applied m1
// applied m2
// skipped m1
// ana has 15 points
\`\`\`

In a real system the processed-ID set lives in the database, and the insert into it happens in the same transaction as the points update. If they are separate, a crash between them reintroduces the bug.

## Ordering

Brokers usually preserve order only within a partition or key, not globally. If "address changed" and "order shipped" for the same customer must be processed in order, route both by customer ID so they land in the same ordered stream. Design consumers to cope with events for *different* keys arriving in any order.

A late duplicate can also overwrite newer data, even when the handler only sets a value: "set A", "set B", then a second copy of "set A" leaves the old value in place. Carry a version number in the event and ignore anything older than what you have stored.

## When not to use it

- **The caller needs the result now.** Checking a password or quoting a price is a request and response, not an event.
- **Simple systems.** A broker is one more thing to run, secure and monitor. A database table polled by a worker is often enough at small scale.
- **Hidden flows.** If nobody can explain which services react to an event, debugging an incident becomes archaeology. Keep a catalogue of events and their consumers.

Failed messages that keep failing should not block the queue forever. After a few attempts, move them to a **dead-letter queue** where a person or tool can inspect them.`,
          keyTerms: [
            { term: "Publish/subscribe", definition: "A messaging pattern where every subscriber receives its own copy of each published event." },
            { term: "Idempotent consumer", definition: "A message handler for which processing the same message twice has the same effect as processing it once." },
            { term: "Dead-letter queue", definition: "A holding queue for messages that failed repeatedly, kept for inspection instead of blocking others." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An idempotent stock-reservation consumer",
            prompt: `Messages arrive at least once. Write \`makeConsumer()\` that returns an object with:

- \`handle(msg)\`: \`msg\` has \`id\`, \`sku\` and \`qty\`. The first time an \`id\` is seen, subtract \`qty\` from \`stock[msg.sku]\` and return \`"applied"\`. A repeated \`id\` must change nothing and return \`"duplicate"\`.
- \`stock\`: an object that starts as \`{ mug: 10, shirt: 5 }\`.`,
            starter: `function makeConsumer() {
  const stock = { mug: 10, shirt: 5 };
  function handle(msg) {
    stock[msg.sku] -= msg.qty;
    return "applied";
  }
  return { handle, stock };
}`,
            solution: `function makeConsumer() {
  const stock = { mug: 10, shirt: 5 };
  const seen = new Set();
  function handle(msg) {
    if (seen.has(msg.id)) return "duplicate";
    stock[msg.sku] -= msg.qty;
    seen.add(msg.id);
    return "applied";
  }
  return { handle, stock };
}`,
            tests: [
              { name: "first delivery is applied", check: "(() => { const c = makeConsumer(); return c.handle({ id: 'a', sku: 'mug', qty: 2 }) === 'applied' && c.stock.mug === 8; })()" },
              { name: "redelivery changes nothing", check: "(() => { const c = makeConsumer(); c.handle({ id: 'a', sku: 'mug', qty: 2 }); const r = c.handle({ id: 'a', sku: 'mug', qty: 2 }); return r === 'duplicate' && c.stock.mug === 8; })()" },
              { name: "different ids both apply", check: "(() => { const c = makeConsumer(); c.handle({ id: 'a', sku: 'shirt', qty: 1 }); c.handle({ id: 'b', sku: 'shirt', qty: 1 }); return c.stock.shirt === 3; })()" },
              { name: "consumers do not share state", check: "(() => { const c1 = makeConsumer(); c1.handle({ id: 'z', sku: 'mug', qty: 1 }); const c2 = makeConsumer(); return c2.handle({ id: 'z', sku: 'mug', qty: 1 }) === 'applied'; })()" },
            ],
            hints: [
              "Keep a Set of message IDs inside makeConsumer, next to stock.",
              "Check the set before changing stock, and add the ID only after the change.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "When a customer signs up, three independent things must happen: a welcome email, a CRM record and an analytics event. None needs to finish before the sign-up page responds.",
              prompt: "Which design fits best?",
              options: [
                "Call all three services synchronously from the sign-up handler",
                "Publish one UserSignedUp event that all three subscribe to",
                "Put one message on a work queue for the three to compete over",
                "Have the email service call CRM, which then calls analytics",
              ],
              answer: 1,
              feedback: [
                "Synchronous calls put three extra dependencies on the sign-up path's latency and availability.",
                "Correct. Each subscriber gets its own copy and works independently.",
                "With a work queue only one of the three would receive the message.",
                "A chain couples three unrelated services and fails if any link fails.",
              ],
              explain: "Several independent reactions to one fact is the classic publish/subscribe case.",
            },
            {
              type: "single",
              prompt: "A broker promises at-least-once delivery. What must a consumer that adds loyalty points do?",
              options: [
                "Acknowledge every message before processing it",
                "Record processed message IDs atomically with the points change",
                "Ask the broker to switch to exactly-once mode",
                "Process each message twice and divide the result by two",
              ],
              answer: 1,
              feedback: [
                "Acknowledging first turns duplicates into lost messages if the consumer then crashes.",
                "Correct. An atomic record of processed IDs makes redelivery harmless.",
                "Even brokers that advertise exactly-once rely on idempotent processing at the edges.",
                "Duplicates are not guaranteed, so dividing would corrupt the normal case.",
              ],
              explain: "Under at-least-once delivery, the consumer must be idempotent. Storing the processed ID in the same transaction as the effect closes the crash window.",
            },
          ],
          takeaways: [
            "Use work queues to share tasks and publish/subscribe to fan out events.",
            "Choreography suits simple fan-out; orchestration suits multi-step flows with compensation.",
            "At-least-once delivery means duplicates will happen, so consumers must be idempotent.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A five-person startup is building a new product whose features change weekly as they learn from customers. An adviser recommends microservices so they \"won't have to rewrite later\".",
            prompt: "What would you recommend?",
            options: [
              "A modular monolith with enforced module boundaries",
              "Microservices from the start, one per feature",
              "A single layered monolith with no module boundaries",
              "Serverless functions, one per HTTP endpoint",
            ],
            answer: 0,
            feedback: [
              "Correct. Boundaries in an unclear domain will move, and moving them inside one deployable is a refactor.",
              "Weekly-changing boundaries across services become repeated data migrations for a five-person team.",
              "This avoids distribution costs but lets features tangle, which is the problem modules solve.",
              "One function per endpoint is a layer split by URL, not by capability, and multiplies deployment units.",
            ],
            explain: "With a small team and an unclear domain, a modular monolith keeps change cheap while preparing clean seams for later extraction.",
          },
          {
            type: "single",
            prompt: "Which statement about Conway's law is accurate?",
            options: [
              "System structure tends to mirror the organisation's communication structure",
              "Every service must be owned by exactly one developer",
              "Monoliths are always cheaper than microservices",
              "Teams should be reorganised every time an API changes",
            ],
            answer: 0,
            feedback: [
              "Correct. That is the observation Conway made.",
              "Conway's law is about communication structures, not single-person ownership.",
              "Conway's law says nothing about relative cost.",
              "It suggests aligning teams and boundaries, not constant reorganisation.",
            ],
            explain: "Conway's law links system structure to communication structure, which is why service and team boundaries should agree.",
          },
          {
            type: "multi",
            prompt: "Which costs appear when one in-process call becomes a network call to another service?",
            options: [
              "The call can time out or fail partway",
              "A transaction can no longer span both sides",
              "The function name must change to describe the remote call",
              "The code must move to a new language",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Network calls introduce partial failure and latency.",
              "Correct. Each service owns its data, so one local transaction cannot cover both.",
              "Names are a local choice; nothing about the network forces a rename.",
              "Services can use the same language; technology freedom is optional.",
            ],
            explain: "Distribution adds partial failure and removes cross-boundary transactions. Language and naming are unaffected.",
          },
          {
            type: "debug",
            prompt: "This consumer should apply each message once even when the broker redelivers it. Click the line with the bug.",
            language: "javascript",
            code: "const seen = new Set();\nconst balance = { ana: 0 };\nfunction handle(msg) {\n  if (!seen.has(msg.id)) return \"duplicate\";\n  balance[msg.who] += msg.amount;\n  seen.add(msg.id);\n  return \"applied\";\n}\nhandle({ id: \"m1\", who: \"ana\", amount: 5 });\nhandle({ id: \"m1\", who: \"ana\", amount: 5 });",
            answerLine: 4,
            fix: "if (seen.has(msg.id)) return \"duplicate\";",
            explain: "The condition is inverted: every new message is rejected as a duplicate and nothing is ever applied. It should skip only IDs that are already in the set.",
          },
          {
            type: "single",
            prompt: "A multi-step flow must reserve stock, take payment and book a courier, undoing earlier steps if a later one fails. Which coordination style usually fits best?",
            options: [
              "Choreography, with each service reacting to the last event",
              "Orchestration, with one coordinator that tracks every step",
              "A shared database table that all three services update",
              "Synchronous calls from the browser to each service in turn",
            ],
            answer: 1,
            feedback: [
              "Choreography can work, but compensation logic ends up scattered and the flow is hard to see.",
              "Correct. A coordinator keeps the whole flow and its compensations in one visible place.",
              "A shared table couples the services' data and does not handle compensation.",
              "The browser can disappear mid-flow, leaving steps half done with no one to undo them.",
            ],
            explain: "Orchestration makes multi-step flows with compensation visible and testable in one place.",
          },
          {
            type: "short",
            prompt: "A colleague says: \"Our broker is reliable, so our consumers don't need to handle duplicates.\" Explain why this is wrong and what you would do.",
            modelAnswer: "Reliable brokers usually guarantee at-least-once delivery. If a consumer does the work but crashes or times out before acknowledging, the broker redelivers the message, so duplicates are part of normal operation. Make consumers idempotent, for example by storing processed message IDs in the same transaction as the effect, or by making the operation naturally idempotent, such as setting a value instead of incrementing it, with a version check so that a late duplicate cannot overwrite newer data.",
            keyPoints: [
              "At-least-once delivery means redelivery after a missed acknowledgement",
              "A crash between doing work and acknowledging produces a duplicate",
              "Consumers must be idempotent",
              "Record processed IDs atomically with the effect, or use naturally idempotent operations that ignore older versions",
            ],
          },
        ],
      },
    },
    {
      id: "data-at-scale",
      title: "Data at scale",
      summary: "Choose storage by access pattern, then use replication, partitioning, consistency models and caching deliberately.",
      lessons: [
        {
          id: "storage-by-access-pattern",
          title: "Choosing storage by access pattern",
          objectives: [
            "Describe a workload by its access pattern before choosing a store",
            "Match common access patterns to families of data stores",
            "Weigh the operational cost of adding another store",
          ],
          body: `## One database for everything

A fitness app called Stride keeps everything in one relational database: user profiles, workouts, a feed of friends' activity, GPS points recorded every second during runs, full-text search over route names, and the uploaded route photos as binary columns. At 50,000 users it struggles. GPS inserts compete with feed queries for the same disk. Backups take four hours because of the photos. A search for "riverside loop" scans millions of rows.

The database is not bad. It is being asked to serve six very different **access patterns** at once, and one of them, GPS points, dwarfs the others in volume.

## Describe the access pattern first

Before naming a technology, answer these questions for each kind of data:

1. **How is it read?** By a single key, by a range (all points for run 812 in time order), by arbitrary filters, by full-text relevance, or in large scans for analytics?
2. **How is it written?** Rarely updated records, or a constant stream of appends?
3. **What is the read/write ratio** and the peak rate of each, from your estimate?
4. **How big does it get**, and how fast? Does old data still matter?
5. **What consistency does it need?** Must a reader see the latest write, or is a few seconds old fine?
6. **What relationships and transactions** span this data and other data?

## Store families and what they are good at

| Store family | Good at | Weak at | Stride example |
|---|---|---|---|
| Relational (SQL) | Transactions, joins, flexible queries, constraints | Huge write streams on one node | Users, workouts, friendships |
| Key-value | Very fast get/put by key, simple scaling | Queries by anything but the key | Sessions, rate-limit counters |
| Document | Nested records read and written whole | Cross-document joins and constraints | Workout plans with nested steps |
| Wide-column / time-series | High-rate appends, range reads by key and time | Ad-hoc joins, frequent updates | GPS points per run |
| Search index | Full-text relevance, faceting, fuzzy match | Being the source of truth | Route name search |
| Object storage | Large files, cheap, durable | Low-latency small reads, queries | Route photos |
| Columnar / analytical | Scans and aggregates over billions of rows | Single-row lookups and updates | Monthly activity reports |

These are families, not products. Many products blur the lines: relational databases have JSON columns and decent full-text search, and some document stores support transactions. Start from the pattern, then check whether the store you already run handles it well enough.

\`\`\`text
  Stride, after the redesign
  +--------+      +--------------+     +----------------+
  | API    |----->| relational   |     | object storage |
  |        |      | users, runs  |     | photos (+CDN)  |
  |        |      +--------------+     +----------------+
  |        |----->| time-series  |     | search index   |
  +--------+      | GPS points   |     | fed by events  |
                  +--------------+     +----------------+
\`\`\`

## Relational is a strong default

For most new systems, a relational database is the right first choice. It gives you transactions, constraints that protect data quality, flexible queries for questions you have not thought of yet, and decades of operational knowledge. Your capacity estimate from the first module will often show that one well-indexed instance with a replica handles years of growth.

Move a workload out only when the estimate or production metrics show a specific pattern the relational store serves badly, such as Stride's GPS stream or its photos.

## The cost of every extra store

Using several stores, sometimes called *polyglot persistence*, has real costs:

- **Operations.** Each store needs backups, upgrades, monitoring, security patches and someone who understands its failure modes.
- **Consistency between stores.** If route names live in the relational database and in the search index, they will disagree for a while after every update. You need a pipeline, usually driven by events, and a plan for when it lags or breaks.
- **Skills.** A store nobody on the team understands deeply will surprise you in an incident.

A useful rule: one **source of truth** per piece of data, and every other copy is a derived view that can be rebuilt from it. Stride's search index is rebuilt from the relational routes table; if the index is corrupted, you reindex rather than restore.

## Common mistakes

- **Choosing by popularity.** "Everyone uses X" says nothing about your access pattern.
- **Large binary files in the database.** They bloat backups and replication. Store files in object storage and keep a reference in the database.
- **Using a search index or cache as the source of truth.** Derived stores can lose data on rebuild; they must be reproducible.
- **Premature specialisation.** Adding a document store for one nested object that a JSON column would handle.`,
          keyTerms: [
            { term: "Access pattern", definition: "How data is read and written: by key or range, at what rate, how large and how consistent." },
            { term: "Source of truth", definition: "The one authoritative store for a piece of data, from which all other copies are derived." },
            { term: "Polyglot persistence", definition: "Using several kinds of data store in one system, each for the workloads it suits." },
          ],
          exercise: {
            type: "classify",
            title: "Which store family fits?",
            prompt: "Sort each workload into the store family that best fits its access pattern.",
            categories: ["Relational database", "Key-value store", "Search index", "Object storage"],
            items: [
              { text: "Customer orders with line items that must be updated in one transaction", category: "Relational database" },
              { text: "Login sessions looked up by session ID on every request", category: "Key-value store" },
              { text: "Finding recipes whose text fuzzily matches \"chiken curry\"", category: "Search index" },
              { text: "Original 20 MB photos uploaded by users", category: "Object storage" },
              { text: "Per-user request counters for a rate limiter", category: "Key-value store" },
              { text: "Invoices joined to customers and payments for accounting reports", category: "Relational database" },
              { text: "Exported PDF statements kept for seven years", category: "Object storage" },
              { text: "Ranking help-centre articles by relevance to a typed question", category: "Search index" },
            ],
            explain: "Transactions and joins point to relational stores. Single-key lookups at high rate suit key-value stores. Relevance and fuzzy matching are the job of a search index. Large, rarely changed files belong in object storage with a reference in the database.",
          },
          check: [
            {
              type: "single",
              prompt: "A team wants to add a document database for a settings object that is read and written whole, about 2 KB per user, alongside their relational database. What is the strongest objection?",
              options: [
                "Document databases cannot store nested objects",
                "A JSON column likely serves this pattern without a second store",
                "Settings must always live in a key-value store",
                "Relational databases cannot hold more than a few kilobytes per row",
              ],
              answer: 1,
              feedback: [
                "Nested objects are exactly what document stores do well.",
                "Correct. The pattern is simple and small; a new store's operational cost is not justified.",
                "No such rule exists; the access pattern decides.",
                "Relational rows and JSON columns handle far more than 2 KB.",
              ],
              explain: "Every extra store costs operations and consistency work. Add one only when the existing store serves the pattern badly.",
            },
            {
              type: "scenario",
              scenario: "A product search index was accidentally deleted during maintenance. The product catalogue lives in a relational database and the index is fed by product-change events.",
              prompt: "What does good design make possible here?",
              options: [
                "Restoring the index from last week's index backup only",
                "Rebuilding the index from the relational source of truth",
                "Copying search results cached in users' browsers back to the server",
                "Accepting permanent loss of products that were only in the index",
              ],
              answer: 1,
              feedback: [
                "A week-old backup would miss recent changes; the database already has the truth.",
                "Correct. A derived view can always be rebuilt from its source of truth.",
                "Browser caches are partial and untrusted; they are not a recovery source.",
                "If products existed only in the index, it was wrongly used as a source of truth.",
              ],
              explain: "Keep one source of truth per piece of data and treat search indexes and caches as rebuildable views.",
            },
          ],
          takeaways: [
            "Describe reads, writes, size, growth and consistency before naming a technology.",
            "Relational databases are a strong default; move a workload out only for a specific pattern.",
            "Keep one source of truth per piece of data and treat other stores as rebuildable views.",
          ],
        },
        {
          id: "replication-partitioning-consistency",
          title: "Replication, partitioning and consistency",
          objectives: [
            "Explain leader-follower replication and the replication-lag problem",
            "Compare hash and range partitioning and handle hot keys",
            "State the CAP and PACELC trade-offs accurately",
          ],
          body: `## "I saved it, then it vanished"

A recipe site adds two read replicas to handle traffic. Soon, support tickets arrive: users edit a recipe, press save, are redirected to the recipe page, and see the *old* version. Refreshing a second later shows the new one. Nothing is lost. The page read from a replica that had not yet received the write.

## Replication

**Replication** keeps copies of data on several machines. The most common form is **leader-follower**: one leader accepts writes and streams them to followers, which serve reads.

\`\`\`text
           writes
  client ---------> [ leader ] --stream--> [ follower 1 ]
     |                   \\-----stream--> [ follower 2 ]
     +------- reads ------------------------^
\`\`\`

- **Synchronous** replication waits for a follower to confirm before acknowledging the write. Safer, but slower, and a slow follower slows every write.
- **Asynchronous** replication acknowledges immediately and ships changes afterwards. Faster, but followers lag, and a leader crash can lose the last few writes.

**Replication lag** caused the recipe bug. A common fix is **read-your-writes consistency**: after a user writes, route that user's reads to the leader for a short window, or remember the write's position in the replication log and only read from a follower that has caught up to it.

## Partitioning

When one machine cannot hold the data or the write rate, you **partition** (shard) it: each node owns a subset of keys.

| Scheme | How keys map to nodes | Strength | Weakness |
|---|---|---|---|
| Range | Contiguous key ranges, such as A–F | Efficient range scans | Sequential keys pile onto one node |
| Hash | A hash of the key picks the node | Even spread | Range queries hit every node |

Naive hashing, \`node = hash(key) % N\`, has a nasty property: changing N remaps almost every key, so adding a node means moving most of the data. **Consistent hashing** places nodes and keys on a ring; each key belongs to the next node clockwise. Adding a node only takes keys from its neighbours. Real systems give each node many *virtual nodes* on the ring for an even spread.

\`\`\`javascript
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}
function buildRing(nodes, vnodes) {
  const ring = [];
  for (const n of nodes) {
    for (let v = 0; v < vnodes; v++) ring.push({ pos: fnv1a(n + "#" + v), node: n });
  }
  return ring.sort((a, b) => a.pos - b.pos);
}
function ownerOf(ring, key) {
  const h = fnv1a(key);
  for (const point of ring) if (point.pos >= h) return point.node;
  return ring[0].node;
}
const before = buildRing(["db-a", "db-b", "db-c"], 100);
const after = buildRing(["db-a", "db-b", "db-c", "db-d"], 100);
let ringMoved = 0;
let moduloMoved = 0;
let onlyToNewNode = true;
const total = 10000;
for (let i = 0; i < total; i++) {
  const key = "user:" + i;
  const oldOwner = ownerOf(before, key);
  const newOwner = ownerOf(after, key);
  if (oldOwner !== newOwner) {
    ringMoved++;
    if (newOwner !== "db-d") onlyToNewNode = false;
  }
  if (fnv1a(key) % 3 !== fnv1a(key) % 4) moduloMoved++;
}
console.log("ring moved " + (100 * ringMoved / total).toFixed(0) + "% of keys");
console.log("modulo moved " + (100 * moduloMoved / total).toFixed(0) + "% of keys");
console.log("moves only go to the new node: " + onlyToNewNode);
// Output:
// ring moved 30% of keys
// modulo moved 76% of keys
// moves only go to the new node: true
\`\`\`

Going from three nodes to four, the ring moves about 30% of the keys, and every moved key goes to the new node. That is close to the new node's fair share of 25%; the gap comes from uneven spacing of points on the ring, which more virtual nodes and a better-mixing hash function bring closer to 25%. The modulo scheme moves about three quarters of all keys, most of them between old nodes.

**Hot keys** defeat any scheme. If one celebrity's profile gets 30% of all reads, its partition melts whatever the hashing. Mitigations include caching that key, replicating it more widely, or splitting it into sub-keys (\`counter:42:0\` to \`counter:42:7\`) and combining them on read.

## Consistency and CAP

The **CAP theorem**, conjectured by Eric Brewer and later proved formally, is often misquoted as "pick two of three". Stated accurately: when a **network partition** separates nodes, a system must choose between **consistency** (every read sees the latest write, in the strong sense called linearizability) and **availability** (every request to a working node gets a non-error response). Partitions are not optional in a distributed system, so the real choice is what to give up *during* one.

**PACELC**, proposed by Daniel Abadi, adds the everyday case: **if** there is a **P**artition, choose **A**vailability or **C**onsistency; **e**lse, choose **L**atency or **C**onsistency. Even with a healthy network, waiting for replicas to agree costs time.

Most systems mix choices per operation. A ticket sale needs strong consistency so two people cannot buy one seat; a "likes" counter can be eventually consistent.

## Failover, quorums and recovery

When a leader fails, a follower must take over. This **failover** has two dangers. With asynchronous replication, the new leader may be missing the last few writes. And if the old leader was only slow, two nodes may both accept writes, a state called *split brain*. Reliable systems let a majority of nodes elect one leader, and they reject writes from an old one.

Some systems have no single leader and use **quorums** instead. With N copies, a write waits for W of them and a read asks R of them. When R + W > N, such as N = 3, W = 2 and R = 2, every read reaches at least one copy that has the latest completed write. That overlap alone does not guarantee linearizability, because concurrent or half-finished writes still need rules.

Two targets say how much a disaster may cost. The **recovery point objective (RPO)** is the most data you accept losing, measured in time. The **recovery time objective (RTO)** is how long restoring service may take. A copy in a second region survives the loss of the first, but it is usually asynchronous, so its RPO is above zero.

Replicas do not replace backups. An accidental \`DELETE\` reaches every replica within moments. Keep backups, and practise restoring them.

## When not to partition

Partitioning makes cross-partition queries, transactions and rebalancing hard. Exhaust simpler options first: indexes, a bigger machine, read replicas, caching and archiving old data. Your estimate will tell you whether you are anywhere near one node's limits.`,
          keyTerms: [
            { term: "Replication lag", definition: "The delay before a follower reflects a write already accepted by the leader." },
            { term: "Read-your-writes", definition: "A guarantee that a user always sees their own most recent writes." },
            { term: "Hot key", definition: "A single key that receives a disproportionate share of traffic, overloading its partition." },
            { term: "PACELC", definition: "If partitioned, trade availability against consistency; else trade latency against consistency." },
            { term: "Quorum", definition: "The number of copies that must take part in a read or a write; when R + W > N, reads and writes overlap." },
            { term: "RPO and RTO", definition: "Recovery point objective: the most data, in time, you accept losing. Recovery time objective: how long restoring service may take." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find the owner on a hash ring",
            prompt: `A ring is an array of points \`{ pos, node }\` sorted by \`pos\` ascending. Write \`ownerOf(ring, h)\` that returns the \`node\` of the first point whose \`pos\` is greater than or equal to the key hash \`h\`. If no point qualifies, wrap around and return the first point's node.

Hashes are given as numbers so you can focus on the lookup.`,
            starter: `function ownerOf(ring, h) {
  for (const point of ring) {
    if (point.pos > h) return point.node;
  }
}`,
            solution: `function ownerOf(ring, h) {
  for (const point of ring) {
    if (point.pos >= h) return point.node;
  }
  return ring[0].node;
}`,
            tests: [
              { name: "picks the next point clockwise", check: "ownerOf([{ pos: 10, node: 'a' }, { pos: 50, node: 'b' }, { pos: 90, node: 'c' }], 30) === 'b'" },
              { name: "a hash equal to a point belongs to that point", check: "ownerOf([{ pos: 10, node: 'a' }, { pos: 50, node: 'b' }], 50) === 'b'" },
              { name: "wraps around past the last point", check: "ownerOf([{ pos: 10, node: 'a' }, { pos: 50, node: 'b' }, { pos: 90, node: 'c' }], 95) === 'a'" },
              { name: "works with a single point", check: "ownerOf([{ pos: 40, node: 'solo' }], 99) === 'solo'" },
            ],
            hints: [
              "Use >= so a key that lands exactly on a point belongs to it.",
              "After the loop, nothing was found: return ring[0].node.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which statement of the CAP theorem is accurate?",
              options: [
                "Every distributed database must permanently give up one of three properties",
                "During a partition, consistency trades against availability",
                "Consistency and availability can never both hold, even with a healthy network",
                "Partition tolerance is optional for systems that use replication",
              ],
              answer: 1,
              feedback: [
                "The trade-off applies while a partition is happening, not permanently.",
                "Correct. CAP describes what a system gives up while nodes cannot communicate.",
                "Without a partition a system can be both consistent and available; PACELC describes the latency cost instead.",
                "Any system spread over a network can be partitioned; you cannot opt out.",
              ],
              explain: "CAP says that when a partition occurs, a system must give up either linearizable consistency or availability for that period.",
            },
            {
              type: "scenario",
              scenario: "After changing their display name, users are redirected to their profile and sometimes see the old name. Reads go to asynchronous replicas.",
              prompt: "Which fix targets the problem most directly?",
              options: [
                "Make all replication synchronous for every table in the database",
                "Read this user's profile from the leader just after a write",
                "Increase the cache TTL on profile pages",
                "Add more replicas to spread the read load more evenly",
              ],
              answer: 1,
              feedback: [
                "This slows every write in the system to fix one read path.",
                "Correct. This provides read-your-writes for the user who made the change.",
                "A longer TTL would make stale names last longer, not shorter.",
                "More replicas do nothing about lag; they can add more of it.",
              ],
              explain: "Read-your-writes can be provided cheaply by routing a user's reads to the leader, or to an up-to-date replica, just after they write.",
            },
            {
              type: "multi",
              prompt: "A single trending post's like counter overloads one partition. Which mitigations help?",
              options: [
                "Split the counter into several sub-keys and sum them on read",
                "Cache the current count for a few seconds",
                "Switch the like counters from hash to range partitioning",
                "Add an index on the post ID column",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. Sub-keys spread writes for one logical key across partitions.",
                "Correct. A short cache absorbs most reads of the hot key.",
                "One key still maps to one partition under either scheme.",
                "An index speeds lookups but does not spread one key's load across machines.",
              ],
              explain: "A hot key overloads its partition whatever the scheme. Spread its writes with sub-keys and absorb its reads with caching.",
            },
          ],
          takeaways: [
            "Asynchronous replicas lag; provide read-your-writes where users notice it.",
            "Hash partitioning spreads load; consistent hashing limits data movement when nodes change.",
            "CAP is about behaviour during a partition; PACELC adds the latency cost in normal operation.",
            "Failover can lose recent writes, and replicas do not replace tested backups; set an RPO and an RTO.",
          ],
        },
        {
          id: "caching",
          title: "Caching without lying to users",
          objectives: [
            "Implement cache-aside with a TTL and an injected clock",
            "Choose an invalidation strategy for data that changes",
            "Prevent cache stampedes on popular keys",
          ],
          body: `## The price that would not change

An electronics shop caches product pages for ten minutes to survive sale-day traffic. During a flash sale, marketing cuts a laptop's price at 12:00. Some customers see the new price, some the old, and a few add it to the cart at one price and pay another. Support spends the afternoon issuing refunds. Caching made the site fast and, for ten minutes, wrong.

Caching is a trade: you serve a copy that is cheaper to read than the original, and accept that the copy can be stale. Good cache design is about deciding *how* stale is acceptable for each piece of data, and controlling it.

## Cache-aside

The most common pattern is **cache-aside** (also called lazy loading). The application owns the logic:

1. Look for the key in the cache.
2. On a hit, return it.
3. On a miss, read from the database, store the result in the cache with a **time to live (TTL)**, and return it.

\`\`\`text
  app --get--> cache --hit--> return
    \\            miss
     \\----read----> database
      \\---set with TTL---> cache
\`\`\`

Here is cache-aside with an injected clock, so you can see expiry and invalidation without waiting:

\`\`\`javascript
function makeClock() {
  let t = 0;
  return { now: () => t, advance: (ms) => { t += ms; } };
}
function makeCacheAside(clock, ttlMs, loadFromDb) {
  const entries = new Map();
  return {
    get(key) {
      const e = entries.get(key);
      if (e && e.expires > clock.now()) return e.value;
      const value = loadFromDb(key);
      entries.set(key, { value: value, expires: clock.now() + ttlMs });
      return value;
    },
    invalidate(key) { entries.delete(key); },
  };
}
const db = { laptop: 999 };
let dbReads = 0;
const clock = makeClock();
const cache = makeCacheAside(clock, 60000, (k) => { dbReads++; return db[k]; });
cache.get("laptop");
db.laptop = 799;
console.log("after price cut: " + cache.get("laptop"));
cache.invalidate("laptop");
console.log("after invalidate: " + cache.get("laptop"));
clock.advance(61000);
cache.get("laptop");
console.log("database reads: " + dbReads);
// Output:
// after price cut: 999
// after invalidate: 799
// database reads: 3
\`\`\`

## Invalidation strategies

| Strategy | How | Staleness | Cost |
|---|---|---|---|
| TTL only | Entries expire after a fixed time | Up to the TTL | Simplest |
| Delete on write | Writer deletes the key after updating the database | Small window | Every writer must know the keys |
| Versioned keys | Key includes a version, such as \`product:42:v7\` | None for new reads | Old entries linger until evicted |
| Event-driven | Change events trigger deletes in consumers | Event delay | Needs reliable events |

Delete rather than update the cache on write. If two writers race, "update" can leave the older value in the cache indefinitely; "delete" usually just causes one extra miss. A small race remains: a reader that loaded the old row just before the write can put it back after the delete, which is one more reason to keep a TTL that bounds how long such a value can live. Keep a TTL as a safety net even when you invalidate explicitly, so any missed invalidation heals itself.

For the shop, prices and stock should be invalidated on change or not cached at all on the checkout path, while product descriptions can safely live for ten minutes.

Measure whether the cache earns its keep. The **hit ratio**, hits divided by all lookups, tells you how much load it actually removes; a cache with a 30% hit ratio still sends 70% of reads to the database. Cache-aside is not the only pattern either: in **write-through** caching, every write updates the database and the cache together, which keeps hot keys fresh at the cost of slower writes and caching data nobody reads.

## Cache stampedes

When a popular key expires, hundreds of requests can miss at the same moment and all hit the database together, sometimes knocking it over. This is a **cache stampede**. Defences:

- **Request coalescing.** Only one request per key reloads; the others wait for its result.
- **TTL jitter.** Add a random spread, such as 10 minutes plus or minus 60 seconds, so keys loaded together do not expire together.
- **Early refresh.** Reload a hot key in the background shortly before it expires.

## When not to cache

- **Data that must be exact at the moment of use**, such as account balances on a payment decision. Read the source of truth.
- **Low hit rates.** If most keys are read once, the cache adds latency and memory for nothing. Measure the hit ratio.
- **To hide a missing index.** Fix the slow query first; a cache that masks it will fail you on the first cold start.

## Common mistakes

- **Caching without a TTL**, so every missed invalidation lives forever.
- **Caching per-user data under a shared key**, leaking one customer's data to another.
- **Treating the cache as durable.** Caches evict and restart. The system must work, if slowly, with an empty cache.`,
          keyTerms: [
            { term: "TTL", definition: "Time to live: how long a cache entry is served before it expires." },
            { term: "Cache stampede", definition: "Many requests missing the same key at once and overwhelming the source of truth." },
            { term: "Request coalescing", definition: "Letting one request reload a missing key while concurrent requests wait for its result." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A TTL cache with an injected clock",
            prompt: `Write \`makeTtlCache(clock, ttlMs)\`. It returns an object with:

- \`get(key, load)\`: return the cached value if it exists and has not expired (expiry time strictly greater than \`clock.now()\`). Otherwise call \`load(key)\`, store the result with expiry \`clock.now() + ttlMs\`, and return it.
- \`invalidate(key)\`: remove the entry so the next \`get\` reloads.

\`clock\` has a \`now()\` method returning milliseconds. Do not use \`Date\`.`,
            starter: `function makeTtlCache(clock, ttlMs) {
  return {
    get(key, load) {
      return load(key);
    },
    invalidate(key) {},
  };
}`,
            solution: `function makeTtlCache(clock, ttlMs) {
  const entries = new Map();
  return {
    get(key, load) {
      const e = entries.get(key);
      if (e && e.expires > clock.now()) return e.value;
      const value = load(key);
      entries.set(key, { value: value, expires: clock.now() + ttlMs });
      return value;
    },
    invalidate(key) {
      entries.delete(key);
    },
  };
}`,
            tests: [
              { name: "loads once within the TTL", check: "(() => { let t = 0, n = 0; const c = makeTtlCache({ now: () => t }, 100); c.get('k', () => ++n); t = 50; c.get('k', () => ++n); return n === 1; })()" },
              { name: "reloads after expiry", check: "(() => { let t = 0, n = 0; const c = makeTtlCache({ now: () => t }, 100); c.get('k', () => ++n); t = 100; return c.get('k', () => ++n) === 2; })()" },
              { name: "invalidate forces a reload", check: "(() => { let t = 0, n = 0; const c = makeTtlCache({ now: () => t }, 100); c.get('k', () => ++n); c.invalidate('k'); c.get('k', () => ++n); return n === 2; })()" },
              { name: "keys are independent", check: "(() => { let t = 0; const c = makeTtlCache({ now: () => t }, 100); c.get('a', () => 1); return c.get('b', () => 2) === 2 && c.get('a', () => 9) === 1; })()" },
            ],
            hints: [
              "Store { value, expires } in a Map keyed by the cache key.",
              "An entry is fresh only while expires > clock.now(); at exactly the expiry time it is stale.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After updating a product in the database, why is deleting the cache key usually safer than writing the new value into the cache?",
              options: [
                "Deleting is faster than writing for every cache product on the market",
                "Concurrent writers can leave an older value cached after an update",
                "Deleting removes the need for any TTL on that key",
                "Writing a value into the cache is not supported by cache-aside at all",
              ],
              answer: 1,
              feedback: [
                "Speed is not the issue; correctness under races is.",
                "Correct. With delete, a race costs one extra miss instead of a long-lived stale value.",
                "Keep a TTL as a safety net in case an invalidation is missed.",
                "Cache-aside does write to the cache, on a miss.",
              ],
              explain: "If two writers race, \"update the cache\" can store the older value last. \"Delete the key\" lets the next reader load the current value from the source of truth.",
            },
            {
              type: "scenario",
              scenario: "Every morning at 09:00 a popular dashboard's cache entries expire together, and the database CPU spikes to 100% for a minute.",
              prompt: "Which change addresses the cause?",
              options: [
                "Remove TTLs from all dashboard keys entirely",
                "Jitter TTLs and coalesce reloads per key",
                "Double the database server's memory and CPU",
                "Lower the TTL from 24 hours to one hour",
              ],
              answer: 1,
              feedback: [
                "Without expiry, stale data lives forever when an invalidation is missed.",
                "Correct. Jitter spreads expiry times and coalescing ensures one reload per key.",
                "More memory may soften the spike but leaves the synchronised stampede in place.",
                "A shorter TTL still expires entries together, just more often.",
              ],
              explain: "The spike is a stampede caused by synchronised expiry. Jitter breaks the synchronisation and coalescing limits each key to one reload.",
            },
          ],
          takeaways: [
            "Cache-aside: read the cache, load on a miss, store with a TTL.",
            "Invalidate by deleting keys on write and keep a TTL as a safety net.",
            "Prevent stampedes with TTL jitter, request coalescing or early refresh.",
            "Do not cache values that must be exact at the moment of a decision.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A social app stores 4 billion activity events a year. Product managers want monthly aggregate reports; the app itself only reads a user's last 50 events.",
            prompt: "Which storage plan fits these access patterns best?",
            options: [
              "A single relational table with an index on every column that reports use",
              "Append-friendly store for recent events plus a columnar store for reports",
              "A search index as the only store for all events",
              "Object storage for events, scanned on every app request",
            ],
            answer: 1,
            feedback: [
              "Indexing every column slows billions of inserts and still makes aggregates expensive.",
              "Correct. Different patterns, recent-by-user reads and large scans, get stores suited to each.",
              "A search index should not be the source of truth and is not built for aggregates.",
              "Object storage is cheap but far too slow for per-request reads.",
            ],
            explain: "Two very different access patterns justify two stores: one tuned for appends and per-user ranges, one for analytical scans.",
          },
          {
            type: "single",
            prompt: "What does PACELC add to CAP?",
            options: [
              "A method for preventing network partitions entirely",
              "Without a partition, latency still trades against consistency",
              "A proof that eventual consistency is always sufficient for users",
              "A rule that every system must pick exactly two of the three properties",
            ],
            answer: 1,
            feedback: [
              "Neither model avoids partitions; both describe trade-offs around them.",
              "Correct. The \"else\" branch covers the everyday latency cost of strong consistency.",
              "PACELC describes a trade-off; it does not prove one choice is always right.",
              "That is the \"pick two\" misquote of CAP, not what PACELC says.",
            ],
            explain: "PACELC: if Partitioned, choose Availability or Consistency; Else, choose Latency or Consistency.",
          },
          {
            type: "multi",
            prompt: "Which statements about consistent hashing are true?",
            options: [
              "Adding a node moves only the keys the new node takes over",
              "Virtual nodes help spread keys evenly across physical nodes",
              "It removes the problem of hot keys",
              "It makes range scans across neighbouring keys efficient",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Only keys between the new node and its predecessor change owner.",
              "Correct. Many positions per node smooth out the uneven gaps on the ring.",
              "One hot key still maps to one node; hashing cannot split it.",
              "Hashing scatters adjacent keys, so ranges hit many nodes.",
            ],
            explain: "Consistent hashing limits data movement and, with virtual nodes, balances load, but it does not fix hot keys or range queries.",
          },
          {
            type: "code",
            prompt: "Complete the wrap-around so a hash beyond the last point belongs to the first point on the ring.",
            language: "javascript",
            code: "function ownerOf(ring, h) {\n  for (const p of ring) if (p.pos >= h) return p.node;\n  return ring[____].node;\n}\nconsole.log(ownerOf([{ pos: 10, node: \"a\" }, { pos: 90, node: \"b\" }], 95));",
            accept: ["0"],
            explain: "The ring wraps: a hash past the last point is owned by the first point, ring[0].",
          },
          {
            type: "debug",
            prompt: "This cache-aside lookup should return a cached value only while it is still fresh. Click the faulty line.",
            language: "javascript",
            code: "let now = 0;\nconst entries = new Map();\nfunction get(key, load) {\n  const e = entries.get(key);\n  if (e && e.expires < now) return e.value;\n  const value = load(key);\n  entries.set(key, { value: value, expires: now + 1000 });\n  return value;\n}\nget(\"a\", () => 1);\nget(\"a\", () => 2);",
            answerLine: 5,
            fix: "if (e && e.expires > now) return e.value;",
            explain: "The comparison is reversed: fresh entries are reloaded on every call, and expired ones would be served. An entry is fresh while its expiry is still in the future.",
          },
          {
            type: "fill",
            prompt: "The caching pattern in which the application checks the cache, reads the database on a miss and then fills the cache itself is called cache-____.",
            accept: ["aside", "cache-aside"],
            explain: "Cache-aside, also called lazy loading, keeps the caching logic in the application.",
          },
        ],
      },
    },
    {
      id: "communication-and-reliability",
      title: "Communication and reliability",
      summary: "Make calls between components safe: timeouts, retries with jitter, idempotency, circuit breakers, rate limits, outboxes and sagas.",
      lessons: [
        {
          id: "timeouts-retries-idempotency",
          title: "Timeouts, retries and idempotency keys",
          objectives: [
            "Set timeouts from latency data and the caller's budget",
            "Retry safely with capped exponential backoff and jitter",
            "Use idempotency keys so a retried request acts only once",
          ],
          body: `## Charged twice

A food-delivery app calls a payment provider to charge a customer. The provider is slow that evening. After 10 seconds the app's HTTP client gives up and retries. The first request had actually succeeded at second 11. The customer is charged twice, and the app's database shows one order. The timeout and the retry were both reasonable on their own. Together, without idempotency, they took money twice.

A timeout does not mean the work failed. It means **you do not know** whether it happened. Every design in this lesson follows from that.

## Timeouts

Every network call needs a timeout. Without one, a hung dependency holds a thread or connection forever, and, as Little's law showed, slow calls pile up until the caller runs out of resources.

Choose timeouts from data, not habit:

- Start from the dependency's observed p99 or p99.9 latency, with some margin.
- Make sure it fits the **caller's** budget. If the user-facing request has 800 ms left, a 10-second timeout on an inner call is meaningless.
- Propagate a **deadline** through the chain. Each hop passes along how much time remains, so work stops when nobody is waiting for the answer any more.

In JavaScript, \`fetch(url, { signal: AbortSignal.timeout(800) })\` stops waiting after 800 ms. It cannot tell you whether the server went on to finish the work.

## Retries

Retries turn brief, transient failures into successes. They also multiply load at exactly the moment a dependency is struggling. Rules for safe retries:

1. **Retry only transient errors**: timeouts, connection resets, 503 responses, and 429 responses after the wait given in their \`Retry-After\` header. Never retry a 400 Bad Request; it will fail the same way.
2. **Retry only idempotent operations**, or make the operation idempotent first (see below).
3. **Limit attempts**, typically to two or three, and retry at **one layer** only. If three layers each try three times, the bottom service can receive 3 × 3 × 3 = 27 attempts for one user click.
4. **Back off exponentially with jitter.** Waiting 100 ms, 200 ms, 400 ms gives the dependency room to recover. Adding randomness stops thousands of clients from retrying in lockstep.

A common scheme is **full jitter**: wait a random time between zero and the capped exponential delay. The random source is injected, so tests are repeatable:

\`\`\`javascript
function seededRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function backoffDelays(attempts, baseMs, capMs, random) {
  const delays = [];
  for (let i = 0; i < attempts; i++) {
    const ceiling = Math.min(capMs, baseMs * Math.pow(2, i));
    delays.push(Math.floor(random() * ceiling));
  }
  return delays;
}
const noJitter = backoffDelays(5, 100, 1000, () => 1);
const jittered = backoffDelays(5, 100, 1000, seededRandom(42));
console.log("ceilings: " + noJitter.join(", "));
console.log("jittered: " + jittered.join(", "));
// Output:
// ceilings: 100, 200, 400, 800, 1000
// jittered: 25, 17, 230, 178, 375
\`\`\`

## Idempotency keys

An operation is **idempotent** if doing it twice has the same effect as doing it once. "Set the delivery address to X" is naturally idempotent. "Charge £20" is not. To make it safe to retry, the client generates a unique **idempotency key** for each logical operation and sends it with every attempt. The server remembers the result for each key and returns the stored result for repeats.

\`\`\`javascript
function makePaymentHandler(chargeCard) {
  const results = new Map();
  return function handle(req) {
    const prior = results.get(req.key);
    if (prior) {
      if (prior.amount !== req.amount) {
        return { status: 422, body: "key reused for a different request" };
      }
      return prior.response;
    }
    const response = { status: 201, body: chargeCard(req.amount) };
    results.set(req.key, { amount: req.amount, response: response });
    return response;
  };
}
let charges = 0;
const handle = makePaymentHandler((amount) => "charge-" + (++charges) + " for " + amount);
console.log(handle({ key: "order-77", amount: 20 }).body);
console.log(handle({ key: "order-77", amount: 20 }).body);
console.log(handle({ key: "order-77", amount: 35 }).status);
console.log("cards charged: " + charges);
// Output:
// charge-1 for 20
// charge-1 for 20
// 422
// cards charged: 1
\`\`\`

In production, the key and its result live in a database with a unique constraint on the customer and key together, so one customer can never receive another's stored response. The server inserts an "in progress" record *before* charging, so two concurrent attempts with the same key cannot both proceed, and it keeps keys for a stated period, such as 24 hours. Pass a key on to the payment provider too. If your server crashes after charging, it can then repeat the call safely and complete the record.

## When not to retry

- **Non-idempotent operations without a key.** A retry is a second, independent request.
- **When the caller has given up.** Past the deadline, retries only add load.
- **During an overload.** If many calls are failing, retries make it worse. Pair retries with a retry budget or a circuit breaker, covered next.

## Common mistakes

- **Library defaults.** Many HTTP clients have very long or infinite default timeouts. Set them explicitly.
- **Generating a new idempotency key per attempt.** The key must identify the *operation*, so it is created once and reused across retries.
- **Retrying at every layer.** Pick one layer, usually the one closest to the user's intent.`,
          keyTerms: [
            { term: "Idempotent operation", definition: "An operation that has the same effect whether it is performed once or several times." },
            { term: "Exponential backoff", definition: "Waiting longer after each failed attempt, typically doubling the delay up to a cap." },
            { term: "Jitter", definition: "Randomness added to retry delays so many clients do not retry at the same moment." },
            { term: "Deadline propagation", definition: "Passing the remaining time budget along a call chain so downstream work stops when it is no longer useful." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Capped exponential backoff with full jitter",
            prompt: `Write \`backoffDelays(attempts, baseMs, capMs, random)\` that returns an array of \`attempts\` delays. For attempt \`i\` (starting at 0):

- the ceiling is \`baseMs × 2^i\`, but never more than \`capMs\`;
- the delay is \`Math.floor(random() × ceiling)\`.

\`random\` is a function returning a number in [0, 1). It is passed in so tests are repeatable.`,
            starter: `function backoffDelays(attempts, baseMs, capMs, random) {
  const delays = [];
  for (let i = 0; i < attempts; i++) {
    delays.push(baseMs * Math.pow(2, i));
  }
  return delays;
}`,
            solution: `function backoffDelays(attempts, baseMs, capMs, random) {
  const delays = [];
  for (let i = 0; i < attempts; i++) {
    const ceiling = Math.min(capMs, baseMs * Math.pow(2, i));
    delays.push(Math.floor(random() * ceiling));
  }
  return delays;
}`,
            tests: [
              { name: "returns one delay per attempt", check: "backoffDelays(4, 100, 10000, () => 0.5).length === 4" },
              { name: "applies jitter to the exponential ceiling", check: "backoffDelays(3, 100, 10000, () => 0.5).join(',') === '50,100,200'" },
              { name: "caps the ceiling", check: "backoffDelays(6, 100, 1000, () => 0.5).join(',') === '50,100,200,400,500,500'" },
              { name: "a zero draw gives zero delay", check: "backoffDelays(3, 100, 1000, () => 0).every((d) => d === 0)" },
              { name: "draws a new random number for each attempt", check: "(() => { const r = [0.5, 0.25, 0]; let i = 0; return backoffDelays(3, 100, 10000, () => r[i++]).join(',') === '50,50,0'; })()" },
            ],
            hints: [
              "Compute the ceiling with Math.min(capMs, baseMs * Math.pow(2, i)).",
              "Multiply the ceiling by random() and round down with Math.floor.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A mobile app retries a \"place order\" request after a timeout. The server sometimes creates two orders for one tap.",
              prompt: "Which change fixes the duplicate orders at their cause?",
              options: [
                "Increase the client timeout from 10 seconds to a full 30 seconds",
                "Send a client-generated idempotency key, reused on every retry",
                "Stop retrying on the client and show an error instead",
                "Generate a fresh idempotency key for each and every retry attempt",
              ],
              answer: 1,
              feedback: [
                "A longer timeout makes duplicates rarer but cannot rule them out; the outcome is still unknown when it fires.",
                "Correct. The server can recognise the retry and return the first result.",
                "This avoids duplicates but turns every transient failure into a user-facing error.",
                "A new key per attempt makes every retry look like a new order.",
              ],
              explain: "A timeout leaves the outcome unknown. An idempotency key that identifies the operation lets the server deduplicate retries.",
            },
            {
              type: "single",
              prompt: "A web tier, an API tier and a data tier each retry failed calls up to three attempts in total. One user action hits a failing database. How many database attempts can result?",
              options: ["Up to 3", "Up to 9", "Up to 27", "Up to 12"],
              answer: 2,
              feedback: [
                "Three is what one layer alone would send; the layers above multiply it.",
                "Nine counts two layers; there are three.",
                "Correct. 3 × 3 × 3 = 27 attempts from a single click.",
                "Twelve would be four attempts at one layer; retries multiply across layers.",
              ],
              explain: "Retries multiply across layers. Retry at one layer only, and keep attempt counts small.",
            },
          ],
          takeaways: [
            "A timeout means the outcome is unknown, not that the work failed.",
            "Retry only transient errors on idempotent operations, at one layer, with capped exponential backoff and jitter.",
            "Idempotency keys identify an operation, so retries return the original result instead of acting twice.",
          ],
        },
        {
          id: "failure-isolation",
          title: "Failure isolation: circuit breakers, bulkheads and rate limits",
          objectives: [
            "Trace a circuit breaker through its states and say what a production version adds",
            "Use bulkheads and back-pressure to stop failures spreading",
            "Build a token-bucket rate limiter and test it with an injected clock",
          ],
          body: `## One slow dependency, total outage

A travel site's search page calls a hotel-pricing service, a reviews service and a maps service. One evening the reviews service starts taking 30 seconds to respond. Search threads pile up waiting for it. Within two minutes every thread in the search service is blocked, so searches that do not even need reviews fail too. A non-essential feature has taken down the core one. This is a **cascading failure**, and the fix is to stop failure crossing boundaries.

## Circuit breakers

A **circuit breaker**, popularised by Michael Nygard's book *Release It!*, wraps calls to a dependency and tracks failures. It has three states:

\`\`\`text
           failures >= threshold
  +--------+ -----------------> +--------+
  | CLOSED |                    |  OPEN  | fail fast
  +--------+ <--+               +--------+
       ^        | trial ok          | cooldown passed
       |        |                   v
       |     +-----------+  trial fails, back to OPEN
       +-----| HALF-OPEN |
             +-----------+
\`\`\`

- **Closed**: calls pass through. Consecutive failures are counted.
- **Open**: calls fail immediately without touching the dependency, giving it room to recover and freeing the caller's threads.
- **Half-open**: after a cooldown, a trial call is allowed. Success closes the circuit; failure opens it again.

Here it is as a state machine with an injected clock:

\`\`\`javascript
function makeBreaker(clock, threshold, cooldownMs) {
  let state = "closed";
  let failures = 0;
  let openedAt = 0;
  function call(fn) {
    if (state === "open") {
      if (clock.now() - openedAt < cooldownMs) return "rejected (open)";
      state = "half-open";
    }
    try {
      const value = fn();
      state = "closed";
      failures = 0;
      return "ok " + value;
    } catch (e) {
      failures++;
      if (state === "half-open" || failures >= threshold) {
        state = "open";
        openedAt = clock.now();
      }
      return "failed " + e.message;
    }
  }
  return { call: call, state: () => state };
}
let t = 0;
const clock = { now: () => t };
let healthy = false;
const reviews = () => { if (!healthy) throw new Error("timeout"); return "reviews"; };
const breaker = makeBreaker(clock, 3, 5000);
for (let i = 0; i < 4; i++) console.log(breaker.call(reviews) + " | " + breaker.state());
t = 6000;
healthy = true;
console.log(breaker.call(reviews) + " | " + breaker.state());
// Output:
// failed timeout | closed
// failed timeout | closed
// failed timeout | open
// rejected (open) | open
// ok reviews | closed
\`\`\`

This model is synchronous so that you can follow each state change. A real remote call returns a promise, so \`call\` must be an \`async\` function that uses \`const value = await fn()\`. Without the \`await\`, a rejected promise would count as a success and the breaker would never open. While a trial is in flight, reject other calls, so that only one request probes the recovering dependency.

The search page should treat "rejected" as "show the page without reviews". A breaker is only useful if the caller has a **fallback**: cached data, a default, or a reduced page.

Choose breaker settings from data, not guesses. If a dependency normally fails 0.5% of calls, a threshold of five consecutive failures almost never trips by chance, yet trips within seconds of a real outage at high traffic. For busy calls, many teams use a failure *rate* over a sliding window, such as 50% of the last 100 calls, instead of a consecutive count. Set the cooldown near the dependency's typical recovery time, as seen in past incidents.

## Bulkheads

Ships have watertight compartments so one breach does not sink the ship. A **bulkhead** in software gives each dependency its own limited pool of threads, connections or concurrent calls. If reviews may only use 10 of the search service's 200 threads, a reviews outage can block at most those 10. The other 190 keep serving searches.

## Back-pressure and load shedding

When work arrives faster than it can be done, something has to give. Unbounded queues hide the problem until memory runs out and latency becomes minutes. **Back-pressure** means signalling upstream to slow down: bounded queues that reject when full, HTTP 429 or 503 responses, or consumers pulling work at their own pace. **Load shedding** deliberately drops low-priority work, such as analytics calls, to protect high-priority work, such as checkout.

## Rate limiting with a token bucket

A **rate limiter** caps how many requests a client may make. The **token bucket** is a simple, popular algorithm:

- The bucket holds up to *capacity* tokens and refills at a steady *rate*.
- Each request takes one token. If the bucket is empty, the request is rejected or delayed.

Capacity allows short bursts; the refill rate sets the long-run average. A bucket with capacity 10 and 5 tokens per second lets a client send 10 requests at once, then about 5 per second after that. You will build one in the exercise.

## Testing without waiting

An injected clock lets a test move time forward itself. Node.js has a built-in test runner, so you need no extra packages. If you export your limiter from \`token-bucket.mjs\`, this file, \`token-bucket.test.mjs\`, tests it:

\`\`\`javascript
import test from "node:test";
import assert from "node:assert/strict";
import { makeTokenBucket } from "./token-bucket.mjs";

test("rejects when empty, then admits after a refill", () => {
  let now = 0;
  const bucket = makeTokenBucket(2, 1, { now: () => now });
  assert.equal(bucket.tryTake(), true);
  assert.equal(bucket.tryTake(), true);
  assert.equal(bucket.tryTake(), false);
  now = 1000;
  assert.equal(bucket.tryTake(), true);
});
\`\`\`

Run \`node --test\` in that folder. It finds files whose names end in \`.test.mjs\` and reports each pass or failure. The capstone prototype needs tests like this one.

## When not to use them

- **Breakers on every call** add tuning work and confusing states. Use them on remote dependencies whose failure you can work around.
- **Rate limits without clear responses** frustrate legitimate clients. Return 429 with a \`Retry-After\` header so they can back off.
- **Bulkheads that are too small** reject healthy traffic during normal peaks. Size them from your concurrency estimate.

## Common mistakes

- **No fallback.** A breaker that opens and returns a raw error has only made failures faster.
- **Counting client errors as failures.** A 400 response means the request was wrong, not that the dependency is unhealthy.
- **One shared pool for everything.** Without bulkheads, the slowest dependency decides the availability of all the others.`,
          keyTerms: [
            { term: "Cascading failure", definition: "A failure in one component that spreads to others, often by exhausting shared resources." },
            { term: "Bulkhead", definition: "A separate, limited pool of resources per dependency so one failure cannot consume them all." },
            { term: "Back-pressure", definition: "Signalling upstream to slow down when a component cannot keep up, instead of queueing without limit." },
            { term: "Token bucket", definition: "A rate-limiting algorithm in which requests spend tokens that refill at a fixed rate up to a capacity." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a token-bucket rate limiter",
            prompt: `Write \`makeTokenBucket(capacity, refillPerSecond, clock)\`. It returns an object with \`tryTake()\`:

- The bucket starts full.
- On each call, first add \`(elapsed ms / 1000) × refillPerSecond\` tokens, never exceeding \`capacity\`.
- If at least one token is available, remove one and return \`true\`; otherwise return \`false\`.

\`clock.now()\` returns the current time in milliseconds.`,
            starter: `function makeTokenBucket(capacity, refillPerSecond, clock) {
  let tokens = capacity;
  return {
    tryTake() {
      tokens -= 1;
      return tokens >= 0;
    },
  };
}`,
            solution: `function makeTokenBucket(capacity, refillPerSecond, clock) {
  let tokens = capacity;
  let last = clock.now();
  return {
    tryTake() {
      const now = clock.now();
      tokens = Math.min(capacity, tokens + ((now - last) / 1000) * refillPerSecond);
      last = now;
      if (tokens >= 1) {
        tokens -= 1;
        return true;
      }
      return false;
    },
  };
}`,
            tests: [
              { name: "allows a burst up to capacity", check: "(() => { let t = 0; const b = makeTokenBucket(3, 1, { now: () => t }); return b.tryTake() && b.tryTake() && b.tryTake() && !b.tryTake(); })()" },
              { name: "refills over time", check: "(() => { let t = 0; const b = makeTokenBucket(2, 1, { now: () => t }); b.tryTake(); b.tryTake(); t = 1000; return b.tryTake() === true && b.tryTake() === false; })()" },
              { name: "never exceeds capacity after a long idle period", check: "(() => { let t = 0; const b = makeTokenBucket(2, 10, { now: () => t }); t = 60000; let n = 0; while (b.tryTake()) n++; return n === 2; })()" },
              { name: "partial refills accumulate", check: "(() => { let t = 0; const b = makeTokenBucket(1, 2, { now: () => t }); b.tryTake(); t = 250; const first = b.tryTake(); t = 500; return first === false && b.tryTake() === true; })()" },
            ],
            hints: [
              "Remember the time of the previous call and compute the elapsed milliseconds.",
              "Use Math.min(capacity, ...) when refilling, and allow fractional tokens.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A circuit breaker is open and its cooldown has just passed. What should happen on the next call?",
              options: [
                "Every waiting request is sent to the dependency at once",
                "One trial request goes through (half-open)",
                "The breaker stays open until an operator resets it",
                "The breaker closes and clears its failure count",
              ],
              answer: 1,
              feedback: [
                "Releasing everything at once can knock a recovering dependency straight back over.",
                "Correct. Half-open lets a limited trial decide whether to close or reopen.",
                "Breakers recover automatically; manual resets defeat their purpose.",
                "Closing before a successful trial would send full traffic to a possibly broken dependency.",
              ],
              explain: "After the cooldown, a half-open breaker sends a trial call. Success closes it; failure reopens it for another cooldown.",
            },
            {
              type: "scenario",
              scenario: "A checkout service shares one pool of 100 outbound connections between the payment provider and a product-recommendations service. Recommendations become slow and checkout fails.",
              prompt: "Which pattern addresses this most directly?",
              options: [
                "Retries with exponential backoff on recommendations",
                "A bulkhead: a small, separate pool for recommendations",
                "A larger shared pool of 400 connections for both services",
                "Caching payment responses for one minute",
              ],
              answer: 1,
              feedback: [
                "More retries on a slow dependency hold connections longer, making exhaustion worse.",
                "Correct. Limiting recommendations to their own small pool protects payments.",
                "A bigger shared pool only delays exhaustion when the slow calls pile up.",
                "Payment responses must not be cached; each charge is unique.",
              ],
              explain: "Bulkheads stop one dependency from consuming resources others need.",
            },
            {
              type: "fill",
              prompt: "A token bucket with capacity 20 refilling at 4 tokens per second starts full. A client sends 20 requests at once, then waits 2 seconds. It can now make ____ more requests immediately.",
              accept: ["8", "eight"],
              explain: "The burst empties the bucket. Two seconds at 4 tokens per second refills 8 tokens.",
            },
          ],
          takeaways: [
            "Circuit breakers fail fast while a dependency is unhealthy and probe for recovery in half-open state.",
            "Bulkheads and bounded queues stop one slow dependency from exhausting shared resources.",
            "Token buckets allow bursts up to a capacity while enforcing a long-run rate.",
          ],
        },
        {
          id: "distributed-workflows",
          title: "Outboxes, sagas and effectively-once processing",
          objectives: [
            "Explain the dual-write problem and solve it with a transactional outbox",
            "Design a saga with compensating actions",
            "Explain why exactly-once delivery is really at-least-once plus idempotency",
          ],
          body: `## The order that nobody shipped

A homeware shop's order service saves an order to its database, then publishes \`OrderPlaced\` to a message broker for the warehouse. One night the broker is briefly unreachable. The database write succeeds; the publish fails. The customer is charged and receives a confirmation email, but the warehouse never hears about the order. Reversing the steps does not help: publish first, crash before the database commit, and the warehouse ships an order that does not exist.

This is the **dual-write problem**: updating two systems, here a database and a broker, without a transaction that covers both. One can succeed while the other fails.

## The transactional outbox

The **transactional outbox** turns two writes into one. The service writes the order *and* the outgoing event to its own database, in the same local transaction. A separate **relay** reads unsent rows from the outbox table and publishes them, marking each as sent afterwards.

\`\`\`text
  +----------- one DB transaction -----------+
  | INSERT orders(...)                       |
  | INSERT outbox(event = OrderPlaced, ...)  |
  +------------------------------------------+
                      |
          relay polls outbox, publishes,
          then marks rows as sent
                      v
  [ broker ] ---> warehouse (idempotent consumer)
\`\`\`

Either both rows exist or neither does. If the relay crashes after publishing but before marking a row as sent, it publishes that event again. The outbox gives you **at-least-once** publishing, so consumers must be idempotent, exactly as in the messaging lesson. Some databases let the relay read the change log instead of polling, but the principle is the same.

## Why not a distributed transaction?

Two-phase commit (2PC) can make a database and a broker commit atomically, but it needs both to support it, and a coordinator failure can leave participants blocked holding locks. Across independently owned services it couples their availability tightly. Most service architectures avoid it and accept eventual consistency, managed with outboxes and sagas.

## Sagas

A business process often spans several services: reserve stock, take payment, book a courier. Each step commits locally. If step three fails, steps one and two have already happened and cannot be rolled back by a database. A **saga**, a term from database research by Garcia-Molina and Salem, is a sequence of local transactions where each step has a **compensating action** that semantically undoes it.

\`\`\`javascript
function runSaga(steps) {
  const done = [];
  for (const step of steps) {
    try {
      step.action();
      done.push(step);
      console.log("did " + step.name);
    } catch (e) {
      console.log("failed " + step.name + ": " + e.message);
      for (const s of done.reverse()) {
        s.compensate();
        console.log("undid " + s.name);
      }
      return "compensated";
    }
  }
  return "completed";
}
const steps = [
  { name: "reserve stock", action: () => {}, compensate: () => {} },
  { name: "charge card", action: () => {}, compensate: () => {} },
  {
    name: "book courier",
    action: () => { throw new Error("no slots"); },
    compensate: () => {},
  },
];
console.log(runSaga(steps));
// Output:
// did reserve stock
// did charge card
// failed book courier: no slots
// undid charge card
// undid reserve stock
// compensated
\`\`\`

This small runner is synchronous and assumes that a step which throws did nothing. Over a network that is not safe: if \`charge card\` times out, the charge may have gone through. A real orchestrator awaits each step. When an outcome is unknown, it retries with the same idempotency key until it knows the answer, or it also runs the failed step's compensation, which must then be harmless when there is nothing to undo.

Compensation runs in reverse order. Compensations are not invisible rollbacks: a refund appears on the customer's statement, and an email may already have gone out. Design them as real business actions, make them idempotent, and make them retryable, because a compensation can fail too.

Order steps to reduce compensation pain. Put steps that are easy to undo, such as a stock reservation, before steps that are hard to undo, such as charging a card, and put steps that cannot be undone, such as dispatching a parcel, last. By this rule, a real shop might book the courier before charging the card, because a failed booking would then need no refund.

## Exactly once, really

Vendors sometimes advertise "exactly-once delivery". Over an unreliable network, a sender cannot know whether an unacknowledged message arrived, so it must either resend, risking duplicates, or not resend, risking loss. What systems actually achieve is **effectively-once processing**: at-least-once delivery combined with idempotent handling, so duplicates have no extra effect. When you read "exactly once", ask where the deduplication happens and what its boundaries are.

## When not to use them

- **One database is enough.** If all the steps touch one database, a plain local transaction is simpler and stronger than a saga.
- **Sagas for every request.** They add states, compensations and monitoring. Reserve them for genuinely cross-service business processes.

## Common mistakes

- **Publishing inside the transaction** and assuming the broker call rolls back with it. It does not.
- **Compensations that assume the forward step finished.** A step may have half-happened; compensations must tolerate that.
- **No visibility.** Record each saga's state so stuck instances can be found and resumed.`,
          keyTerms: [
            { term: "Dual-write problem", definition: "Updating two systems without a shared transaction, so one can succeed while the other fails." },
            { term: "Compensating action", definition: "A business action that semantically undoes an earlier saga step, such as a refund for a charge." },
            { term: "Effectively-once processing", definition: "At-least-once delivery combined with idempotent handling so duplicates have no extra effect." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an outbox relay",
            prompt: `Write \`relayOnce(rows, publish, markSent)\`, one polling pass of an outbox relay. \`rows\` is an array of outbox rows, oldest first, each with \`id\` and \`sent\`.

- Skip rows whose \`sent\` is already \`true\`.
- For each other row, in order, call \`publish(row)\` and then \`markSent(row)\`.
- If either call throws, stop the pass, so that later events do not overtake this one. The row stays unsent and the next pass tries it again.
- Return how many rows were both published and marked in this pass.

The starter marks each row before publishing it. Think about what happens to an event if the broker is down at that moment.`,
            starter: `function relayOnce(rows, publish, markSent) {
  let done = 0;
  for (const row of rows) {
    if (row.sent) continue;
    markSent(row);
    publish(row);
    done++;
  }
  return done;
}`,
            solution: `function relayOnce(rows, publish, markSent) {
  let done = 0;
  for (const row of rows) {
    if (row.sent) continue;
    try {
      publish(row);
      markSent(row);
    } catch (e) {
      return done;
    }
    done++;
  }
  return done;
}`,
            tests: [
              { name: "publishes unsent rows in order and marks them", check: "(() => { const rows = [{ id: 'a', sent: true }, { id: 'b', sent: false }, { id: 'c', sent: false }]; const log = []; const n = relayOnce(rows, (r) => log.push(r.id), (r) => { r.sent = true; }); return n === 2 && log.join(',') === 'b,c' && rows.every((r) => r.sent); })()" },
              { name: "a failed publish leaves the row unsent and stops the pass", check: "(() => { const rows = [{ id: 'a', sent: false }, { id: 'b', sent: false }]; const log = []; const n = relayOnce(rows, (r) => { if (r.id === 'a') throw new Error('broker down'); log.push(r.id); }, (r) => { r.sent = true; }); return n === 0 && log.length === 0 && !rows[0].sent && !rows[1].sent; })()" },
              { name: "the next pass publishes what the last one could not", check: "(() => { const rows = [{ id: 'a', sent: false }]; let up = false; const log = []; const publish = (r) => { if (!up) throw new Error('broker down'); log.push(r.id); }; const mark = (r) => { r.sent = true; }; relayOnce(rows, publish, mark); up = true; return relayOnce(rows, publish, mark) === 1 && log.join(',') === 'a' && rows[0].sent; })()" },
              { name: "a failed mark also stops the pass", check: "(() => { const log = []; const n = relayOnce([{ id: 'a', sent: false }, { id: 'b', sent: false }], (r) => log.push(r.id), () => { throw new Error('crash'); }); return n === 0 && log.join(',') === 'a'; })()" },
              { name: "a crash between publishing and marking causes a second delivery", check: "(() => { const rows = [{ id: 'a', sent: false }]; let crash = true; const log = []; const publish = (r) => log.push(r.id); const mark = (r) => { if (crash) throw new Error('crash'); r.sent = true; }; const first = relayOnce(rows, publish, mark); crash = false; return first === 0 && relayOnce(rows, publish, mark) === 1 && log.join(',') === 'a,a'; })()" },
            ],
            hints: [
              "Publish first and mark second. A crash between the two then repeats an event instead of losing it.",
              "Put both calls in one try block and return done from the catch block.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does a transactional outbox guarantee on its own?",
              options: [
                "Each event is delivered to consumers exactly once",
                "State and event commit atomically together",
                "Consumers process every event in strict global order",
                "The broker and database form one distributed transaction",
              ],
              answer: 1,
              feedback: [
                "The relay can publish an event twice, so delivery is at-least-once.",
                "Correct. Both rows are written in the same local transaction.",
                "Ordering depends on the broker and partitioning, not on the outbox.",
                "No distributed transaction is involved; that is the point of the pattern.",
              ],
              explain: "The outbox removes the dual-write problem by writing state and event in one local transaction. Publishing is still at-least-once.",
            },
            {
              type: "multi",
              prompt: "Which statements about saga compensations are true?",
              options: [
                "They should be idempotent and safe to retry",
                "They may be visible to customers, such as a refund",
                "They are automatic database rollbacks",
                "They run in the same order as the forward steps",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. Compensations can fail and be retried, so they must tolerate repeats.",
                "Correct. A compensation is a new business action, not an invisible undo.",
                "Each step has already committed locally; compensation is new work.",
                "Compensations run in reverse order of the completed steps.",
              ],
              explain: "Compensations are real, possibly visible business actions. Make them idempotent and run them in reverse order.",
            },
          ],
          takeaways: [
            "Writing to a database and a broker separately can lose or invent events; use a transactional outbox.",
            "Sagas replace cross-service transactions with local steps and compensating actions run in reverse.",
            "\"Exactly once\" in practice means at-least-once delivery plus idempotent processing.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A team adds retries to every HTTP client in its five-service call chain. During a database slowdown, traffic to the database jumps twentyfold and it stops responding entirely.",
            prompt: "What most likely happened?",
            options: [
              "The retries multiplied across layers and amplified the overload",
              "Retries caused the database to lose data it had already committed",
              "The database rejected the retries, treating them as a security attack",
              "Jitter made the retries arrive too slowly",
            ],
            answer: 0,
            feedback: [
              "Correct. Each layer's retries multiply, turning a slowdown into an overload.",
              "Retries add load; they do not by themselves lose committed data.",
              "Nothing in the scenario suggests security controls were involved.",
              "Jitter spreads retries out; it does not cause a twentyfold increase.",
            ],
            explain: "Retries at several layers multiply. Retry at one layer, cap attempts, back off with jitter and use a retry budget or breaker.",
          },
          {
            type: "single",
            prompt: "Which operation is naturally idempotent?",
            options: [
              "Add 10 loyalty points to account 42's balance",
              "Set account 42's email address to new@example.com",
              "Append a line to the audit log",
              "Charge £15 to the card saved on account 42 for repeat orders",
            ],
            answer: 1,
            feedback: [
              "Adding twice gives 20 points, so repeats change the result.",
              "Correct. Setting a value twice leaves the same final state.",
              "Appending twice creates two lines.",
              "Charging twice takes the money twice.",
            ],
            explain: "Setting a value to a fixed target is idempotent. Increments, appends and charges are not, unless you add an idempotency key.",
          },
          {
            type: "debug",
            prompt: "This circuit breaker should open after three consecutive failures. Click the line with the bug.",
            language: "javascript",
            code: "let state = \"closed\";\nlet failures = 0;\nfunction onFailure() {\n  failures++;\n  if (failures > 3) state = \"open\";\n}\nfunction onSuccess() {\n  failures = 0;\n  state = \"closed\";\n}\nonFailure(); onFailure(); onFailure();",
            answerLine: 5,
            fix: "if (failures >= 3) state = \"open\";",
            explain: "With > 3 the breaker opens only on the fourth failure. The threshold check should be >= 3.",
          },
          {
            type: "code",
            prompt: "Complete the ceiling calculation for capped exponential backoff, where attempt starts at 0.",
            language: "javascript",
            code: "function ceiling(attempt, baseMs, capMs) {\n  return Math.min(capMs, baseMs * Math.pow(2, ____));\n}\nconsole.log(ceiling(3, 100, 10000));",
            accept: ["attempt"],
            explain: "The ceiling doubles with each attempt: baseMs × 2^attempt, capped at capMs.",
          },
          {
            type: "multi",
            prompt: "An order service saves an order and publishes OrderPlaced as two separate operations, with no shared transaction and no outbox. Depending on which it does first, which outcomes are possible?",
            options: [
              "Order saved but event never published",
              "Event published for an order whose save rolled back",
              "Both steps always succeed or fail together",
              "The broker rolls back the database on failure",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. If it saves first, a broker outage after the commit loses the event.",
              "Correct. If it publishes first and the save then fails, the event describes an order that does not exist.",
              "Without a shared transaction, nothing ties the two outcomes together.",
              "Brokers have no ability to roll back another system's database.",
            ],
            explain: "This is the dual-write problem. A transactional outbox makes the event part of the database transaction.",
          },
          {
            type: "fill",
            prompt: "In a saga, the action that semantically undoes a completed step, such as refunding a charge, is called a ____ action.",
            accept: ["compensating", "compensation"],
            explain: "Compensating actions undo earlier steps as new business operations, run in reverse order.",
          },
          {
            type: "order",
            prompt: "Order the circuit breaker's journey through a dependency outage and recovery.",
            items: [
              "Closed: calls pass and failures are counted",
              "Failures reach the threshold and the breaker opens",
              "Open: calls fail fast during the cooldown",
              "Cooldown ends and a trial call is allowed (half-open)",
              "The trial succeeds and the breaker closes",
            ],
            explain: "Closed, open after the threshold, fail fast for the cooldown, half-open trial, then closed again on success.",
          },
          {
            type: "order",
            prompt: "A checkout saga must reserve stock, charge the card, book a courier and dispatch the parcel. Booking the courier fails. Put the events in the order a well-designed orchestrator produces them.",
            items: [
              "Reserve stock for the order",
              "Charge the customer's card",
              "Attempt to book a courier, which fails",
              "Refund the card charge",
              "Release the stock reservation",
              "Mark the order as cancelled and notify the customer",
            ],
            explain: "The forward steps run in the order the prompt gives. When the courier booking fails, compensations run in reverse order of completion: refund first, then release stock. Finally, the saga records its outcome and informs the customer.",
          },
        ],
      },
    },
    {
      id: "running-in-production",
      title: "Running systems in production",
      summary: "Observe systems with logs, metrics and traces, manage reliability with SLOs and error budgets, debug distributed failures and ship safely.",
      lessons: [
        {
          id: "observability-and-slos",
          title: "Observability, SLIs, SLOs and error budgets",
          objectives: [
            "Choose between logs, metrics and traces for a question",
            "Define an SLI and SLO for a user journey",
            "Calculate an error budget and a burn rate",
          ],
          body: `## Green dashboards, angry users

A podcast app's operations dashboard shows every server healthy: CPU at 40%, memory fine, no crashed processes. Meanwhile, social media fills with complaints that episodes will not download. The dashboard measured the machines, not the users' experience. Downloads were failing because a storage token had expired, and every server was cheerfully returning errors very efficiently.

**Observability** is the ability to answer new questions about a system's behaviour from the outside, using the data it emits. Monitoring tells you *whether* something is wrong; observability helps you find *what* and *why*.

## Three kinds of telemetry

| Signal | What it is | Good for | Watch out for |
|---|---|---|---|
| Logs | Timestamped records of events, ideally structured as key-value fields | Detail about one request or error | Volume and cost; unstructured text is hard to query |
| Metrics | Numeric measurements aggregated over time: counters, gauges, histograms | Dashboards, alerts, trends | High-cardinality labels, such as user ID, explode storage |
| Traces | A tree of timed spans showing one request's path across services | Finding where time went in a distributed call | Needs context propagation through every hop |

They work together. An alert on a **metric** says errors are up. A **trace** of a failing request shows the payments span timing out. The **logs** for that span show the exact error from the provider.

OpenTelemetry is a widely used, vendor-neutral standard for producing all three. Busy systems keep only a sample of their traces; if yours does, make sure that failed and slow requests are kept.

For services that handle requests, a good starting set of metrics is the four golden signals described in Google's SRE book: **latency**, **traffic**, **errors** and **saturation** (how full the most constrained resource is).

## SLIs, SLOs and SLAs

- A **service level indicator (SLI)** measures user experience as a ratio of good events to valid events. Example: the proportion of episode-download requests that succeed within 2 seconds.
- A **service level objective (SLO)** is a target for an SLI over a window. Example: 99.5% of downloads succeed within 2 seconds, measured over 30 days.
- A **service level agreement (SLA)** is a contract with customers, with consequences such as refunds if it is missed. SLAs are usually looser than internal SLOs, so you notice trouble before it costs money.

Pick SLIs close to the user. "Server is up" is a poor SLI; "download succeeded" is a good one. Measure at the load balancer or client where you can, since a crashed server logs nothing.

## Error budgets

An SLO of 99.9% means 0.1% of events may fail. That allowance is the **error budget**. It turns reliability into a resource the team can spend on releases and experiments. When the budget is healthy, ship faster. When it is nearly spent, slow down and invest in reliability. This gives product and engineering a shared, numeric way to settle the "features or stability?" argument.

The **burn rate** says how fast you are spending the budget: the current error rate divided by the error rate the SLO allows. A burn rate of 1 spends the budget exactly over the window. A burn rate of 10 would spend a 30-day budget in 3 days.

\`\`\`javascript
function errorBudget(slo, totalRequests, failedRequests) {
  const allowed = (1 - slo) * totalRequests;
  return {
    allowed: allowed,
    remaining: allowed - failedRequests,
    spent: failedRequests / allowed,
  };
}
const month = errorBudget(0.999, 12000000, 4200);
console.log("allowed failures: " + month.allowed.toFixed(0));
console.log("remaining: " + month.remaining.toFixed(0));
console.log("budget spent: " + (month.spent * 100).toFixed(0) + "%");

const lastHour = { total: 20000, failed: 290 };
const burnRate = (lastHour.failed / lastHour.total) / (1 - 0.999);
const daysToExhaust = 30 / burnRate;
console.log("burn rate: " + burnRate.toFixed(1) + "x");
console.log("full budget gone in " + daysToExhaust.toFixed(1) + " days at this rate");
// Output:
// allowed failures: 12000
// remaining: 7800
// budget spent: 35%
// burn rate: 14.5x
// full budget gone in 2.1 days at this rate
\`\`\`

## Alerting on symptoms

Alert on what users feel, using burn rate, rather than on every cause. "CPU above 80%" pages someone at night for a machine that is busy but serving users well. "Burning the download error budget at 14 times the sustainable rate for the last hour" pages someone because users are hurting now. A useful piece of arithmetic: a burn rate of 14.4 sustained for one hour spends 14.4 / 720 = 2% of a 30-day budget, which is a reasonable threshold for waking a person. Slower burns can create a ticket instead of a page.

## When not to over-instrument

- **Unbounded metric labels.** A label per user or per URL with IDs in it can create millions of time series.
- **Logging everything at debug level in production.** It costs money and hides the signal. Log events, errors and decisions with enough context to act on.
- **Aiming for 100%.** A 100% SLO leaves no budget for change, and users cannot tell 99.99% from 100% through their own networks.`,
          keyTerms: [
            { term: "SLI", definition: "Service level indicator: a ratio of good events to valid events that reflects user experience." },
            { term: "Burn rate", definition: "How fast an error budget is being spent, relative to the rate that would exactly use it up over the window." },
            { term: "Four golden signals", definition: "Latency, traffic, errors and saturation: a starting set of metrics for request-serving systems." },
          ],
          exercise: {
            type: "predict",
            title: "How much budget is left?",
            language: "javascript",
            code: `const slo = 0.995;
const windowMinutes = 30 * 24 * 60;
const incidentMinutes = [90, 45];
let used = 0;
for (const m of incidentMinutes) used += m;
const allowed = (1 - slo) * windowMinutes;
console.log("remaining: " + (allowed - used).toFixed(0) + " min");`,
            prompt: "A time-based SLO of 99.5% over 30 days has had two full outages this month. What does this print?",
            accept: ["remaining: 81 min"],
            explain: "A 30-day window has 43,200 minutes. 0.5% of that is 216 minutes of allowed downtime. Two incidents used 135 minutes, leaving 81.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Checkout errors have risen. The on-call engineer can see an error-rate alert but cannot tell which of six services is responsible.",
              prompt: "Which telemetry most directly shows where the failing requests spend their time?",
              options: [
                "A per-host CPU and memory dashboard for every service",
                "Distributed traces of failing requests",
                "Daily summary emails of total traffic per service",
                "A log of every deployment in the last year",
              ],
              answer: 1,
              feedback: [
                "Host metrics show machine health, not the path of a failing request.",
                "Correct. A trace shows each span and its duration across services.",
                "Daily summaries are far too coarse for an ongoing incident.",
                "Recent deployments are useful context, but a year of history does not locate the failing hop.",
              ],
              explain: "Traces follow one request across services, which is exactly what is needed to find the failing hop.",
            },
            {
              type: "single",
              prompt: "Which is the best SLI for a photo-upload feature?",
              options: [
                "Percentage of upload servers with CPU below 80%",
                "Proportion of valid uploads that succeed within 5 seconds",
                "Number of upload servers currently running and passing health checks",
                "Average memory use of the upload service across all hosts",
              ],
              answer: 1,
              feedback: [
                "CPU is a cause-side metric; users do not experience it directly.",
                "Correct. It measures what the user experiences, as a ratio of good to valid events.",
                "Running servers can still fail every request.",
                "Memory use says nothing about whether uploads succeed.",
              ],
              explain: "Good SLIs are ratios of good events to valid events, measured close to the user.",
            },
            {
              type: "fill",
              prompt: "An SLO of 99.9% over 2,000,000 requests allows ____ failed requests.",
              accept: ["2000", "2,000"],
              explain: "The error budget is 0.1% of 2,000,000, which is 2,000 requests.",
            },
          ],
          takeaways: [
            "Logs give detail, metrics give trends and alerts, traces give the path of one request.",
            "SLIs measure user experience as good events over valid events; SLOs set targets over a window.",
            "Error budgets and burn rates turn reliability into a number teams can plan and alert on.",
          ],
        },
        {
          id: "debugging-distributed-systems",
          title: "Debugging distributed systems and responding to incidents",
          objectives: [
            "Reconstruct a request across services using correlation IDs",
            "Investigate a distributed failure with explicit hypotheses",
            "Run an incident and a blameless postmortem",
          ],
          body: `## Intermittent 502s

At 19:40 on a Friday, a ticket-resale marketplace starts returning HTTP 502 errors on about 4% of checkouts. The gateway logs show the 502s. The orders service logs show nothing unusual. The payments service logs show some timeouts, but it handles thousands of requests a minute and nobody can tell which of its log lines belong to the failing checkouts.

Debugging one program, you can step through it. Debugging a distributed system, the evidence is scattered across machines, clocks disagree, and failures are partial and intermittent. The general method of debugging and tools such as \`git bisect\` are covered in [Refactoring and Legacy Code](#/course/refactoring-legacy-code). This lesson covers what is different across services.

## Correlation IDs

The first requirement is being able to follow one request. The edge of the system, such as the gateway, assigns each request a **correlation ID** (or trace ID) and every service passes it on in a header and includes it in every log line. The W3C Trace Context standard defines a \`traceparent\` header for this, and most tracing libraries use it.

\`\`\`javascript
const logs = [
  { svc: "gateway", id: "req-9", msg: "POST /checkout" },
  { svc: "orders", id: "req-8", msg: "created order 311" },
  { svc: "orders", id: "req-9", msg: "created order 312" },
  { svc: "payments", id: "req-8", msg: "charged 25.00" },
  { svc: "payments", id: "req-9", msg: "provider timeout after 3000 ms" },
  { svc: "gateway", id: "req-9", msg: "502 returned after 3020 ms" },
];
function follow(lines, id) {
  return lines.filter((l) => l.id === id).map((l) => l.svc + ": " + l.msg);
}
for (const line of follow(logs, "req-9")) console.log(line);
// Output:
// gateway: POST /checkout
// orders: created order 312
// payments: provider timeout after 3000 ms
// gateway: 502 returned after 3020 ms
\`\`\`

Now the story is clear: request 9 created an order, the payment provider timed out, and the gateway returned 502. It also reveals a second problem: order 312 exists without a payment. You will want to know what happens to it.

## Investigating with hypotheses

Under pressure, people change things at random. Work like a scientist instead:

1. **Scope the impact.** Which users, endpoints, regions, versions? 4% of checkouts, all regions, only card payments.
2. **Build a timeline.** When did it start? What changed near then: deploys, configuration, traffic, a dependency's status page?
3. **List hypotheses** that explain *all* the evidence, not just some of it.
4. **Test the cheapest discriminating one first.** Which check would rule a hypothesis in or out fastest?
5. **Change one thing at a time** and record what you did and when.

\`\`\`text
  evidence --> hypotheses --> cheapest test --> result
      ^                                           |
      +-------------- update and repeat ----------+
\`\`\`

For the marketplace: hypothesis A, a new release slowed payments; hypothesis B, the provider is degraded; hypothesis C, a connection pool is exhausted. The release went out at 15:00, hours before the errors, which weakens A. Traces show the provider span itself taking 3 seconds, while pool metrics are flat, which points to B.

Beware of clocks. Timestamps from different machines can disagree by milliseconds or more, so do not infer causality from log order across hosts alone. The parent-child links between spans in a trace are more reliable, because they record which call caused which, whatever the clocks say.

## Responding to the incident

**Mitigate first, understand later.** Restore service, then find the root cause. Mitigations include rolling back a release, failing over, turning off a feature, or shedding load. Here, the team routes new card payments to a secondary provider while the primary is degraded. Checkouts that already timed out are not simply sent again: the primary may have charged them, and the secondary does not know its idempotency keys. Those orders wait until the primary's record has been checked.

Clear roles stop chaos:

- **Incident commander**: coordinates, decides, keeps the timeline. Does not debug.
- **Operations lead**: investigates and applies changes.
- **Communications lead**: updates support, stakeholders and the status page at a regular interval.

## Blameless postmortems

After the incident, write a **postmortem**: a summary of the impact, a timeline, contributing factors, what went well, what was lucky, and action items with owners and dates. Make it **blameless**: assume people acted reasonably given what they knew. "An engineer misconfigured the timeout" ends the inquiry. "The timeout could be changed without review, and no alert fired when it was" leads to fixes in the system. People who fear blame hide information, and hidden information causes the next incident.

## Common mistakes

- **No correlation IDs** until the first big incident, when it is too late to add them.
- **Declaring "root cause: human error".** It is a starting point for questions, not a conclusion.
- **Action items without owners**, which quietly never happen.
- **Leaving orphaned state.** Order 312 needs a reconciliation job or a saga compensation, or it becomes a support ticket.`,
          keyTerms: [
            { term: "Correlation ID", definition: "An identifier assigned at the edge and passed through every service so one request's logs and spans can be joined." },
            { term: "Incident commander", definition: "The person who coordinates an incident response, makes decisions and tracks the timeline, without debugging hands-on." },
            { term: "Blameless postmortem", definition: "An incident review that looks for systemic contributing factors instead of individual fault." },
          ],
          exercise: {
            type: "order",
            title: "Run the incident",
            prompt: "Put these incident-response steps for the 502 incident in a sensible order.",
            items: [
              "Declare an incident and assign an incident commander",
              "Scope the impact: which users, endpoints and regions",
              "Build a timeline of recent changes and form hypotheses",
              "Apply a mitigation, such as routing new payments to a secondary provider",
              "Confirm the SLI has recovered and close the incident",
              "Write a blameless postmortem with owned action items",
            ],
            explain: "Coordination comes first, then scoping and hypotheses to guide a mitigation. Recovery is confirmed against the user-facing SLI before closing, and the postmortem follows once service is stable.",
          },
          check: [
            {
              type: "single",
              prompt: "Why must a correlation ID be created at the edge and passed through every service?",
              options: [
                "Services reject requests that carry no ID header",
                "It lets one request's log lines be joined across every service",
                "It encrypts the request for safe tracing",
                "It replaces the need for timestamps in every log line from every service",
              ],
              answer: 1,
              feedback: [
                "Services do not need the ID to work; it exists for diagnosis.",
                "Correct. Without a shared ID, logs from different services cannot be linked to one request.",
                "A correlation ID is an identifier, not encryption.",
                "Timestamps are still needed; the ID links lines, it does not order them.",
              ],
              explain: "A shared ID, propagated through every hop and logged everywhere, is what lets you reconstruct one request's path.",
            },
            {
              type: "multi",
              prompt: "Which postmortem statements follow a blameless approach?",
              options: [
                "The config change bypassed review because the tool allowed direct edits",
                "No alert fired because the SLO covered only the web client",
                "Sam made a careless mistake and should simply be more careful next time",
                "The root cause was human error",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. It points to a system gap that can be fixed.",
                "Correct. It identifies a monitoring gap, not a person to blame.",
                "Blaming an individual discourages honest reporting and fixes nothing systemic.",
                "\"Human error\" ends the inquiry instead of asking why the error was possible.",
              ],
              explain: "Blameless postmortems describe systemic contributing factors, which can be fixed, rather than individual fault.",
            },
          ],
          takeaways: [
            "Assign a correlation ID at the edge and log it in every service.",
            "Investigate with explicit hypotheses, testing the cheapest discriminating one first.",
            "Mitigate first, use clear incident roles, and follow up with a blameless postmortem.",
          ],
        },
        {
          id: "security-and-deployment",
          title: "Security boundaries and deployment strategies",
          objectives: [
            "Identify trust boundaries in a system design",
            "Apply least privilege to services and data",
            "Choose between rolling, blue/green and canary deployments",
          ],
          body: `## A webhook that trusted too much

A subscription service accepts payment webhooks from its card processor at \`/webhooks/payments\`. The handler marks subscriptions as paid when it receives a "payment succeeded" event. Nobody checked the signature on the webhook, because "only the processor knows the URL". A curious customer found the URL in a public help article, sent a crafted request and gave themselves a year of premium access. The code was correct; the architecture had a **trust boundary** that nobody had drawn.

## Trust boundaries

A **trust boundary** is any point where data or control passes from a less trusted zone to a more trusted one. Draw them on your architecture diagrams:

\`\`\`text
  [ internet / browsers ]   untrusted
   ======= boundary 1: TLS, auth, rate limits =======
  [ API gateway ]
   ======= boundary 2: service identity ============
  [ orders ] [ billing ] [ webhooks ] <=| boundary 4 |= [ processor ]
   ======= boundary 3: least-privilege credentials ==
  [ databases ] [ object storage ]
\`\`\`

Boundary 4 is the one that nobody had drawn: the card processor is outside your system, so its webhooks need a signature check.

At every boundary, ask:

- **Who is calling?** Authenticate users with sessions or tokens, services with service identities such as mutual TLS or signed tokens, and webhooks with signatures or shared secrets. For webhooks, also reject old timestamps and event IDs you have already processed, because a valid signed request can be captured and replayed.
- **What may they do?** Authorise each action, not just each login.
- **Is the input valid?** Validate and constrain data on the trusted side of the boundary. Never rely on the client to have done it.

Inside the network is not automatically safe. If one service is compromised, an attacker who can call every other service freely has the whole system. Treating internal calls as needing authentication too is often called a **zero-trust** approach.

## Least privilege

Give every component only the access it needs, and no more:

- Each service gets its **own database credentials**, limited to its own tables. The reporting service gets read-only access.
- Cloud roles are scoped per service. The thumbnail worker can read one storage bucket, not all of them.
- **Secrets** live in a secrets manager or the platform's secret store, never in source code or container images, and are rotated.

Least privilege limits the **blast radius** of a bug or a breach, the same idea you met for decisions in the first module. The OWASP cheat sheets are a practical reference for service-to-service security.

## Deployment strategies

How you release changes is also architecture: it decides how much damage a bad release can do and how fast you can undo it.

| Strategy | How it works | Rollback | Cost | Risk exposure |
|---|---|---|---|---|
| Rolling | Replace instances a few at a time | Roll forward or back gradually | Low | Mixed versions run together |
| Blue/green | Run a full new environment, switch traffic at once | Switch back instantly | Double capacity during release | All users at once after the switch |
| Canary | Send a small share of traffic, such as 1–5%, to the new version, compare SLIs, then widen | Route the canary share back | Moderate; needs good metrics | Only the canary share sees a bad release |

A canary is only as good as its comparison. Define in advance which SLIs decide promotion, such as error rate and p99 latency against the current version, and promote automatically or stop automatically. Include a signal that can see the failure you fear. A wrong price returns quickly with status 200, so a pricing release must also compare its prices with the old version's. Assign the canary by user, not by request. If 2% of requests are picked at random, a customer who makes ten has about an 18% chance of meeting the new version, and may see two prices. Rolling and canary releases mean two versions run at once, so database schema changes must stay compatible with both, typically by expanding the schema first and contracting it later. That technique, and **feature flags** for separating deployment from release, are covered in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).

## When not to use them

- **Blue/green for stateful systems** is hard: both environments usually share a database, so the switch does not roll back data changes.
- **Canaries without enough traffic.** At 20 requests a minute, 1% is one request every five minutes, too few to compare SLIs. Use a longer canary period or a larger share.
- **Network-only security.** Firewalls help, but a design that relies only on "the network is private" fails when one machine is compromised.

## Common mistakes

- **Shared admin credentials** used by every service.
- **Unsigned webhooks** trusted because the URL is "secret".
- **Big-bang releases** with no automated rollback and no SLI comparison.`,
          keyTerms: [
            { term: "Trust boundary", definition: "A point where data or control passes from a less trusted zone to a more trusted one." },
            { term: "Least privilege", definition: "Giving each component only the permissions it needs to do its job." },
            { term: "Canary release", definition: "Sending a small share of traffic to a new version and comparing SLIs before widening the rollout." },
          ],
          exercise: {
            type: "match",
            title: "Match the practice to its purpose",
            prompt: "Match each security or deployment practice to what it achieves.",
            pairs: [
              ["Webhook signature check", "Proves an inbound event really came from the provider"],
              ["Per-service database credentials", "Limits what a compromised service can read or change"],
              ["Canary release", "Exposes a small share of traffic to a new version first"],
              ["Blue/green deployment", "Switches all traffic between two full environments"],
              ["Secrets manager", "Keeps credentials out of code and images, with rotation"],
            ],
            explain: "Signatures authenticate callers at a trust boundary; per-service credentials and a secrets manager apply least privilege; canary and blue/green are deployment strategies with different exposure and rollback properties.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team releases a new pricing engine. Their service handles about 3,000 requests per minute, and they want to limit how many customers could see a wrong price.",
              prompt: "Which release strategy fits best?",
              options: [
                "Blue/green, switching all traffic at once",
                "A 2% canary, promoted on price checks and errors",
                "A rolling release across all instances in one minute",
                "Deploying straight to production on Friday evening",
              ],
              answer: 1,
              feedback: [
                "Blue/green rolls back fast but exposes every customer at the moment of the switch.",
                "Correct. Only about 60 requests a minute are exposed, and comparing prices with the old engine catches wrong prices that error rate alone would miss.",
                "A fast rolling release exposes everyone within a minute, with little time to detect a problem.",
                "Timing aside, this has no mechanism to limit exposure.",
              ],
              explain: "A canary limits exposure while there is enough traffic to compare versions. The comparison must include a signal that can see the failure you fear, here the prices themselves.",
            },
            {
              type: "single",
              prompt: "Which change best applies least privilege to a reporting service that reads order data?",
              options: [
                "Give it the same admin credentials as the orders service",
                "Give it read-only credentials scoped to the tables it reports on",
                "Put it on the same network segment as the database",
                "Store its database password in the source repository for convenience",
              ],
              answer: 1,
              feedback: [
                "Shared admin credentials give the reporting service far more power than it needs.",
                "Correct. Read-only, table-scoped access limits the damage if it is compromised.",
                "Network placement is not a permission; it does not limit what it can do once connected.",
                "Secrets in source control leak to everyone with repository access.",
              ],
              explain: "Least privilege means the narrowest permissions that let the component do its job.",
            },
          ],
          takeaways: [
            "Draw trust boundaries and authenticate, authorise and validate at each one.",
            "Give every service its own narrowly scoped credentials, and keep secrets out of code.",
            "Pick rolling, blue/green or canary releases by exposure, rollback speed and cost.",
          ],
          resources: [
            { title: "OWASP Microservices Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html", note: "Service-to-service authentication, authorisation and logging guidance" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A download service has a 99.9% monthly SLO. In the last hour, 0.5% of requests failed.",
            prompt: "What is the burn rate, and what does it suggest?",
            options: [
              "0.5x: the budget is being spent slowly, no action needed",
              "5x: a full 30-day budget would last about six days",
              "50x: the whole month's error budget has already been used up entirely",
              "1x: exactly on target for the month",
            ],
            answer: 1,
            feedback: [
              "The burn rate divides the error rate by the allowed rate, 0.5% / 0.1%, giving 5, not 0.5.",
              "Correct. 0.5% / 0.1% = 5, and 30 days / 5 = 6 days for a full budget.",
              "That would need a 5% error rate.",
              "A burn rate of 1 would be a 0.1% error rate.",
            ],
            explain: "Burn rate = observed error rate / allowed error rate = 0.005 / 0.001 = 5. At that rate a 30-day budget lasts 6 days.",
          },
          {
            type: "single",
            prompt: "Which is the difference between an SLO and an SLA?",
            options: [
              "An SLO is an internal target; an SLA is a contract with consequences",
              "An SLO measures servers; an SLA measures users",
              "An SLA is always stricter than the matching SLO",
              "They are two names for the same thing",
            ],
            answer: 0,
            feedback: [
              "Correct. SLAs carry contractual consequences, such as service credits.",
              "Both should be based on user-facing indicators.",
              "SLAs are usually looser, so internal SLOs warn you first.",
              "They differ in audience and consequences.",
            ],
            explain: "SLOs are internal reliability targets; SLAs are external commitments, usually looser, with penalties.",
          },
          {
            type: "debug",
            prompt: "This function should return the fraction of the error budget already spent. Click the faulty line.",
            language: "javascript",
            code: "function budgetSpent(slo, total, failed) {\n  const allowed = slo * total;\n  return failed / allowed;\n}\nconsole.log(budgetSpent(0.999, 1000000, 500));",
            answerLine: 2,
            fix: "const allowed = (1 - slo) * total;",
            explain: "The allowed failures are the complement of the SLO: (1 − 0.999) × 1,000,000 = 1,000. Multiplying by the SLO itself gives 999,000 and makes any spend look tiny.",
          },
          {
            type: "multi",
            prompt: "During a live incident, which actions belong to the incident commander?",
            options: [
              "Coordinating responders and making decisions",
              "Keeping the incident timeline",
              "Personally debugging the failing service",
              "Writing the code fix alone",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Coordination and decisions are the commander's main job.",
              "Correct. The commander tracks what happened and when.",
              "Hands-on debugging pulls the commander away from coordination.",
              "Fixes are made by the operations lead and responders.",
            ],
            explain: "The incident commander coordinates and decides; others investigate and change the system.",
          },
          {
            type: "fill",
            prompt: "A 30-day time-based SLO of 99.9% allows about ____ minutes of downtime.",
            accept: ["43.2", "43"],
            explain: "30 × 24 × 60 = 43,200 minutes; 0.1% of that is 43.2 minutes.",
          },
          {
            type: "scenario",
            scenario: "A service receives inbound webhooks from a shipping partner and updates parcel status. Anyone who learns the URL can currently post fake updates.",
            prompt: "What is the most important fix?",
            options: [
              "Rename the webhook URL to something harder to guess",
              "Verify each webhook's signature",
              "Rate-limit the endpoint to 10 requests a minute",
              "Log every webhook body for later review",
            ],
            answer: 1,
            feedback: [
              "A secret URL is not authentication; it leaks through logs and traffic.",
              "Correct. Signature checks authenticate the caller at the trust boundary. Rejecting old or repeated events then stops replays.",
              "Rate limits slow abuse but still accept forged updates.",
              "Logging helps investigation but does not prevent forged updates.",
            ],
            explain: "Inbound webhooks cross a trust boundary, so they must be authenticated, typically with a signature.",
          },
          {
            type: "order",
            prompt: "Order the sections of a blameless postmortem as the outline in this module's incident lesson lists them.",
            items: [
              "Summary of impact and duration",
              "Timeline of detection, response and recovery",
              "Contributing factors in the system",
              "What went well and where we got lucky",
              "Action items with owners and due dates",
            ],
            explain: "Postmortems start with impact, then the timeline, then analysis of contributing factors and lessons, ending with owned actions.",
          },
        ],
      },
    },
    {
      id: "documenting-and-evolving",
      title: "Documenting and evolving architecture",
      summary: "Record decisions as ADRs, communicate structure with C4 diagrams, protect qualities with fitness functions and run a full design and review.",
      lessons: [
        {
          id: "adrs-and-c4",
          title: "Architecture decision records and C4 diagrams",
          objectives: [
            "Write an ADR with context, decision and honest consequences",
            "Draw C4 system context and container diagrams in text",
            "Keep architecture documentation close to the code and current",
          ],
          body: `## "Why on earth did we do this?"

A new engineer joins a team that runs an order platform and asks why order events go through a database table before reaching the broker. It looks like needless complexity. Nobody who made the choice is still on the team. The engineer proposes removing it, and after two weeks of work someone finds an old chat thread: the table is a transactional outbox, added after the warehouse silently missed orders. The decision was sound; its *reasoning* was lost.

## Architecture decision records

An **architecture decision record (ADR)** captures one significant decision in a short document stored with the code. The widely used format comes from Michael Nygard: a title, a **status**, the **context** that forced a decision, the **decision** itself and its **consequences**, good and bad. Many teams add the options they rejected.

Here is an ADR for the outbox, written as the team should have written it:

\`\`\`text
ADR-0012: Publish order events via a transactional outbox

Status: Accepted (supersedes ADR-0005)

Context
- Orders are saved in PostgreSQL, then OrderPlaced is
  published to the broker in a separate call.
- On 3 March a broker outage lost 41 OrderPlaced events;
  the warehouse never shipped those orders.
- We need events to be published if and only if the
  order commits. Two-phase commit is not available.

Options considered
1. Publish after commit, retry in memory (current).
2. Transactional outbox table plus a relay.
3. Change-data-capture from the database log.

Decision
Option 2. Write the event to an outbox table in the
order transaction; a relay publishes and marks rows.

Consequences
+ No lost or invented events from dual writes.
- Publishing is at-least-once: consumers must dedupe.
- One more process (the relay) to run and monitor.
- Adds about 1 s of delivery delay (poll interval).
Revisit if: event volume needs sub-second delivery.
\`\`\`

Good ADRs are short, written when the decision is made, and **immutable**: when a decision changes, you write a new ADR that supersedes the old one, so the history stays readable. Store them in the repository, for example in \`docs/adr/\`, so they are reviewed in pull requests like code. The negative consequences are the most valuable part. They tell future readers what was knowingly traded away.

The status field gives ADRs a simple lifecycle: **Proposed**, **Accepted**, then possibly **Deprecated** or **Superseded**. A proposed ADR doubles as an asynchronous review. Open a pull request with the status set to Proposed, let colleagues challenge the context and options in comments, and merge it as Accepted once the discussion settles. The decision and the debate then live side by side in the repository history.

## C4 diagrams

Most architecture diagrams fail because they mix levels: a box for "the database" next to a box for "the PDF helper class", joined by unlabelled arrows. The **C4 model**, created by Simon Brown, fixes this with four zoom levels:

1. **System context**: your system as one box, the people who use it and the external systems it talks to.
2. **Containers**: the separately runnable or deployable parts, such as web apps, APIs, databases and queues, with their technology. (A C4 "container" is not specifically a Docker container.)
3. **Components**: the major building blocks inside one container.
4. **Code**: classes or functions, usually generated from the code when needed at all.

Most teams get the most value from the first two. A context diagram for the order platform:

\`\`\`text
  [Customer] --places orders--> +----------------+
                                | Order platform |
  [Warehouse staff] --picks---> |  (this system) |
                                +----------------+
                  takes payments |      | sends emails
                                 v      v
                  [Card processor]   [Email provider]
\`\`\`

And its containers:

\`\`\`text
  +-----------+ places orders +--------------+ reads and    +------------+
  | Web app   |-------------->| Orders API   |------------->| Orders DB  |
  | React     | HTTPS/JSON    | Node.js      | writes, SQL  | PostgreSQL |
  +-----------+               +--------------+              +------------+
                                                                  ^
                                                polls outbox, SQL |
  +-----------+ delivers      +--------------+ publishes    +------------+
  | Warehouse |<--------------| Order events |<-------------| Outbox     |
  | service   | OrderPlaced,  | RabbitMQ     | OrderPlaced, | relay      |
  | Node.js   | AMQP          |              | AMQP         | Node.js    |
  +-----------+               +--------------+              +------------+
\`\`\`

Every box has a name, a technology and, in a fuller version, a one-line responsibility. Every arrow says what flows and how. The people and external systems from the context diagram are left out here to save space; a full container diagram keeps them. A legend explains any shapes or colours.

## Keeping documentation alive

Documentation rots when it lives far from the code and nobody owns it. Practical habits:

- Write the ADR in the same pull request as the change it describes.
- Keep diagrams as text or "diagrams as code" in the repository, so a reviewer sees them change.
- Link ADRs from the C4 diagrams and the README, so a reader can move from structure to reasons.
- Review the context and container diagrams when a new container or external system appears.

## Common mistakes

- **ADRs only for big, obvious choices.** Small decisions that are costly to reverse, such as an ID format, also deserve one.
- **Editing old ADRs to match today.** Supersede instead; the history is the point.
- **One giant diagram.** If a diagram needs a zoom tool, split it by C4 level.`,
          keyTerms: [
            { term: "ADR", definition: "A short, immutable record of one architectural decision with its context and consequences." },
            { term: "Superseded", definition: "The status of an ADR that has been replaced by a later decision record." },
            { term: "C4 container", definition: "A separately runnable or deployable part of a system, such as an API, web app, database or queue." },
          ],
          exercise: {
            type: "reflect",
            title: "Write an ADR you wish existed",
            prompt: "Choose a decision from a system you know, or the cache-aside choice for the electronics shop from the caching lesson. Write a complete ADR: title, status, context with concrete facts, at least two rejected options, the decision, and at least two negative consequences. Add a \"revisit if\" line. Then draw a container diagram in text for the part of the system the decision affects.",
            guidance: `A strong ADR:

- has a specific title that states the decision, not the topic ("Cache product descriptions for 10 minutes; never cache prices"), not "Caching";
- gives context with numbers and events, such as load, incidents or constraints, rather than opinions;
- lists rejected options fairly, so a reader can see they were real candidates;
- states negative consequences honestly, such as staleness windows or extra operational work;
- includes a falsifiable "revisit if" condition tied to a metric or assumption;
- fits on one screen;
- comes with a diagram that shows the affected containers, with a technology in every box and a label on every arrow.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Two years after ADR-0009 chose a document database for user profiles, the team moves profiles back into PostgreSQL.",
              prompt: "How should the decision change be recorded?",
              options: [
                "Edit ADR-0009 to describe PostgreSQL instead",
                "Delete ADR-0009 and leave a note in the README",
                "Write a new ADR superseding ADR-0009",
                "Record the change only in the commit message",
              ],
              answer: 2,
              feedback: [
                "Editing erases the history of why the original store was chosen.",
                "Deleting loses the reasoning and the lessons from the first decision.",
                "Correct. ADRs are immutable; a new record supersedes the old one.",
                "Commit messages are hard to find later and lack the structure of an ADR.",
              ],
              explain: "ADRs are append-only. Superseding preserves the reasoning behind both decisions.",
            },
            {
              type: "single",
              prompt: "In the C4 model, which of these is a container?",
              options: [
                "The PDF rendering class inside the reporting API's code base",
                "The reporting API, deployed as its own Node.js service",
                "The finance team who read the reports",
                "The bank's external payment network",
              ],
              answer: 1,
              feedback: [
                "A class is at the code or component level, not the container level.",
                "Correct. A separately deployable application is a container.",
                "People appear on the system context diagram, not as containers.",
                "External systems are shown on the context diagram as separate systems.",
              ],
              explain: "A C4 container is a separately runnable or deployable part, such as an API, web app or database.",
            },
          ],
          takeaways: [
            "ADRs record context, decision, rejected options and consequences, and are superseded rather than edited.",
            "C4 separates context, containers, components and code; most teams need the first two.",
            "Keep ADRs and text diagrams in the repository and change them in the same pull request as the code.",
          ],
        },
        {
          id: "evolutionary-architecture",
          title: "Evolutionary architecture and fitness functions",
          objectives: [
            "Write a fitness function that checks an architectural goal automatically",
            "Classify decisions by reversibility and adjust effort accordingly",
            "Plan incremental migration instead of a rewrite",
          ],
          body: `## Quality that quietly erodes

A learning platform launched with a clear rule: the web front end talks only to the API gateway, and no service reads another service's database. Two years and 40 engineers later, a dashboard reads directly from the billing database "just for one report", and the web app calls the search service directly "for speed". Each shortcut was small and reasonable on its day. Together, they mean billing cannot change its schema without breaking reporting, and the gateway's rate limits no longer protect search. Nobody decided to abandon the architecture. It eroded one pull request at a time.

## Fitness functions

An **architectural fitness function** is an automated check that measures how well the system still meets an architectural goal. The term comes from *Building Evolutionary Architectures* by Neal Ford, Rebecca Parsons and Patrick Kua. The idea is to treat architectural qualities like functional behaviour: if it matters, test it, continuously.

Fitness functions come in many forms:

| Goal | Fitness function |
|---|---|
| Containers call only allowed neighbours | Compare observed calls from traces with an allowed list |
| Checkout p99 stays under 800 ms | Load test in the pipeline fails above budget |
| No service reads another's database | Database grants checked against an ownership map |
| Front-end stays small for mobile | Build fails if any bundle exceeds a size limit |
| Dependencies stay patched | Scheduled scan fails on known critical vulnerabilities |

Here is one that checks per-hop latency budgets, like the budget you split in the first module, against p99 values measured by a load test:

\`\`\`javascript
const budgetsMs = { gateway: 20, orders: 80, stock: 100, payment: 450 };
const measuredP99 = { gateway: 14, orders: 95, stock: 60, payment: 430 };
function overBudget(budgets, measured) {
  const problems = [];
  for (const hop of Object.keys(budgets)) {
    if (!(hop in measured)) problems.push(hop + ": no measurement");
    else if (measured[hop] > budgets[hop]) {
      problems.push(hop + ": " + measured[hop] + " ms > " + budgets[hop] + " ms");
    }
  }
  return problems;
}
const problems = overBudget(budgetsMs, measuredP99);
console.log(problems.length === 0 ? "fitness: pass" : "fitness: FAIL");
for (const p of problems) console.log("  " + p);
// Output:
// fitness: FAIL
//   orders: 95 ms > 80 ms
\`\`\`

Passing every hop does not prove that the whole path is fast enough, because percentiles do not add up. The same load test must also check the end-to-end p99 against the 800 ms target.

Note that a missing measurement is a failure too. A check that silently passes when data is absent gives false confidence.

Run cheap fitness functions on every build and expensive ones, such as load tests, nightly or before release. When one fails, either fix the code or consciously change the goal and record why in an ADR. Both are fine; drifting silently is not.

## Reversibility

Not every decision deserves the same care. Some teams describe decisions as **one-way doors**, hard to walk back through, such as choosing a primary database or a public API contract, and **two-way doors**, easy to reverse, such as an internal library or a cache TTL. Spend analysis and review on one-way doors. Make two-way door decisions quickly and fix them if they turn out wrong.

You can also *make* decisions more reversible: put a vendor behind a narrow interface, run a new data store in shadow mode before switching, or keep a feature behind a flag. Reversibility is a quality you can design for.

## Evolving instead of rewriting

When a large part of a system must change, a full rewrite is tempting and risky: the old system keeps changing while the new one is built, and the switch-over is a single, enormous bet. The usual alternative is incremental replacement. Martin Fowler's **strangler fig** approach routes traffic for one capability at a time to new code, behind a facade, until the old system can be removed. The mechanics of strangler fig, branch by abstraction and expand/contract migrations are taught in [Refactoring and Legacy Code](#/course/refactoring-legacy-code); at the architecture level, your job is to choose the seams, sequence the capabilities and define the fitness functions that tell you each step worked.

## When not to use it

- **Fitness functions for everything.** Each one needs maintenance. Automate the qualities that matter and erode easily, starting from your top quality-attribute scenarios.
- **Endless optionality.** Wrapping every library in an abstraction "in case we switch" costs more than most switches would.

## Common mistakes

- **Checks nobody looks at.** A failing nightly job that is ignored is worse than none.
- **Measuring the easy thing** rather than the quality you care about.`,
          keyTerms: [
            { term: "Fitness function", definition: "An automated check of how well the system meets an architectural goal." },
            { term: "One-way door", definition: "A decision that is hard or impossible to reverse, deserving careful analysis." },
            { term: "Incremental replacement", definition: "Replacing a system one capability at a time instead of in a single rewrite." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A fitness function for allowed calls",
            prompt: `Write \`violations(allowed, calls)\`. \`allowed\` maps each container name to an array of containers it may call. \`calls\` is an array of \`[from, to]\` pairs observed in traces. Return an array of strings \`"from -> to"\` for every call that is not allowed, in the order they appear. A container missing from \`allowed\` may call nothing.`,
            starter: `function violations(allowed, calls) {
  return [];
}`,
            solution: `function violations(allowed, calls) {
  return calls
    .filter(([from, to]) => !(allowed[from] || []).includes(to))
    .map(([from, to]) => from + " -> " + to);
}`,
            tests: [
              { name: "allowed calls pass", check: "violations({ web: ['gateway'] }, [['web', 'gateway']]).length === 0" },
              { name: "reports a forbidden call", check: "violations({ web: ['gateway'] }, [['web', 'search']]).join('|') === 'web -> search'" },
              { name: "unknown callers may call nothing", check: "violations({ web: ['gateway'] }, [['report', 'billing-db']]).join('|') === 'report -> billing-db'" },
              { name: "keeps observed order", check: "violations({ a: ['b'] }, [['a', 'c'], ['a', 'b'], ['b', 'a']]).join('|') === 'a -> c|b -> a'" },
            ],
            hints: [
              "Use allowed[from] || [] so containers without an entry may call nothing.",
              "filter the forbidden pairs, then map each to a string.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A nightly load test fails because checkout p99 rose to 950 ms against an 800 ms budget. What is an acceptable response?",
              options: [
                "Disable the test until the next quarterly architecture review",
                "Quietly raise the threshold until the build is green again",
                "Fix it, or change the goal and record why in an ADR",
                "Run the test monthly instead of nightly",
              ],
              answer: 2,
              feedback: [
                "Disabling the check lets the quality drift unobserved.",
                "Quietly moving the goal is the silent erosion fitness functions exist to stop.",
                "Correct. Either restore the quality or change the goal consciously and on the record.",
                "Running it less often hides the regression rather than addressing it.",
              ],
              explain: "A failing fitness function demands a decision: fix the system, or change the goal deliberately and document it.",
            },
            {
              type: "multi",
              prompt: "Which decisions are usually one-way doors that deserve careful review?",
              options: [
                "The public API contract used by partners' integrations",
                "The primary database holding customer records",
                "The TTL of a cache for product descriptions",
                "The log message wording in one internal function",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. External clients depend on it, so changes need long migrations.",
                "Correct. Moving core data between stores is slow and risky.",
                "A TTL can be changed in minutes and observed immediately.",
                "Log wording is trivially reversible.",
              ],
              explain: "One-way doors affect external contracts or core data. Two-way doors can be changed quickly and safely.",
            },
          ],
          takeaways: [
            "Fitness functions turn architectural goals into automated checks that catch erosion.",
            "Spend review effort on one-way doors and design decisions to be more reversible.",
            "Prefer incremental replacement, such as strangler fig, to big-bang rewrites.",
          ],
        },
        {
          id: "design-walkthrough",
          title: "A full design walkthrough and review",
          objectives: [
            "Take a system from requirements to a reviewed design",
            "Combine estimation, data, reliability and operations decisions",
            "Run a design review that improves the design",
          ],
          body: `## The system: Stagedoor

Stagedoor sells tickets for small and mid-sized venues: comedy clubs, theatres, community halls. Organisers publish events with numbered seats. Buyers pick seats, which are **held** for 10 minutes while they pay. Most events sell slowly, but a popular comedian can sell 800 seats in the first two minutes.

## 1. Requirements and scenarios

Functional: browse events, view a seat map, hold seats, pay, receive tickets by email, scan tickets at the door.

The quality-attribute scenarios that drive the design:

| Quality | Scenario |
|---|---|
| Correctness | Two buyers selecting the same seat at the same moment: exactly one succeeds, always |
| Performance | At on-sale peak, 95% of hold requests complete within 500 ms |
| Availability | Door scanning keeps working for 30 minutes without connectivity |
| Reliability | A retried payment never charges twice |
| Modifiability | A new payment provider can be added in under two weeks |

Correctness of seat ownership is the top priority. Selling one seat twice is the failure that ends up on social media.

## 2. Estimate

Assume 20,000 people arrive in the first minute of a big on-sale, each making about 10 requests (event page, seat map refreshes, holds). That is 200,000 requests in 60 seconds, about 3,300 requests/s at peak, but only for minutes. Seat state is tiny: 800 rows per event. The challenge is a short, sharp burst on a few hot rows, not volume.

## 3. Key decisions

**Seat state in the relational database with conditional updates.** A hold succeeds only if the seat is unsold and is free, has an expired hold or is already held by the same buyer, in one atomic statement:

\`\`\`sql
UPDATE seats
SET held_by = :buyer, hold_expires = now() + interval '10 minutes'
WHERE event_id = :event AND seat = :seat
  AND sold = false
  AND (held_by IS NULL OR held_by = :buyer OR hold_expires < now());
-- 1 row updated: hold granted or renewed.
-- 0 rows: sold, or held by someone else.
\`\`\`

The database's row-level atomicity enforces the correctness scenario, and using the database's clock means all application servers agree on when a hold ends. A cache or eventually consistent store would not. A buyer who repeats a request renews their own hold, so a retry after a lost reply is safe. In production, also cap the total time one buyer can hold a seat, or repeated requests could keep it off sale for ever. Here is the same logic as a small model with an injected clock, the kind of prototype that belongs in a design package:

\`\`\`javascript
function makeSeats(clock, holdMs) {
  const seats = {};
  function hold(seat, buyer) {
    const s = seats[seat];
    if (s && (s.sold || (s.buyer !== buyer && s.expires > clock.now()))) return false;
    seats[seat] = { buyer: buyer, expires: clock.now() + holdMs, sold: false };
    return true;
  }
  function confirm(seat, buyer) {
    const s = seats[seat];
    if (!s || s.sold || s.buyer !== buyer || s.expires <= clock.now()) return false;
    s.sold = true;
    return true;
  }
  return { hold: hold, confirm: confirm };
}
let t = 0;
const seats = makeSeats({ now: () => t }, 600000);
console.log("ana holds B7: " + seats.hold("B7", "ana"));
console.log("ben holds B7: " + seats.hold("B7", "ben"));
t = 601000;
console.log("ben holds B7 after expiry: " + seats.hold("B7", "ben"));
console.log("ana confirms B7: " + seats.confirm("B7", "ana"));
console.log("ben confirms B7: " + seats.confirm("B7", "ben"));
// Output:
// ana holds B7: true
// ben holds B7: false
// ben holds B7 after expiry: true
// ana confirms B7: false
// ben confirms B7: true
\`\`\`

The decision is recorded as a short ADR:

\`\`\`text
ADR-0003: Hold seats with a conditional update in PostgreSQL

Status: Accepted

Context
- Two buyers must never both hold or buy one seat.
- A big on-sale sends about 3,300 requests/s for a few
  minutes, many of them for the same few seats.

Options considered
1. Hold seats in a shared cache with a TTL.
2. Lock the seat row until payment finishes.
3. One conditional UPDATE per hold.

Decision
Option 3. The database decides who owns each seat.

Consequences
+ Exactly one buyer wins, with no extra store to run.
- Popular rows are contended, so we need a waiting room.
- If the database is down, nobody can hold or buy a seat.
Revisit if: hold p95 exceeds 500 ms at on-sale peak.
\`\`\`

**A waiting room for big on-sales.** A token-bucket admission gate lets buyers into the seat map at a rate the database comfortably handles, showing everyone else their place in line. Back-pressure is honest; timeouts are not.

**Cached event pages, uncached seat state.** Event descriptions are cached for minutes. Seat availability is read from the database, or from a cache with a TTL of a second or two, with the conditional update as the final arbiter.

**Idempotent payments and an outbox.** Each checkout carries an idempotency key. Ticket emails are published through a transactional outbox and an idempotent email consumer.

**Offline door scanning.** Scanners download signed ticket lists before doors open and sync scans later.

**Trust boundaries and releases.** Buyers sign in, and the API lets them pay only for their own holds. Each scanner's credentials cover one venue. Only the API holds payment credentials. New versions go out as a 5% canary, never during a big on-sale, and roll back if hold errors rise or a seat is sold twice.

Together, the decisions give this container diagram. Each API instance keeps event pages in its own memory, so that cache is part of the API and not a separate container:

\`\`\`text
  +----------+ asks to enter, HTTPS   +--------------+
  | Web app  |----------------------->| Waiting room |
  | React    |<-----------------------| Node.js      |
  +----------+ admission token        +--------------+
       |
       | browses, holds, pays: HTTPS with token
       v
  +----------+ reads and writes, SQL  +--------------+
  | API      |----------------------->| Stagedoor DB |
  | Node.js  |                        | PostgreSQL   |
  +----------+                        +--------------+
    ^      |                                 ^
    |      | charges, HTTPS                  | polls outbox, SQL
    |      v                                 |
    |  [Payment provider]             +--------------+
    |                                 | Relay        |
    | gets ticket lists,              | Node.js      |
    | syncs scans, HTTPS              +--------------+
    |                                        |
  +-------------+                            | publishes
  | Scanner app |                            | TicketsSold, AMQP
  | Kotlin      |                            v
  +-------------+                     +--------------+
                                      | Events       |
  +--------------+ delivers           | RabbitMQ     |
  | Email worker |<-------------------|              |
  | Node.js      | TicketsSold, AMQP  +--------------+
  +--------------+
         | sends tickets, HTTPS
         v
  [Email provider]
\`\`\`

## 4. SLO and failure modes

The performance scenario becomes an SLO: over 30 days, 95% of valid hold requests made during on-sales complete within 500 ms. A quick "seat taken" answer counts as good. With 400,000 such requests, the error budget is 5%, or 20,000 slow or failed requests.

| Failure | Impact | Detection | Mitigation |
|---|---|---|---|
| Payment provider slow | Buyers wait and may lose their hold | Payment span p99, breaker state | Circuit breaker; extend holds while payment is pending |
| On-sale overload | Holds are slow or fail for everyone | Admission queue length, hold p95 | Waiting room rate; shed seat-map refreshes |
| Relay stops | Ticket emails arrive late | Outbox backlog age | Alert on age; emails resend idempotently |
| Venue Wi-Fi fails | Scans cannot reach the API | Scanner sync lag | Offline signed lists |

## 5. The design review

A design review exists to find problems while they are cheap. Run it deliberately:

1. **Invite people who will disagree**: someone from operations, someone from security, someone who knows payments.
2. **Send them the document two days ahead**, with the scenarios, estimate, diagrams and ADRs. State the specific questions you want answered.
3. **Lead with the riskiest decisions**, not a tour of every box.
4. **Reviewers ask about assumptions and failure**, not style: "What happens if the hold expires during payment?" "Where does the 20,000 figure come from?"
5. **Record outcomes**: changes agreed, open questions with owners, and dissent. Record significant changes as new ADRs, or revise an ADR that is still Proposed.

In Stagedoor's review, an operations engineer asked what happens when a hold expires while the payment provider is still processing. The answer was that the buyer could be charged after the seat had gone to someone else. The team added a "payment pending" state that extends the hold and recorded it as a new ADR. That one question justified the meeting.

## Common mistakes

- **Reviews as presentations.** If nobody has read the document, the meeting cannot find real problems.
- **Defending instead of listening.** The author's job is to gather risks, not win arguments.
- **No written outcome.** Decisions made only in conversation are forgotten by the next sprint.`,
          keyTerms: [
            { term: "Seat hold", definition: "A temporary, expiring reservation that gives one buyer exclusive right to complete a purchase." },
            { term: "Conditional update", definition: "An atomic write that succeeds only if the current row state matches a condition." },
            { term: "Design review", definition: "A structured discussion of a written design to find risks and improve it before building." },
          ],
          exercise: {
            type: "reflect",
            title: "Review the Stagedoor design",
            prompt: "Act as a reviewer of the Stagedoor design. Write at least five questions you would raise, covering at least three different concerns (for example correctness, capacity, security, operations and cost). For the two questions you consider most important, propose a change to the design and say which ADR it would create or supersede. Then choose two trust boundaries in the container diagram and state, for each, how callers are authenticated and authorised, which data is sensitive and which credentials are used.",
            guidance: `A strong review:

- asks about assumptions and failure rather than naming or style, such as "How was the 20,000-arrivals figure derived?" or "What happens if the outbox relay is down during an on-sale?";
- covers several concerns: correctness of seat ownership, capacity at peak, security of the offline ticket lists, operations and cost;
- prioritises: the most important questions threaten the top scenario (never selling a seat twice) or the business;
- proposes concrete changes, such as a "payment pending" state or per-event admission rates, and names the decision record that would capture them;
- names two real boundaries, such as buyer to API and scanner to API, and gives the authentication, authorisation, sensitive data and credentials for each;
- is written in a constructive tone that the author could act on.`,
          },
          check: [
            {
              type: "single",
              prompt: "Why does Stagedoor keep seat state in a relational database with conditional updates rather than in a cache?",
              options: [
                "Caches cannot store more than a few hundred keys per event",
                "Conditional updates make each hold atomic",
                "Relational databases are faster than caches for every read",
                "The C4 model requires seat data to live in a database container",
              ],
              answer: 1,
              feedback: [
                "Caches store millions of keys; capacity is not the issue.",
                "Correct. The top scenario, never selling one seat twice, needs an atomic arbiter.",
                "Caches are usually faster for reads; speed is not why the database was chosen.",
                "C4 describes diagrams; it does not dictate where data lives.",
              ],
              explain: "The correctness scenario drives the choice: a conditional update is an atomic, consistent arbiter for each seat.",
            },
            {
              type: "scenario",
              scenario: "You are preparing a design review for a new notifications service. You have a draft document, two ADRs and a container diagram.",
              prompt: "What should you do before the meeting?",
              options: [
                "Prepare a 40-minute slide presentation of every component",
                "Circulate the document early with the specific questions you want answered",
                "Invite only engineers who already agree with the design",
                "Wait to write the ADRs until after the review has approved the whole design",
              ],
              answer: 1,
              feedback: [
                "A long presentation leaves no time to discuss risks, and nobody arrives prepared.",
                "Correct. Prepared reviewers and focused questions make the review useful.",
                "Reviewers who will disagree are the ones most likely to find real problems.",
                "Draft ADRs give reviewers the reasoning to challenge; revise them afterwards.",
              ],
              explain: "Reviews work when reviewers have read the design and know which decisions most need their scrutiny.",
            },
          ],
          takeaways: [
            "Let the top quality scenario drive the hardest decision; for ticketing, that is never selling a seat twice.",
            "A design package combines scenarios, estimates, diagrams, ADRs, SLOs, trust boundaries, failure modes and a tested prototype.",
            "Design reviews find problems while they are cheap, if the document is read early and outcomes are recorded.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which part of an ADR is usually most valuable to a future reader deciding whether to change the decision?",
            options: [
              "The date it was written",
              "The negative consequences that were knowingly accepted",
              "The names of everyone who attended the decision meeting",
              "The diagramming tool that was used to draw the related views",
            ],
            answer: 1,
            feedback: [
              "The date helps place it in time but says nothing about trade-offs.",
              "Correct. Accepted downsides show what was traded away and when to revisit.",
              "Attendees do not explain the reasoning.",
              "Tooling is irrelevant to the decision.",
            ],
            explain: "Consequences, especially the negative ones, tell future readers what was traded and under which conditions to revisit.",
          },
          {
            type: "scenario",
            scenario: "An architecture diagram shows a box for the web app, a box for the orders database, a box for an internal PDF helper class and a box for the card processor, all joined by unlabelled lines.",
            prompt: "What is the main problem from a C4 point of view?",
            options: [
              "It uses boxes instead of circles for external systems",
              "It mixes zoom levels and leaves relationships unlabelled",
              "It shows a database; C4 diagrams exclude databases",
              "It includes an external system, which belongs only in code diagrams",
            ],
            answer: 1,
            feedback: [
              "C4 does not mandate shapes; a legend explains whatever notation is used.",
              "Correct. A class sits beside containers and external systems, and arrows lack meaning.",
              "Databases are containers and belong on container diagrams.",
              "External systems belong on context and container diagrams.",
            ],
            explain: "C4 diagrams stay at one level of zoom and label every relationship with what flows and how.",
          },
          {
            type: "multi",
            prompt: "Which of these are architectural fitness functions?",
            options: [
              "A build step that fails if the web app calls a service other than the gateway",
              "A nightly load test that fails if checkout p99 exceeds its budget",
              "A wiki page describing the intended architecture in detail for new joiners",
              "A quarterly meeting to discuss architecture",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. It automatically checks a structural rule.",
              "Correct. It automatically checks a performance goal.",
              "Documentation is valuable but does not measure anything.",
              "Meetings are not automated checks.",
            ],
            explain: "Fitness functions are automated, repeatable measurements of architectural goals.",
          },
          {
            type: "code",
            prompt: "Complete the condition so a seat can be held only if it is unsold and either unheld or its hold has expired.",
            language: "javascript",
            code: "let now = 1000;\nconst seat = { sold: false, heldBy: \"ana\", expires: 900 };\nconst canHold = !seat.sold && (seat.heldBy === null || seat.expires ____ now);\nconsole.log(canHold);",
            accept: ["<", "<="],
            explain: "An existing hold blocks others only while it has not expired, so a seat is available when its expiry is before (or at) the current time.",
          },
          {
            type: "order",
            prompt: "Order the steps of a well-run design review.",
            items: [
              "Invite reviewers from operations, security and the affected domain",
              "Circulate the design with specific questions two days ahead",
              "Discuss the riskiest decisions first",
              "Record agreed changes, open questions with owners and dissent",
              "Add or supersede ADRs to reflect the outcome",
            ],
            explain: "The right reviewers and early preparation come first; the meeting focuses on risk; outcomes are recorded and turned into decision records.",
          },
          {
            type: "fill",
            prompt: "When a newer ADR replaces an older one, the older ADR's status is changed to ____.",
            accept: ["superseded", "superseded by a newer ADR"],
            explain: "ADRs are not edited to reflect new decisions; they are marked superseded, and the new ADR links back.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Architecture design package for a system of your choice",
    brief: `Design a system end to end and produce the package an architecture review board would expect. Choose one of these original systems, or propose your own of similar scope:

- **Shared-bike dock network** for a mid-sized city: riders unlock bikes at docks, trips are billed per minute, and docks report status every 30 seconds.
- **Makerspace equipment booking** for a network of 12 community workshops: members book laser cutters and 3D printers in 30-minute slots and pay a refundable deposit, machines report their status, and next week's slots open every Monday at 08:00 and are mostly gone within minutes.
- **Clinic appointment booking** for a group of 40 clinics: patients book, reschedule and cancel; clinicians manage availability; reminders go out by SMS and email.

Your package is a repository containing a design document, diagrams in text, decision records and a small runnable prototype. It should let a reviewer who has never seen the system understand what you built, why, and how it fails.

Work through the course modules in order: the milestones line up with them. Keep every assumption visible, state when *not* to use each mechanism you choose, and expect to change your design after the review.`,
    requirements: [
      "At least five quality-attribute scenarios, each with stimulus, environment and a measurable response, covering at least three different qualities",
      "A capacity estimate with every assumption stated, giving average and peak request rates, yearly storage growth and peak bandwidth",
      "A C4 system context diagram and a container diagram in text, consistent with each other and with the estimate",
      "At least four ADRs using a status/context/decision/consequences format, each naming the options rejected",
      "A failure-mode analysis listing at least six failure modes with detection, impact and mitigation for each",
      "A runnable prototype of one reliability mechanism (for example an idempotent payment handler whose keys expire after 24 hours, a token-bucket rate limiter or a circuit breaker) with an injected clock and at least five passing automated tests",
      "SLIs and SLOs for the two most important user journeys, with the error budget computed for a 30-day window",
      "Notes from a design review with at least one peer, listing the questions raised and the changes you made in response. If you have no peer, leave the package for two days, then review it yourself as an operations engineer and again as a security engineer, and record the questions from each",
      "A trust-boundary view of the container diagram that states, for each boundary, how callers are authenticated and authorised, which data is sensitive and which credentials each service holds, plus the release and rollback strategy",
    ],
    milestones: [
      {
        id: "goals-and-estimates",
        title: "Goals and estimates",
        description: "Write the quality-attribute scenarios and the capacity estimate.",
        checks: [
          "Each scenario names a load or environment and a measurable response",
          "The estimate script runs and prints average and peak rates, storage and bandwidth",
          "The design document names the one part of the system that is out of scale with the rest",
        ],
      },
      {
        id: "structure-and-decisions",
        title: "Structure and decisions",
        description: "Draw the C4 context and container diagrams and write the first ADRs on style and data.",
        checks: [
          "Every container in the diagram has a technology and a responsibility",
          "At least two ADRs exist, each listing rejected options and negative consequences",
          "The data design states the consistency each operation needs",
        ],
      },
      {
        id: "reliability-prototype",
        title: "Reliability prototype",
        description: "Build and test one reliability mechanism with an injected clock.",
        checks: [
          "The test suite runs with one command and passes",
          "At least one test proves duplicate or excess requests are handled correctly",
          "No test uses real timers or sleeps",
        ],
      },
      {
        id: "operations-and-failure",
        title: "Operations and failure modes",
        description: "Define SLIs, SLOs, the failure-mode analysis, the trust boundaries and the release strategy.",
        checks: [
          "Each SLO has a window and an error budget expressed in minutes or failed requests",
          "Every failure mode has a detection signal that maps to an SLI, metric or log",
          "At least one failure mode is a correlated failure, such as a shared dependency or bad deploy",
          "Every trust boundary states how callers are authenticated and authorised, and the release strategy names the signal that triggers a rollback",
        ],
      },
      {
        id: "review-and-revise",
        title: "Design review and revision",
        description: "Run a design review with a peer, or the two-role self-review from the requirements, and update the package.",
        checks: [
          "Review notes list at least five questions or concerns raised",
          "At least one ADR was added, superseded, or revised while still Proposed, as a result of the review",
          "The README links every artefact and explains how to run the prototype",
        ],
      },
    ],
    testCases: [
      {
        name: "Reliability mechanism handles its edge case",
        steps: "Call the prototype twice with the same idempotency key, or exhaust then refill the limiter, using the injected clock.",
        expected: "The second identical request returns the stored result and changes no state; the limiter rejects then admits as the clock advances.",
      },
      {
        name: "Estimate reproduces from assumptions",
        steps: "Change one assumption, such as daily active users, and rerun the estimate script.",
        expected: "All derived numbers update consistently, and the document's conclusions still match the new output or are flagged.",
      },
      {
        name: "Error budget arithmetic is correct",
        steps: "Recompute each SLO's error budget for a 30-day window by hand.",
        expected: "The figures in the document match, for example 99.9% over 30 days allowing 43.2 minutes or 0.1% of requests.",
      },
      {
        name: "Diagrams agree with the decisions",
        steps: "For each ADR, find the containers it affects in the C4 container diagram.",
        expected: "Every decision is visible in the diagram and no container exists without a responsibility or an owning decision.",
      },
      {
        name: "Failure mode walkthrough",
        steps: "Pick two failure modes and trace what the user sees, which signal fires and what the mitigation does.",
        expected: "Each trace is consistent with the SLOs, the reliability mechanism and the container diagram.",
      },
    ],
    rubric: [
      {
        criterion: "Quality goals and estimation",
        levels: {
          excellent: "Scenarios are measurable, prioritised and tied to the business; the estimate is reproducible and identifies the dominant scaling concern.",
          proficient: "Scenarios are measurable and the estimate is reasonable, but priorities or the dominant concern are only implied.",
          developing: "Goals are vague, or the estimate hides assumptions or omits the peak.",
        },
      },
      {
        criterion: "Structure and trade-offs",
        levels: {
          excellent: "Style and data choices fit the team and load; every ADR names rejected options and real negative consequences.",
          proficient: "Choices are sensible and recorded, though some consequences are one-sided.",
          developing: "Choices are asserted without alternatives, or copy a large-scale design without justification.",
        },
      },
      {
        criterion: "Reliability prototype",
        levels: {
          excellent: "The mechanism is correct under duplicates, bursts and time edges; tests use an injected clock and cover failure paths.",
          proficient: "The mechanism works and is tested on the main paths, with gaps at edges.",
          developing: "The prototype has no tests, uses real timers, or mishandles duplicates.",
        },
      },
      {
        criterion: "Operability and security",
        levels: {
          excellent: "SLOs, budgets and the failure-mode analysis are consistent and actionable, including correlated failures; every trust boundary has authentication, authorisation and least-privilege credentials, and releases have a clear rollback signal.",
          proficient: "SLOs, failure modes, trust boundaries and a release strategy exist, but some mitigations, detections or access rules are generic.",
          developing: "No error budget, failure modes lack detection and mitigation, or trust boundaries or the release strategy are missing.",
        },
      },
      {
        criterion: "Communication and review",
        levels: {
          excellent: "Diagrams follow C4 levels, the package reads well to an outsider, and review feedback visibly changed the design.",
          proficient: "Diagrams and documents are clear; review notes exist with limited changes.",
          developing: "Diagrams mix levels or are missing, or there are no notes from a peer review or self-review.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Add a second reliability mechanism and show how the two interact, for example retries behind a circuit breaker",
      "Write a fitness function that fails the build when a container calls another container not shown in the diagram",
      "Run a tabletop incident exercise with a peer using one of your failure modes and write a blameless postmortem",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A checkout must meet a 99.95% monthly availability SLO. It calls a payment provider synchronously, and the provider's own history shows about 99.5%.",
        prompt: "What is the most realistic way forward?",
        options: [
          "Keep the design; retries will lift the provider to 99.95%",
          "Take the provider off the request path, or lower the SLO",
          "Add a second database replica to raise checkout availability",
          "Measure availability only during business hours",
        ],
        answer: 1,
        feedback: [
          "Retries help with brief blips, but cannot hide hours of provider outage per month.",
          "Correct. A serial dependency caps availability, so either take it off the request path, for example by accepting orders and charging later, or change the target.",
          "The database is not the limiting dependency here; the provider is.",
          "Changing the measurement window hides the problem without helping users.",
        ],
        explain: "Serial dependencies multiply availability down. A checkout cannot beat a synchronous dependency's availability unless the design removes that dependency from the request path.",
      },
      {
        type: "fill",
        prompt: "200,000 daily active users each make 43.2 requests a day. Using 86,400 seconds per day, the average load is ____ requests per second.",
        accept: ["100", "100 requests per second"],
        explain: "200,000 × 43.2 = 8,640,000 requests a day; divided by 86,400 seconds gives 100 requests per second on average.",
      },
      {
        type: "single",
        prompt: "Which is the clearest reason to extract a module from a modular monolith into its own service?",
        options: [
          "Its code has grown past ten thousand lines",
          "It must scale and release on a very different schedule",
          "A new framework has become popular for this kind of code",
          "The team wants experience running microservices",
        ],
        answer: 1,
        feedback: [
          "Size alone does not justify distribution; a large module can stay a module.",
          "Correct. Different runtime or release needs are a concrete benefit that can outweigh distribution costs.",
          "Technology fashion is not a quality-attribute need.",
          "Learning goals do not justify adding network failures and operations work for users.",
        ],
        explain: "Extract services for concrete needs, such as different scaling or release cadence, that outweigh the costs of distribution.",
      },
      {
        type: "multi",
        prompt: "Which consumer designs are safe under at-least-once delivery?",
        options: [
          "Store processed message IDs in the same transaction as the effect",
          "Write results with an upsert keyed by the event ID",
          "Set values with a version check that ignores older events",
          "Acknowledge each message before starting to process it",
          "Trust the broker's delivery setting to prevent all duplicates",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct. An atomic record of processed IDs makes redelivery harmless.",
          "Correct. Writing again with the same key leaves the same final state.",
          "Correct. Setting a value is idempotent, and the version check stops a late duplicate from overwriting newer data.",
          "Acknowledging early turns a crash into a lost message rather than a duplicate.",
          "Duplicates can still reach the consumer, for example after a missed acknowledgement.",
        ],
        explain: "Idempotent processing, through atomic dedupe records, keyed upserts or versioned writes that ignore older events, is what makes at-least-once delivery safe.",
      },
      {
        type: "scenario",
        scenario: "A concert app has three operations: buying a numbered seat, showing how many people \"liked\" an artist, and showing a user's own just-edited profile.",
        prompt: "Which pairing of operation and consistency need is right?",
        options: [
          "Likes need strong consistency; seat purchases can be eventual",
          "Seats: strong; likes: eventual; profiles: read-your-writes",
          "All three need strong consistency for correctness",
          "None needs more than eventual consistency",
        ],
        answer: 1,
        feedback: [
          "This is reversed: a stale like count is harmless, a double-sold seat is not.",
          "Correct. Each operation gets the weakest consistency that still satisfies users.",
          "Strong consistency everywhere costs latency and availability with no benefit for likes.",
          "Eventual consistency for seats would allow selling one seat twice.",
        ],
        explain: "Choose consistency per operation: strong for exclusive ownership, read-your-writes for a user's own edits, eventual for counters.",
      },
      {
        type: "single",
        prompt: "A team caches account balances for 5 minutes and uses the cached value to approve withdrawals. What is the main risk?",
        options: [
          "Approving a withdrawal against a stale balance",
          "The cache will run out of memory within a day",
          "Cached balances cannot be invalidated by writes",
          "Reads from the cache are slower than the database",
        ],
        answer: 0,
        feedback: [
          "Correct. Decisions that must be exact need the source of truth, not a copy that may be minutes old.",
          "Balances are small; memory is not the main concern.",
          "Caches can be invalidated, but even then a race can serve a stale value to a decision.",
          "Caches are normally faster; speed is not the risk here.",
        ],
        explain: "Do not cache values that must be exact at the moment of a decision. Read the source of truth for approvals.",
      },
      {
        type: "debug",
        prompt: "This token bucket should never hold more than its capacity. Click the line with the bug.",
        language: "javascript",
        code: "const capacity = 5;\nconst rate = 1;\nlet tokens = capacity;\nlet last = 0;\nfunction tryTake(now) {\n  tokens = tokens + ((now - last) / 1000) * rate;\n  last = now;\n  if (tokens < 1) return false;\n  tokens -= 1;\n  return true;\n}\ntryTake(60000);",
        answerLine: 6,
        fix: "tokens = Math.min(capacity, tokens + ((now - last) / 1000) * rate);",
        explain: "Without Math.min, a long idle period lets tokens grow without limit, so the client could burst far beyond the capacity.",
      },
      {
        type: "single",
        prompt: "Where should an idempotency key for \"place order\" be generated?",
        options: [
          "On the server, once for each HTTP request it receives",
          "On the client, once per user action, and reused on every retry",
          "On the client, freshly for each retry attempt",
          "By the database, using the order's auto-increment ID",
        ],
        answer: 1,
        feedback: [
          "Each retry is a new HTTP request, so the server would see a new key every time.",
          "Correct. The key identifies the operation, so it must survive retries.",
          "A new key per attempt makes every retry look like a new order.",
          "The database ID is created only after the insert, too late to deduplicate the retry.",
        ],
        explain: "The client creates the key once per logical operation and sends it with every attempt.",
      },
      {
        type: "code",
        prompt: "Complete the saga so compensations run in reverse order of the completed steps.",
        language: "javascript",
        code: "const log = [];\nconst done = [\n  { name: \"reserve\", compensate: () => log.push(\"release\") },\n  { name: \"charge\", compensate: () => log.push(\"refund\") },\n];\nfor (const step of done.____()) step.compensate();\nconsole.log(log.join(\", \"));",
        accept: ["reverse", "slice().reverse", "toReversed"],
        explain: "Undo the most recent step first: refund the charge, then release the reservation.",
      },
      {
        type: "scenario",
        scenario: "An on-call engineer is paged at 03:00 several times a week for \"CPU above 85%\" on search servers. Search users report no problems on those nights.",
        prompt: "What change would improve the alerting most?",
        options: [
          "Raise the CPU alert threshold on search servers from 85% to 95%",
          "Page on SLO burn rate for search, and ticket on resource trends",
          "Add more CPU until the alert stops firing",
          "Silence alerts between midnight and 06:00",
        ],
        answer: 1,
        feedback: [
          "A higher threshold still pages on a cause users may not feel.",
          "Correct. Paging on user-facing symptoms keeps pages meaningful.",
          "More hardware may be wasteful and leaves the alert design unchanged.",
          "Silencing hides real outages that happen at night.",
        ],
        explain: "Alert on symptoms users feel, such as fast error-budget burn, and route cause-side signals to tickets or dashboards.",
      },
      {
        type: "single",
        prompt: "A bad release starts failing 20% of checkouts. What should the incident team do first?",
        options: [
          "Find the root cause in the code before changing anything",
          "Roll back the release",
          "Write the postmortem while the details are fresh",
          "Identify who approved the release",
        ],
        answer: 1,
        feedback: [
          "Understanding can wait until users are no longer affected.",
          "Correct. Mitigate first: a rollback restores service quickly.",
          "The postmortem comes after the incident is resolved.",
          "Blame does not restore service, and blameless reviews avoid it anyway.",
        ],
        explain: "Mitigate first, then investigate. A rollback is usually the fastest mitigation for a bad release.",
      },
      {
        type: "scenario",
        scenario: "Your team must choose an ID format for orders that partners will store in their own systems, and separately the TTL for a product-page cache.",
        prompt: "How should effort be split between the two decisions?",
        options: [
          "Spend equal effort; every decision deserves the same rigour",
          "Treat the ID format as a one-way door with an ADR; set the TTL quickly",
          "Write an ADR for the TTL and leave the ID format to whoever codes it",
          "Defer both until the system is in production",
        ],
        answer: 1,
        feedback: [
          "Equal effort wastes time on easily reversed choices.",
          "Correct. Partners will depend on the ID format; the TTL can be changed in minutes.",
          "This inverts the risk: the ID format is the hard one to change.",
          "Deferring the ID format means it gets decided by accident in code.",
        ],
        explain: "Match effort to reversibility: external contracts and core data are one-way doors; configuration such as a TTL is a two-way door.",
      },
      {
        type: "short",
        prompt: "Explain why a ticketing system might hold seats with a conditional update in a relational database instead of in an in-memory cache, and name one cost of that choice and how you would manage it.",
        modelAnswer: "Seat ownership must be exclusive: two buyers must never both hold or buy one seat. A conditional update that succeeds only if the seat is unsold and unheld, or its hold has expired, is atomic, so the database acts as a single consistent arbiter. A cache may lose data, lag replicas or lack atomic conditional writes. The cost is load on a few hot rows during big on-sales and higher latency than a cache. Manage it with an admission queue or token-bucket waiting room, by caching event pages but not seat ownership, and by keeping the seat transaction small.",
        keyPoints: [
          "Seat ownership needs strong consistency: never sell one seat twice",
          "A conditional update is an atomic arbiter in one statement",
          "Caches can evict, lag or lack atomic compare-and-set semantics",
          "Cost: contention and load on hot rows during on-sales",
          "Mitigation: waiting room or rate limiting, and caching only non-critical data",
        ],
      },
    ],
  },
};
