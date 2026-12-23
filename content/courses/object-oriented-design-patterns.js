export default {
  id: "object-oriented-design-patterns",
  version: 1,
  status: "published",
  title: "Object-Oriented Design Patterns",
  subtitle: "SOLID, composition and the classic patterns, with honest trade-offs",
  summary:
    "Learn the principles behind good object design and the patterns that grow from them: when each one earns its place, when it is over-engineering, and how to explain a design to your team.",
  description: `Design patterns are named, reusable answers to problems that keep coming back: "I need several interchangeable ways to price a booking", "I need to undo the last five edits", "I need this third-party API to look like our own interface". Knowing the names lets you recognise those problems sooner and talk about solutions in a sentence instead of a whiteboard session.

This course starts with the principles that patterns are built on: responsibilities and encapsulation, composition over inheritance, and the five SOLID principles, each shown with a before and after and the honest cost of applying it. It then works through the creational, structural and behavioural patterns that working JavaScript developers actually meet, always starting with a realistic problem and ending with when *not* to use the pattern. JavaScript has first-class functions, so you will also see where a plain function or object replaces a whole class hierarchy.

Every code sample runs. You practise with runnable exercises, "predict the output" challenges and design-judgement questions. The capstone is an extensible editor core with a test suite and a short design document, the kind of portfolio piece you can walk an interviewer or a reviewer through.`,
  school: "programming",
  track: "Software Engineering",
  level: "intermediate",
  audience: "Developers who can write JavaScript classes and functions and want to design code that stays easy to change.",
  updated: "2026-12",
  tags: ["design patterns", "solid", "object-oriented design", "composition", "strategy", "observer", "command", "decorator", "dependency injection", "uml", "javascript"],
  skills: [
    "Apply SOLID principles and composition over inheritance to JavaScript classes",
    "Choose and implement creational, structural and behavioural patterns",
    "Recognise over-engineering and anti-patterns such as the God object",
    "Replace class-heavy patterns with functions where JavaScript allows it",
    "Communicate a design with text class and sequence diagrams",
    "Build an extensible, tested core that uses several patterns together",
  ],
  objectives: [
    "Assign responsibilities to objects so that each protects its own invariants",
    "Explain each SOLID principle with an example and state what it costs",
    "Prefer composition to inheritance and explain the fragile base class problem",
    "Implement Factory, Adapter, Decorator, Composite, Observer, Command, State and Chain of Responsibility in JavaScript",
    "Explain how Builder, Facade, Proxy, Strategy, Template Method and Iterator work, and read them in JavaScript code",
    "Decide when a pattern is justified and when a simpler design is better",
    "Refactor toward or away from a pattern in small steps protected by tests",
    "Document a design and a rejected alternative with text UML and a short decision record",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Comfortable writing JavaScript classes, functions and closures",
      "Comfortable with arrays, objects and array methods such as map and filter",
      "Able to read a simple test assertion",
    ],
  },
  resources: [
    { title: "Classes (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes", note: "Reference for class syntax, private fields and inheritance in JavaScript" },
    { title: "Iterators and generators (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators", note: "The iteration protocols used in the Iterator lesson" },
    { title: "Design Patterns (Wikipedia)", url: "https://en.wikipedia.org/wiki/Design_Patterns", note: "Overview of the 1994 book by Gamma, Helm, Johnson and Vlissides and its catalogue" },
    { title: "SOLID (Wikipedia)", url: "https://en.wikipedia.org/wiki/SOLID", note: "Summary of the five principles and their origins" },
    { title: "Inversion of Control Containers and the Dependency Injection pattern", url: "https://martinfowler.com/articles/injection.html", note: "Martin Fowler's article that named and compared dependency injection styles" },
    { title: "Refactoring catalog", url: "https://refactoring.com/catalog/", note: "Named refactorings, including those that move code toward or away from patterns" },
  ],
  glossary: [
    { term: "Design pattern", definition: "A named, reusable solution to a recurring design problem, described together with its trade-offs." },
    { term: "Responsibility", definition: "Something an object knows or does on behalf of the rest of the program." },
    { term: "Invariant", definition: "A rule about an object's state that must hold before and after every public method call." },
    { term: "Encapsulation", definition: "Hiding an object's internal state so that only its own methods can change it." },
    { term: "Composition", definition: "Building behaviour by giving an object other objects to delegate to, instead of inheriting from a base class." },
    { term: "Fragile base class", definition: "A base class whose internal changes break subclasses that depended on its implementation details." },
    { term: "SOLID", definition: "Five object design principles: single responsibility, open–closed, Liskov substitution, interface segregation and dependency inversion." },
    { term: "Dependency injection", definition: "Passing an object the collaborators it needs instead of letting it create or look them up itself." },
    { term: "Value object", definition: "A small immutable object compared by its contents rather than its identity, such as an amount of money." },
    { term: "Interface", definition: "The set of methods and their contracts that callers rely on; in JavaScript it is implicit (duck typing)." },
    { term: "Polymorphism", definition: "Calling the same method on different kinds of objects and getting behaviour suited to each one." },
    { term: "Delegation", definition: "An object handing a request to another object that does the actual work." },
    { term: "Anti-pattern", definition: "A common response to a problem that looks reasonable but usually causes more trouble than it solves." },
    { term: "Speculative generality", definition: "Abstractions added for future needs that have not arrived and may never arrive." },
    { term: "Class diagram", definition: "A diagram of types, their members and the relationships between them." },
    { term: "Sequence diagram", definition: "A diagram that shows the messages objects send to each other over time for one scenario." },
  ],
  modules: [
{
      id: "principles-behind-patterns",
      title: "Principles behind the patterns",
      summary: "Responsibilities, encapsulation, composition over inheritance and the SOLID principles that every later pattern builds on.",
      lessons: [
        {
          id: "objects-and-responsibilities",
          title: "Objects, responsibilities and encapsulation",
          objectives: [
            "Explain what an invariant is and why the object that owns the data should enforce it",
            "Apply tell-don't-ask to move a rule next to the data it protects",
            "Use private class fields to stop outside code from breaking an object's state",
          ],
          body: `## The problem: a rule that lives everywhere

Imagine a small booking site for evening workshops. Each workshop has a capacity, and the first version stores workshops as plain objects:

\`\`\`javascript
const pottery = { title: "Pottery basics", capacity: 2, attendees: [] };

function bookFromWebsite(workshop, name) {
  if (workshop.attendees.length < workshop.capacity) workshop.attendees.push(name);
}
function bookFromAdminPanel(workshop, name) {
  workshop.attendees.push(name); // the admin screen forgot the check
}

bookFromWebsite(pottery, "Aiko");
bookFromWebsite(pottery, "Ben");
bookFromAdminPanel(pottery, "Chloe");
console.log(pottery.attendees.length + " of " + pottery.capacity);
// Output:
// 3 of 2
\`\`\`

Nothing here is a typo. The bug is structural: the rule "never book more people than the capacity" is copied into every function that touches the data, and one copy was missed. As the code base grows, the number of copies grows with it, and so does the chance that one of them is wrong.

## The idea: give the rule a home

Object-oriented design starts by asking **who is responsible** for each piece of knowledge and each decision. A responsibility is something an object knows or does for the rest of the program. The workshop knows its capacity, so the workshop should decide whether a booking is allowed.

A rule that must always hold about an object's state is called an **invariant**. "Attendees never exceed capacity" is an invariant. Encapsulation is what makes an invariant trustworthy: if only the object's own methods can change its state, you only have to check those methods to know the rule holds everywhere.

The guideline **tell, don't ask** captures the same idea from the caller's side. Instead of *asking* an object for its data and making the decision yourself, *tell* the object what you want and let it decide.

## Worked example

JavaScript class fields that start with \`#\` are private: code outside the class cannot read or write them. That turns "please don't touch this array" into a rule the language enforces.

\`\`\`javascript
class Workshop {
  #attendees = [];
  #capacity;
  constructor(title, capacity) {
    if (!(capacity > 0)) throw new RangeError("capacity must be positive");
    this.title = title;
    this.#capacity = capacity;
  }
  book(name) {
    if (this.#attendees.includes(name)) return false;
    if (this.#attendees.length >= this.#capacity) throw new Error(this.title + " is full");
    this.#attendees.push(name);
    return true;
  }
  get capacity() {
    return this.#capacity; // readable from outside, but not writable
  }
  get seatsLeft() {
    return this.#capacity - this.#attendees.length;
  }
  get attendees() {
    return [...this.#attendees]; // a copy, so callers cannot push into ours
  }
}

const pottery = new Workshop("Pottery basics", 2);
pottery.book("Aiko");
pottery.book("Ben");
try {
  pottery.book("Chloe");
} catch (e) {
  console.log(e.message);
}
pottery.attendees.push("Dan"); // changes the copy only
console.log(pottery.seatsLeft, pottery.attendees.length);
// Output:
// Pottery basics is full
// 0 2
\`\`\`

Walk through what changed:

1. The constructor rejects an impossible capacity, so a \`Workshop\` is valid from the moment it exists.
2. \`book\` is the only way in, and it checks the invariant every time. The website and the admin panel now both call \`pottery.book(name)\` and cannot disagree. The capacity is private too, because changing it from outside would break the same rule.
3. The \`attendees\` getter returns a copy. Returning the private array itself would leak a reference, and any caller could push into it, bypassing \`book\` entirely. This is the most common way encapsulation quietly fails.
4. \`seatsLeft\` is derived from the state rather than stored, so it can never drift out of date.

## Trade-offs and when not to use it

Encapsulation has a cost. Every rule now needs a method, and you write more code than with a plain object. That cost pays off when the data has rules. It does not pay off for data that simply travels: a JSON payload from an API, a row of query results or a configuration object is often best left as a plain object, validated once at the boundary.

Tell-don't-ask is a guideline, not a ban on getters. Code that *displays* state, such as a page listing seats left, legitimately needs to ask. The warning sign is a caller that asks for data and then makes a decision the object should own, such as checking \`seatsLeft > 0\` before pushing into an array.

## Common mistakes

- **Returning internal arrays or objects** from getters, which gives every caller a back door into the state.
- **Setters for every field.** A \`setAttendees\` method makes the private field public again in all but name.
- **Validating only in the user interface.** Rules enforced only by a form are bypassed by every other entry point: imports, admin tools and tests.
- **Anaemic objects:** classes that only hold data while all the rules live in separate "manager" functions. That is the plain-object design with extra ceremony.`,
          keyTerms: [
            { term: "Invariant", definition: "A rule about an object's state that holds before and after every public method call." },
            { term: "Tell, don't ask", definition: "Ask an object to do something rather than pulling out its data and deciding for it." },
            { term: "Private field", definition: "A class field whose name starts with #; only code inside the class body can access it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Protect a stock level",
            prompt: `A small bakery tracks flour in a \`Pantry\`. Finish the class so that stock can **never go negative**:

- \`add(item, kg)\` increases stock and throws a \`RangeError\` if \`kg\` is not greater than 0.
- \`take(item, kg)\` decreases stock. It throws a \`RangeError\` if \`kg\` is not greater than 0, and an \`Error\` if there is not enough of that item. The stock must be unchanged after a failed call.
- \`stockOf(item)\` returns the current amount (0 for an unknown item).
- Keep the stock in a private field so outside code cannot edit it.`,
            starter: `class Pantry {
  constructor() {
    this.stock = {};
  }
  add(item, kg) {
    this.stock[item] = (this.stock[item] || 0) + kg;
  }
  take(item, kg) {
    this.stock[item] = (this.stock[item] || 0) - kg;
  }
  stockOf(item) {
    return this.stock[item] || 0;
  }
}`,
            solution: `class Pantry {
  #stock = new Map();
  add(item, kg) {
    if (!(kg > 0)) throw new RangeError("amount must be positive");
    this.#stock.set(item, this.stockOf(item) + kg);
  }
  take(item, kg) {
    if (!(kg > 0)) throw new RangeError("amount must be positive");
    const current = this.stockOf(item);
    if (kg > current) throw new Error("not enough " + item);
    this.#stock.set(item, current - kg);
  }
  stockOf(item) {
    return this.#stock.get(item) || 0;
  }
}`,
            tests: [
              { name: "adds and takes stock", check: "(() => { const p = new Pantry(); p.add('flour', 5); p.take('flour', 2); return p.stockOf('flour') === 3; })()" },
              { name: "refuses to go negative and leaves stock unchanged", check: "(() => { const p = new Pantry(); p.add('flour', 1); try { p.take('flour', 2); return false; } catch (e) { return p.stockOf('flour') === 1; } })()" },
              { name: "rejects a non-positive amount when adding", check: "(() => { const p = new Pantry(); try { p.add('rye', 0); return false; } catch (e) { return e instanceof RangeError; } })()" },
              { name: "rejects a negative amount when taking", check: "(() => { const p = new Pantry(); p.add('flour', 1); try { p.take('flour', -5); return false; } catch (e) { return e instanceof RangeError && p.stockOf('flour') === 1; } })()" },
              { name: "stock is not a public property", check: "(() => { const p = new Pantry(); p.add('oats', 1); return !('stock' in p) && Object.keys(p).length === 0; })()" },
            ],
            hints: ["Use a private field such as #stock and a Map.", "Check the amount before you change anything, so a failed call leaves the state untouched."],
          },
          check: [
            {
              type: "single",
              prompt: "A `Workshop` class keeps attendees in a private `#attendees` array. Its `attendees` getter returns `this.#attendees` directly. What is the risk?",
              options: [
                "Callers can push into the returned array and skip the capacity check",
                "Private fields cannot be returned from a getter; the class throws a SyntaxError on load",
                "The getter copies the array on every call and makes the class slower than a plain object",
                "Nothing: the field is private and its array cannot be changed from outside",
              ],
              answer: 0,
              feedback: [
                "Correct. The getter hands out a reference to the real array, so any caller can mutate it and bypass book().",
                "A getter can return a private field's value; the problem is what callers can do with that value afterwards.",
                "Performance is not the concern here. The issue is that the invariant can be broken from outside.",
                "Privacy protects the field name, not the object it points to. A leaked reference can still be mutated.",
              ],
              explain: "Encapsulation fails quietly when a getter leaks a reference to mutable internal state. Return a copy or a read-only view instead.",
            },
            {
              type: "scenario",
              scenario: "A checkout function does this:\n\n```javascript\nif (account.balance >= total) {\n  account.balance -= total;\n}\n```",
              prompt: "Which redesign best follows tell-don't-ask?",
              options: [
                "Add a getBalance() and a setBalance() method to the account",
                "Move the check into a shared validateBalance(account, total) helper",
                "Give the account a pay(total) method that checks and subtracts",
                "Copy the check into each caller next to the subtraction",
              ],
              answer: 2,
              feedback: [
                "Getters and setters still let the caller make the decision; the rule stays outside the object.",
                "A helper centralises the check, but callers can still change balance directly without calling it.",
                "Correct. The account owns the balance, so it owns the rule, and callers just tell it to pay.",
                "Duplicating the rule is exactly how one copy ends up missing or wrong.",
              ],
              explain: "Tell the object what you want (pay) and let it enforce its own invariant, instead of asking for data and deciding outside it.",
            },
          ],
          takeaways: [
            "Put each rule in the object that owns the data the rule is about.",
            "Private fields make invariants enforceable, but leaked references still break them.",
            "Plain objects are fine for data that only travels; use classes when the data has rules.",
          ],
        },
        {
          id: "composition-over-inheritance",
          title: "Composition over inheritance",
          objectives: [
            "Reproduce the fragile base class problem with runnable code",
            "Rewrite an inheritance-based extension using composition and delegation",
            "Decide when inheritance is still the right tool",
          ],
          body: `## The problem: reuse that bites back

Inheritance looks like the cheapest way to reuse code: \`extends\`, override one method, done. The trouble is that a subclass depends not only on what its parent *does* but on *how* it does it. When those details change, the subclass breaks even though nobody touched it. This is called the **fragile base class** problem.

Here is a small, realistic case. A notes app has a \`TagSet\` that stores unique tags. Someone wants to count how many tags users try to add, so they subclass it:

\`\`\`javascript
class TagSet {
  #tags = new Set();
  add(tag) {
    this.#tags.add(tag.toLowerCase());
  }
  addAll(tags) {
    for (const t of tags) this.add(t); // implementation detail: reuses add()
  }
  get size() {
    return this.#tags.size;
  }
}

class CountingTagSet extends TagSet {
  attempts = 0;
  add(tag) {
    this.attempts += 1;
    super.add(tag);
  }
  addAll(tags) {
    this.attempts += tags.length;
    super.addAll(tags);
  }
}

const s = new CountingTagSet();
s.addAll(["Work", "urgent", "work"]);
console.log(s.attempts, s.size);
// Output:
// 6 2
\`\`\`

Three tags were offered but \`attempts\` is 6. The subclass counted in \`addAll\`, and then the parent's \`addAll\` called \`this.add\`, which is the *overridden* \`add\`, so every tag was counted twice. To fix it the subclass author must know that \`TagSet.addAll\` happens to call \`add\`. If the \`TagSet\` author later rewrites \`addAll\` to insert into the set directly, a "fixed" subclass that relies on that detail breaks the other way and undercounts. Neither class is wrong on its own; the coupling between them is.

## The idea: has-a instead of is-a

The authors of *Design Patterns* (Gamma, Helm, Johnson and Vlissides, 1994) recommended favouring object composition over class inheritance. With **composition**, the new object *holds* the old one and forwards calls to it, which is called **delegation**. It depends only on the public methods, never on how they are implemented.

\`\`\`text
 Inheritance (white-box)      Composition (black-box)

 +-----------+                +----------------+
 |  TagSet   |                | CountingTags   |
 +-----------+                +----------------+
       ^                      | - inner        |---+
       | extends              | + add()        |   |
 +----------------+           | + addAll()     |   |
 | CountingTagSet |           +----------------+   |
 +----------------+                                v
 overrides add()                           +-----------+
 overrides addAll()                        |  TagSet   |
                                           +-----------+
\`\`\`

## Worked example

\`\`\`javascript
class TagSet {
  #tags = new Set();
  add(tag) { this.#tags.add(tag.toLowerCase()); }
  addAll(tags) { for (const t of tags) this.add(t); }
  get size() { return this.#tags.size; }
}

class CountingTags {
  attempts = 0;
  constructor(inner) { this.inner = inner; }
  add(tag) {
    this.attempts += 1;
    this.inner.add(tag);
  }
  addAll(tags) {
    this.attempts += tags.length;
    this.inner.addAll(tags); // inner calls its own add, not ours
  }
  get size() { return this.inner.size; }
}

const counted = new CountingTags(new TagSet());
counted.addAll(["Work", "urgent", "work"]);
counted.add("home");
console.log(counted.attempts, counted.size);
// Output:
// 4 3
\`\`\`

When \`inner.addAll\` calls \`this.add\`, \`this\` is the inner \`TagSet\`, so the wrapper is never re-entered and the count is right however \`TagSet\` is implemented. As a bonus, \`CountingTags\` can wrap *any* object with \`add\`, \`addAll\` and \`size\`, including a fake in a test. You will meet this shape again as the Decorator pattern.

## What composition costs

Composition is not free. You must write forwarding methods by hand, and if the inner object gains a new method, the wrapper does not have it until you add it. Debugging means stepping through one more layer. For a class with twenty methods where you change one, the forwarding code is real noise.

## When inheritance is still right

Prefer composition, but do not ban \`extends\`. Inheritance works well when:

- the relationship is a genuine, stable *is-a* and the subclass honours everything the parent promises (the Liskov rule in the next lesson);
- the base class was **designed for extension** and documents which methods subclasses may override, as many framework base classes do;
- the hierarchy is shallow. \`class NotFoundError extends Error\` is idiomatic and harmless.

A useful test: if you need to know how the parent implements a method in order to override it safely, you want composition.

## Composition with plain objects and functions

JavaScript makes composition cheaper than in many class-based languages. You do not need a wrapper class at all when a small function can build the combined object. A \`withCounting(inner)\` function can return an object literal whose methods count and then call \`inner\`. Behaviour can also be assembled from several small objects, each responsible for one capability, rather than inherited from one tall chain. The principle is the same: depend on what another object *does*, through its public methods, and never on how it does it.

## Common mistakes

- **Inheriting for code reuse alone**, for example making \`Invoice extends EmailSender\` because invoices get emailed.
- **Deep hierarchies** where behaviour is spread over four levels and a reader must open every file to understand one call.
- **Overriding a method that the parent calls internally** without reading the parent's code, as in the counting bug above.`,
          keyTerms: [
            { term: "Fragile base class", definition: "A base class whose internal changes silently break subclasses that relied on its implementation." },
            { term: "Delegation", definition: "An object forwarding a request to another object it holds." },
            { term: "Composition", definition: "Building behaviour by holding other objects rather than inheriting from them." },
          ],
          exercise: {
            type: "predict",
            title: "Who calls whose method?",
            language: "javascript",
            prompt: "The base class is changed so that `addAll` no longer calls `add`. Predict exactly what this program prints.",
            code: `class Playlist {
  #songs = [];
  add(song) { this.#songs.push(song); }
  addAll(songs) { this.#songs.push(...songs); }
  get length() { return this.#songs.length; }
}

class CountingPlaylist extends Playlist {
  added = 0;
  add(song) {
    this.added += 1;
    super.add(song);
  }
}

const p = new CountingPlaylist();
p.add("Intro");
p.addAll(["Verse", "Chorus"]);
console.log(p.added + " " + p.length);`,
            accept: ["1 3"],
            explain: "The subclass only counts in add(). Because the new addAll pushes directly instead of calling add(), the two songs from addAll are never counted: added is 1 while the playlist holds 3 songs. The subclass silently broke when the parent's implementation changed.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does the composed `CountingTags` count correctly when `TagSet.addAll` calls `this.add` internally?",
              options: [
                "Inside the inner TagSet, this is the TagSet, not the wrapper",
                "Private fields stop the wrapper's add from ever being called",
                "JavaScript never dispatches to overridden methods on wrappers",
                "The wrapper calls super.addAll, which skips add",
              ],
              answer: 0,
              feedback: [
                "Correct. Delegation calls the inner object's methods on the inner object, so the wrapper's add is never re-entered.",
                "Private fields hide data; they do not change which add method is called.",
                "JavaScript does dispatch to overridden methods; that is exactly what caused the double count with extends.",
                "The wrapper has no superclass to call. It holds a TagSet in a property and forwards to it.",
              ],
              explain: "With composition the wrapper depends only on the inner object's public methods. Internal self-calls stay inside the inner object.",
            },
            {
              type: "multi",
              prompt: "Which situations are reasonable uses of `extends`? Select all that apply.",
              options: [
                "class PaymentDeclinedError extends Error, so callers can catch it by type",
                "class Invoice extends PdfRenderer, because invoices are printed",
                "Extending a framework base class whose docs list the methods you may override",
                "class AdminUser extends User extends Person extends Entity, to share three fields",
                "class Report extends Logger, to reuse its log method",
              ],
              answers: [0, 2],
              feedback: [
                "Correct. A shallow, genuine is-a relationship with a base designed for extension is idiomatic.",
                "An invoice is not a renderer. It should be given a renderer (composition), not become one.",
                "Correct. A base class designed and documented for extension removes most of the fragility.",
                "Deep hierarchies to share a few fields spread behaviour across many files; a shared helper or composition is simpler.",
                "Inheriting only to reuse one method couples the report to every detail of the logger.",
              ],
              explain: "Inheritance fits shallow, stable is-a relationships and base classes designed for extension. Reuse alone is a reason to compose.",
            },
          ],
          takeaways: [
            "A subclass depends on how its parent is implemented, which makes the parent fragile.",
            "Composition depends only on public behaviour, at the cost of writing forwarding methods.",
            "Keep inheritance for shallow is-a relationships and base classes designed for extension.",
          ],
        },
        {
          id: "solid-in-practice",
          title: "SOLID in practice",
          objectives: [
            "State each of the five SOLID principles in your own words",
            "Recognise a violation of each principle in JavaScript code",
            "Weigh what applying each principle costs against what it buys",
          ],
          body: `## Where SOLID comes from

**SOLID** is an acronym for five principles that Robert C. Martin gathered and promoted in his writing on object-oriented design around 2000. Some are older: the open–closed principle is usually credited to Bertrand Meyer, and the substitution principle is named after Barbara Liskov, who described it in a talk in 1987. The acronym is a memory aid, not a checklist. Each principle answers one question about change: when a requirement moves, how much code has to move with it?

The examples below follow one small system: a café that sends receipts to customers.

## S: Single responsibility

*A class should have one reason to change.* "Reason" means a person or team who might ask for a change.

\`\`\`javascript
// Before: tax rules, formatting and delivery all live here.
// The accountant, the designer and the ops team all edit this class.
class Receipt {
  constructor(items) { this.items = items; }
  total() { return this.items.reduce((s, i) => s + i.price, 0) * 1.1; }
  toText() { return "TOTAL " + this.total().toFixed(2); }
  send(address) { return "sent to " + address; }
}
console.log(new Receipt([{ price: 4 }]).toText());
// Output:
// TOTAL 4.40
\`\`\`

After: \`Receipt\` computes totals, a \`ReceiptFormatter\` turns a receipt into text, and a \`Mailer\` delivers it. **Cost:** three small classes instead of one, and a reader must find all three. Do not split a class that has never changed for two different reasons.

## O: Open–closed

*Code should be open for extension but closed for modification.* You add new behaviour by adding code, not by editing a working \`switch\` every time. In practice you pass in an object or function (a Strategy, covered in Module 4) instead of branching on a type string. **Cost:** an extra layer of indirection. Apply it where variation has *already* happened at least once or twice, not everywhere it might.

## L: Liskov substitution

*Anything that works with a base type must keep working with every subtype.* A subtype must not demand more from callers or promise less to them.

\`\`\`javascript
class Discount {
  apply(amount) { return amount * 0.9; }
}
class StudentDiscount extends Discount {
  apply(amount) {
    if (amount < 5) throw new Error("minimum spend 5"); // stronger precondition
    return amount * 0.8;
  }
}

function checkout(amount, discount) {
  try { return discount.apply(amount).toFixed(2); } catch (e) { return "failed: " + e.message; }
}
console.log(checkout(3, new Discount()));
console.log(checkout(3, new StudentDiscount()));
// Output:
// 2.70
// failed: minimum spend 5
\`\`\`

\`checkout\` worked for every \`Discount\` until a subtype added a rule the base never had. Violations like this show up as \`instanceof\` checks scattered through callers. **Cost:** sometimes the honest answer is that the two things are not substitutable and should not share a base type at all.

## I: Interface segregation

*Clients should not depend on methods they do not use.* JavaScript has no \`interface\` keyword, but every function still depends on the shape of what it receives. A receipt printer that takes the whole \`OrderRepository\` (with \`save\`, \`delete\` and \`refund\`) when it only calls \`findById\` is harder to test and easier to misuse. Accept the narrow shape instead:

\`\`\`javascript
function printReceipt(orderId, orders) {
  return "Receipt for " + orders.findById(orderId).customer;
}
const fakeOrders = { findById: (id) => ({ id, customer: "Mina" }) };
console.log(printReceipt(7, fakeOrders));
// Output:
// Receipt for Mina
\`\`\`

The test needed a one-line fake. **Cost:** many tiny role interfaces can fragment a design; group methods that are always used together.

## D: Dependency inversion

*High-level policy should not depend on low-level details; both should depend on an abstraction.* The receipt service decides *when* to notify a customer. Whether that happens by email or SMS is a detail.

\`\`\`text
 Before                         After

 +----------------+             +----------------+
 | ReceiptService |             | ReceiptService |
 +----------------+             +----------------+
         |                              |
         | new SmtpMailer()             | uses
         v                              v
 +----------------+             +-------------------+
 |   SmtpMailer   |             | notifier          |
 +----------------+             | { send(to, msg) } |
                                +-------------------+
                                   ^           ^
                         +------------+  +-----------+
                         | SmtpMailer |  | SmsSender |
                         +------------+  +-----------+
\`\`\`

In code, the service receives a \`notifier\` through its constructor instead of calling \`new SmtpMailer()\` itself. That is dependency injection, covered in Module 2. **Cost:** the wiring moves somewhere else, usually to the start of the program, and "where does this object come from?" becomes a question new readers must answer. Applying the same rule between whole modules and layers is the subject of [Clean Architecture and Maintainable Code](#/course/clean-architecture-maintainable-code).

## Using SOLID honestly

The principles pull against simplicity. Each one adds a seam: a place where behaviour can vary. Seams are valuable where change actually happens and pure overhead where it does not. A good habit is to write the simple version first, then apply a principle when a second real requirement arrives and the simple version starts to hurt.`,
          keyTerms: [
            { term: "Single responsibility principle", definition: "A class should have one reason to change, meaning one source of change requests." },
            { term: "Liskov substitution principle", definition: "Code that works with a base type must keep working with any of its subtypes." },
            { term: "Dependency inversion principle", definition: "High-level policy and low-level details should both depend on an abstraction." },
          ],
          exercise: {
            type: "classify",
            title: "Which principle is at stake?",
            prompt: "Sort each code-review comment by the SOLID principle it is mainly about.",
            categories: ["Single responsibility", "Open–closed", "Liskov substitution", "Interface segregation", "Dependency inversion"],
            items: [
              { text: "This class changes whenever marketing edits the email layout and whenever finance edits the tax rate.", category: "Single responsibility" },
              { text: "Every new payment provider means another case in this switch statement.", category: "Open–closed" },
              { text: "ReadOnlyCart extends Cart but throws from addItem, so the basket page crashes.", category: "Liskov substitution" },
              { text: "This report function takes the whole user repository but only ever calls findById.", category: "Interface segregation" },
              { text: "OrderService calls new PostgresOrderStore() in its constructor, so tests need a real database.", category: "Dependency inversion" },
              { text: "The subclass returns null where the base class always returned an array.", category: "Liskov substitution" },
              { text: "Adding a new export format should mean adding a module, not editing the exporter.", category: "Open–closed" },
              { text: "Pass the clock in instead of reading the system time inside the billing policy.", category: "Dependency inversion" },
            ],
            explain: "Two reasons to change point to SRP. Editing a switch for each new variant points to OCP. A subtype that breaks callers is LSP. Depending on more methods than you use is ISP. Creating concrete low-level collaborators inside high-level policy is DIP.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A `ShippingEstimate` base class has `days(order)` that always returns a number. A new `FreightEstimate` subclass returns `undefined` for orders over 30 kg, and the checkout page now shows \"NaN days\".",
              prompt: "Which principle does `FreightEstimate` break?",
              options: [
                "Single responsibility",
                "Liskov substitution",
                "Interface segregation",
                "Open–closed",
              ],
              answer: 1,
              feedback: [
                "The subclass may have one responsibility; the problem is that it weakens what the base type promises.",
                "Correct. It promises less than the base type (not always a number), so code written for the base type breaks.",
                "Interface segregation is about clients depending on methods they do not use, not about a broken promise.",
                "Adding a subclass is an extension; the fault is that the extension is not substitutable.",
              ],
              explain: "A subtype must not weaken the guarantees of its base type. Returning undefined where a number was promised breaks every caller written against the base.",
            },
            {
              type: "single",
              prompt: "A teammate wants to split a 60-line class that has never been changed since it was written into four classes \"to follow SRP\". What is the most balanced response?",
              options: [
                "Split it now: SRP says each method belongs in its own small class",
                "Merge it into a larger class to reduce the number of files",
                "Rewrite it with inheritance and let each part be overridden later",
                "Leave it until two different kinds of change actually hit it",
              ],
              answer: 3,
              feedback: [
                "SRP is about reasons to change, not one method per class. Splitting a stable class adds navigation cost for no benefit.",
                "Merging unrelated code makes the problem worse; the point is to wait for evidence, not to go the other way.",
                "Inheritance adds coupling and does not address any change that has actually happened.",
                "Correct. Apply the principle when real, separate reasons to change appear; until then the split is speculative.",
              ],
              explain: "Each SOLID principle adds indirection. Spend it where change has actually happened, not in advance of any evidence.",
            },
          ],
          takeaways: [
            "SOLID principles are about limiting how far a change spreads, not about counting classes.",
            "Each principle adds a seam; seams pay off only where change really happens.",
            "Liskov violations show up as surprising failures and instanceof checks in callers.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A gym app stores memberships as plain objects. The rule \"a frozen membership cannot book classes\" is checked in the web booking handler, but the mobile API handler and a nightly import script push bookings directly into `membership.bookings`.",
            prompt: "What is the best first design change?",
            options: [
              "Add a comment above the bookings array that explains the frozen-membership rule",
              "Add Membership.book(classId), which checks the rule, and keep bookings private",
              "Copy the frozen check into the mobile handler and into the nightly import script",
              "Add a nightly job that finds and deletes any bookings made by frozen members",
            ],
            answer: 1,
            feedback: [
              "A comment documents the rule but enforces nothing; the next entry point will still skip it.",
              "Correct. The membership owns the rule, so every entry point gets it by calling book().",
              "Copying the rule fixes today's two callers and invites the same bug in the next one.",
              "Cleaning up afterwards lets invalid state exist and be seen in the meantime.",
            ],
            explain: "Put the invariant inside the object that owns the data and make that method the only way to change it.",
          },
          {
            type: "single",
            prompt: "Which change most reduces the fragile base class risk when you need a `LoggedQueue` that records every item added to an existing `Queue` class?",
            options: [
              "Extend Queue and override both enqueue and enqueueMany to log each item",
              "Extend Queue and override enqueue only",
              "Wrap a Queue in a LoggedQueue that forwards enqueue and enqueueMany",
              "Copy the Queue source code into LoggedQueue and add logging lines to it",
            ],
            answer: 2,
            feedback: [
              "Overriding both risks double logging if Queue's enqueueMany calls enqueue internally.",
              "If enqueueMany does not call enqueue, items added in bulk are never logged.",
              "Correct. The wrapper depends only on Queue's public methods, so Queue's internal self-calls cannot surprise it.",
              "Copying removes the coupling but duplicates the code, so fixes to Queue never reach LoggedQueue.",
            ],
            explain: "Both overriding options depend on whether enqueueMany calls enqueue, an implementation detail. Delegation does not.",
          },
          {
            type: "multi",
            prompt: "A `Notifier` base class has `send(user, message)` that returns `true` once the message is accepted for delivery. Which subclasses would violate the Liskov substitution principle? Select all that apply.",
            options: [
              "QuietHoursNotifier, which queues messages overnight and returns true",
              "SmsNotifier, which throws unless the message is under 160 characters",
              "EmailNotifier, which sends HTML email and returns true",
              "PushNotifier, which returns the string \"ok\" instead of a boolean",
              "TestNotifier, which records messages in an array and returns true",
            ],
            answers: [1, 3],
            feedback: [
              "Queuing is an implementation choice; the contract (accept the message, return true) still holds.",
              "Correct. It adds a precondition the base type never had, so valid calls to the base now fail.",
              "It keeps the same contract with a different delivery format.",
              "Correct. Callers that check send(...) === true now see failure on every success.",
              "A test double that honours the contract is a perfectly substitutable subtype.",
            ],
            explain: "Violations either demand more of callers (a stricter precondition) or promise less (a different return contract).",
          },
          {
            type: "debug",
            prompt: "This class is meant to keep its attendee list private, but one line lets callers break the capacity invariant. Click the faulty line.",
            language: "javascript",
            code: `class Room {
  #people = []; #capacity;
  constructor(capacity) { this.#capacity = capacity; }
  enter(name) {
    if (this.#people.length >= this.#capacity) throw new Error("full");
    this.#people.push(name);
  }
  get people() {
    return this.#people;
  }
}
const r = new Room(1);
r.enter("Ana");
console.log(r.people.length);`,
            answerLine: 9,
            fix: "return [...this.#people];",
            explain: "Returning the private array hands out a mutable reference, so callers can push into it without calling enter(). Return a copy instead.",
          },
          {
            type: "fill",
            prompt: "The principle that says high-level policy should depend on an abstraction rather than on a concrete low-level class is called the dependency ____ principle.",
            accept: ["inversion", "inversion principle"],
            explain: "Dependency inversion: both the policy and the detail depend on an abstraction, which is usually injected.",
          },
          {
            type: "single",
            prompt: "A function `exportReport(store)` only calls `store.listOrders()`, but it is typed and documented as needing the full `Store` object with twelve methods. Which principle suggests narrowing the parameter?",
            options: [
              "Interface segregation",
              "Single responsibility principle",
              "Liskov substitution principle",
              "The open–closed principle",
            ],
            answer: 0,
            feedback: [
              "Correct. The function should depend only on the one method it uses, which also makes it easy to test with a tiny fake.",
              "SRP is about how many reasons a class has to change, not how much a function depends on.",
              "LSP concerns subtypes keeping their parent's promises, which is not the issue here.",
              "OCP is about adding behaviour without editing existing code.",
            ],
            explain: "Interface segregation: clients should not depend on methods they do not use.",
          },
        ],
      },
    },
{
      id: "creational-patterns",
      title: "Creational patterns",
      summary: "Control how objects are created: factories and registries, builders and immutable value objects, and dependency injection instead of singletons.",
      lessons: [
        {
          id: "factories-and-registries",
          title: "Factory functions, Factory Method and registries",
          objectives: [
            "Centralise object creation behind a factory function",
            "Use a registry so new variants can be added without editing existing code",
            "Explain what the Factory Method pattern adds and when a plain function replaces it",
          ],
          body: `## The problem: \`new\` with a decision attached

A study-notes app lets users export a notebook as plain text, Markdown or JSON. The first version chooses the exporter wherever an export happens:

\`\`\`javascript
class TextExporter { export(n) { return n.title + "\\n" + n.body; } }
class MarkdownExporter { export(n) { return "# " + n.title + "\\n\\n" + n.body; } }

function onExportClick(format, note) {
  let exporter;
  if (format === "txt") exporter = new TextExporter();
  else if (format === "md") exporter = new MarkdownExporter();
  else throw new Error("unknown format " + format);
  return exporter.export(note);
}
console.log(onExportClick("md", { title: "Cells", body: "Mitochondria" }));
// Output:
// # Cells
//
// Mitochondria
\`\`\`

The same \`if\` chain also appears in the share menu, the command palette and the scheduled backup. Adding a PDF exporter means finding and editing all four, and missing one produces a bug that only shows up from one menu.

The decision "which class do I build for this format?" is a responsibility in its own right. Creational patterns give it a single home.

## Factory functions

The simplest fix is a **factory function**: a function whose job is to build and return an object. Callers say *what* they want; the factory knows *how*.

\`\`\`javascript
function createExporter(format) {
  if (format === "txt") return { export: (n) => n.title + "\\n" + n.body };
  if (format === "md") return { export: (n) => "# " + n.title + "\\n\\n" + n.body };
  throw new Error("unknown format " + format);
}
console.log(createExporter("txt").export({ title: "Cells", body: "Nucleus" }));
// Output:
// Cells
// Nucleus
\`\`\`

The four call sites now share one decision. In JavaScript a factory can return a class instance, a plain object or a closure; the caller does not need to know which.

## Registries: open for extension

A factory with an \`if\` chain still has to be edited for each new format. A **registry** replaces the chain with a lookup table that other code can add to. This is the open–closed principle in action: new behaviour arrives as new code that registers itself.

\`\`\`javascript
class ExporterRegistry {
  #factories = new Map();
  register(format, factory) {
    if (this.#factories.has(format)) throw new Error(format + " is already registered");
    this.#factories.set(format, factory);
    return this;
  }
  create(format) {
    const factory = this.#factories.get(format);
    if (!factory) {
      throw new Error("unknown format " + format + "; known: " + [...this.#factories.keys()].join(", "));
    }
    return factory();
  }
}

const exporters = new ExporterRegistry()
  .register("txt", () => ({ export: (n) => n.title + "\\n" + n.body }))
  .register("json", () => ({ export: (n) => JSON.stringify(n) }));

console.log(exporters.create("json").export({ title: "Cells", body: "Ribosome" }));
try {
  exporters.create("pdf");
} catch (e) {
  console.log(e.message);
}
// Output:
// {"title":"Cells","body":"Ribosome"}
// unknown format pdf; known: txt, json
\`\`\`

Three details make this registry pleasant to live with. Duplicate registration fails loudly instead of silently replacing a working exporter. The error for an unknown key lists the valid keys, which turns a typo into a one-second fix. And the registry is an **instance**, not a global, so a test can build its own registry with fakes.

## Factory Method

The book *Design Patterns* describes **Factory Method**: a base class defines an operation that needs an object, and subclasses override a "factory method" to decide which concrete object to create. A \`ReportJob\` base class might call \`this.createExporter()\`, with \`WeeklyCsvJob\` and \`MonthlyPdfJob\` overriding it.

In class-based languages without first-class functions, that subclassing is how you vary creation. In JavaScript you can usually pass the factory in instead, \`new ReportJob({ createExporter })\`, which avoids a subclass per variant. Reach for the subclassing form when the subclasses already exist for other reasons, for example in a framework that expects you to extend its base class.

## When not to use it

- **One concrete type and no sign of a second.** \`new Invoice(data)\` is perfectly clear. A factory with one branch is indirection with nothing behind it.
- **Few call sites.** If the decision happens in exactly one place, that place *is* the factory.
- **Global registries.** A module-level registry that any file can write to becomes hidden shared state: test order starts to matter and it is hard to see what is registered. Create the registry at start-up and pass it to whoever needs it.

## Common mistakes

- Factories that also *configure global state* or perform I/O. Keep them focused on building objects.
- Factories that hide failure. If creating an exporter can fail (a missing setting, say), let the factory throw at creation time with a clear message, rather than returning an object that fails later on first use.
- String keys scattered as literals. Export the known keys as constants, or list them in error messages as above.
- Returning \`undefined\` for unknown keys, which moves the failure far from its cause.
- Letting the factory grow parameters for every variant's options. When each kind needs different settings, pass a single \`options\` object through to the chosen factory and let that factory validate its own settings.`,
          keyTerms: [
            { term: "Factory function", definition: "A function whose job is to create and return an object, hiding which concrete type is built." },
            { term: "Registry", definition: "A lookup table from keys to factories that new variants can be added to without editing existing code." },
            { term: "Factory Method", definition: "A pattern where subclasses override a method to decide which concrete object the base class creates." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a plugin registry",
            prompt: `A whiteboard app creates shapes such as sticky notes and arrows from a string \`kind\`. Write \`createRegistry()\`, which returns an object with:

- \`register(kind, factory)\`: stores the factory; throws an \`Error\` if \`kind\` is already registered.
- \`create(kind, props)\`: calls the matching factory with \`props\` and returns the result; throws an \`Error\` whose message contains the unknown kind if there is none.
- \`kinds()\`: returns an array of the registered kinds in the order they were registered.

Each call to \`createRegistry()\` must return an independent registry.`,
            starter: `const factories = {};

function createRegistry() {
  return {
    register(kind, factory) {
      factories[kind] = factory;
    },
    create(kind, props) {
      return factories[kind](props);
    },
    kinds() {
      return Object.keys(factories);
    },
  };
}`,
            solution: `function createRegistry() {
  const factories = new Map();
  return {
    register(kind, factory) {
      if (factories.has(kind)) throw new Error(kind + " is already registered");
      factories.set(kind, factory);
    },
    create(kind, props) {
      const factory = factories.get(kind);
      if (!factory) throw new Error("unknown kind: " + kind);
      return factory(props);
    },
    kinds() {
      return [...factories.keys()];
    },
  };
}`,
            tests: [
              { name: "creates a registered kind", check: "(() => { const r = createRegistry(); r.register('note', (p) => ({ type: 'note', text: p.text })); return r.create('note', { text: 'hi' }).text === 'hi'; })()" },
              { name: "refuses duplicate registration", check: "(() => { const r = createRegistry(); r.register('arrow', () => ({})); try { r.register('arrow', () => ({})); return false; } catch (e) { return true; } })()" },
              { name: "unknown kind throws an error naming it", check: "(() => { const r = createRegistry(); try { r.create('star', {}); return false; } catch (e) { return e.message.includes('star'); } })()" },
              { name: "registries are independent", check: "(() => { const a = createRegistry(); const b = createRegistry(); a.register('note', () => ({})); return b.kinds().length === 0 && a.kinds()[0] === 'note'; })()" },
            ],
            hints: ["Move the storage inside createRegistry so each registry gets its own.", "A Map keeps insertion order and has a has() method."],
          },
          check: [
            {
              type: "single",
              prompt: "An app has a module-level `const registry = new Map()` that any file can register exporters into. Tests start failing only when run in a particular order. What is the most likely cause?",
              options: [
                "Map lookups are slower than object lookups when keys are strings",
                "Registrations from one test leak into the next test",
                "Factory functions must always return class instances, not plain objects",
                "Registries can only hold one factory per module that imports them",
              ],
              answer: 1,
              feedback: [
                "Lookup speed would not make results depend on test order.",
                "Correct. One test's registrations are still there when the next test runs; create a registry per test or at start-up and pass it in.",
                "Factories may return any object that has the expected methods.",
                "There is no such limit; the issue is that everything shares one mutable map.",
              ],
              explain: "A global registry is hidden shared state. Order-dependent test failures are its typical symptom.",
            },
            {
              type: "scenario",
              scenario: "A team's code creates a `Customer` in exactly one place, from a validated sign-up form. Someone proposes a `CustomerFactory` with a `create(type)` method \"in case we add business customers\".",
              prompt: "What is the best response?",
              options: [
                "Add the factory now and give it a registry for future customer types",
                "Add a Factory Method subclass for each future customer type",
                "Keep new Customer(data) until a second type actually exists",
                "Move the constructor call into a global singleton CustomerService",
              ],
              answer: 2,
              feedback: [
                "A registry for one type is speculative generality: indirection with nothing behind it yet.",
                "Creating subclasses for types that do not exist adds code you must maintain and may never use.",
                "Correct. With one type and one call site, the constructor call is already the factory.",
                "A singleton adds global state and does nothing to simplify creation.",
              ],
              explain: "Introduce a factory when creation involves a real decision or repeated logic, not in anticipation.",
            },
          ],
          takeaways: [
            "A factory gives the decision \"which object do I build?\" a single home.",
            "A registry lets new variants be added by registration instead of editing an if chain.",
            "In JavaScript, passing a factory function often replaces the subclassing in Factory Method.",
          ],
        },
        {
          id: "builders-and-value-objects",
          title: "Builder and immutable value objects",
          objectives: [
            "Choose between positional arguments, an options object and a builder",
            "Explain how a builder validates before it creates an object",
            "Explain what makes a value object immutable and equal by value",
          ],
          body: `## The problem: constructors nobody can read

A conference app creates sessions like this:

\`\`\`javascript
function Session(title, room, start, minutes, recorded, capacity, track) {
  Object.assign(this, { title, room, start, minutes, recorded, capacity, track });
}
const s = new Session("Testing legacy code", "B2", "10:30", 45, true, null, "Craft");
console.log(s.minutes, s.capacity);
// Output:
// 45 null
\`\`\`

Is \`true\` "recorded" or "has captions"? Is \`null\` the capacity or the track? Positional arguments beyond three or four are easy to swap, and the language will not complain when you do.

## The options object comes first

Before reaching for a pattern, use the JavaScript idiom: pass **one options object** with named properties. \`new Session({ title, room, start, minutes: 45, recorded: true })\` is self-describing, lets callers skip optional fields and lets you add defaults with destructuring. For most constructors this is all you need.

## When a builder earns its place

The **Builder** pattern separates *assembling* an object from *creating* it. You call a series of methods that describe the object and then \`build()\`, which validates the whole and returns the finished, usually immutable, result. A builder pays off when:

- the object is assembled **step by step**, for example from several form pages or a parser reading lines;
- **rules span several fields**, such as "a workshop must have a capacity, a talk must not";
- the finished object should be **immutable**, so all the mutation happens in the builder.

\`\`\`javascript
class SessionBuilder {
  #data = { minutes: 30, speakers: [] };
  titled(title) { this.#data.title = title; return this; }
  at(room, start) { Object.assign(this.#data, { room, start }); return this; }
  lasting(minutes) { this.#data.minutes = minutes; return this; }
  withSpeaker(name) { this.#data.speakers.push(name); return this; }
  asWorkshop(capacity) { Object.assign(this.#data, { workshop: true, capacity }); return this; }
  build() {
    const d = this.#data;
    const problems = [];
    if (!d.title) problems.push("title is required");
    if (!d.room) problems.push("room is required");
    if (d.speakers.length === 0) problems.push("at least one speaker");
    if (d.workshop && !(d.capacity > 0)) problems.push("a workshop needs a capacity");
    if (problems.length) throw new Error(problems.join("; "));
    return Object.freeze({ ...d, speakers: Object.freeze([...d.speakers]) });
  }
}

const talk = new SessionBuilder()
  .titled("Testing legacy code").at("B2", "10:30").withSpeaker("R. Osei").build();
console.log(talk.minutes, Object.isFrozen(talk));
try {
  new SessionBuilder().titled("Untitled draft").asWorkshop().build();
} catch (e) {
  console.log(e.message);
}
// Output:
// 30 true
// room is required; at least one speaker; a workshop needs a capacity
\`\`\`

Each method returns \`this\`, which is what allows the chained, readable style. \`build()\` reports *every* problem at once, which is friendlier than failing on the first. The last check spans two fields: a capacity is required only when the session is a workshop. And the result is frozen, including the nested array, because \`Object.freeze\` is shallow: it does not freeze objects that a frozen object refers to.

## Immutable value objects

Some objects are defined entirely by their contents. Two amounts of "12.50 EUR" are the same amount; it does not matter which object holds it. These are **value objects**. Make them immutable and compare them by value:

\`\`\`javascript
class Money {
  constructor(cents, currency) {
    if (!Number.isInteger(cents)) throw new TypeError("cents must be an integer");
    this.cents = cents;
    this.currency = currency;
    Object.freeze(this);
  }
  plus(other) {
    if (other.currency !== this.currency) throw new Error("currency mismatch");
    return new Money(this.cents + other.cents, this.currency);
  }
  equals(other) {
    return other instanceof Money && other.cents === this.cents && other.currency === this.currency;
  }
  toString() { return (this.cents / 100).toFixed(2) + " " + this.currency; }
}

const fee = new Money(1250, "EUR");
const total = fee.plus(new Money(300, "EUR"));
console.log(total.toString(), fee.toString());
console.log(fee.equals(new Money(1250, "EUR")), fee === new Money(1250, "EUR"));
// Output:
// 15.50 EUR 12.50 EUR
// true false
\`\`\`

Because \`plus\` returns a new object, \`fee\` can be shared freely: no other code can change it behind your back. Storing integer cents rather than a decimal like \`12.5\` avoids floating-point rounding surprises in money arithmetic. Note the last line: \`===\` compares identity, so value objects need their own \`equals\`.

## Trade-offs and when not to use it

- A builder duplicates the target's fields and adds a class to maintain. If an options object plus validation in the constructor works, prefer that.
- Immutability means creating new objects for every change. That is cheap for small values and usually fine, but a large structure updated thousands of times a second may need a different approach.
- \`Object.freeze\` is shallow. Freeze nested objects yourself, or keep value objects flat.

## Where value objects pay off

Look for primitives that carry hidden rules. A price stored as a bare number does not know its currency, so nothing stops code from adding euros to yen. A date range stored as two loose dates does not know that the end must come after the start, so every function that receives one re-checks it, or forgets to. Wrapping such values in small classes moves the rule into one constructor and gives the concept a name that shows up in function signatures: \`reserve(room, slot)\` says more than \`reserve(room, start, end)\`.

## Common mistakes

- **Builders that skip validation.** If \`build()\` only copies fields, the builder is an options object with extra steps.
- **Reusing a builder after building.** If the builder keeps its state, a second \`build()\` can share arrays with the first result. Copy on build, as the example does, or make builders single-use.
- **"Immutable" objects with setters.** A value object that exposes \`setCents\` is neither immutable nor safe to share.
- **Comparing value objects by identity.** \`===\` silently compares identity and returns \`false\` for equal values.`,
          keyTerms: [
            { term: "Builder", definition: "An object that collects the parts of a complex object step by step and validates them before creating it." },
            { term: "Value object", definition: "An immutable object defined and compared by its contents, such as an amount of money." },
            { term: "Object.freeze", definition: "Makes an object's own properties read-only; it does not freeze nested objects." },
          ],
          exercise: {
            type: "match",
            title: "Pick the construction technique",
            prompt: "Match each situation to the simplest construction technique that fits it.",
            pairs: [
              ["A Point with x and y that is always created in one line", "A plain constructor with two arguments"],
              ["A chart with twelve optional settings and sensible defaults", "An options object with destructured defaults"],
              ["A tax return assembled across five form pages, validated only at the end", "A builder with a final build() step"],
              ["A date range that many objects share and compare", "An immutable value object with equals()"],
            ],
            explain: "Use the least machinery that works: plain arguments for tiny objects, an options object for many optional settings, a builder for stepwise assembly with cross-field validation, and value objects for small shared values compared by content.",
          },
          check: [
            {
              type: "single",
              prompt: "A frozen `Order` object has an `items` array. After `Object.freeze(order)`, a caller runs `order.items.push(extra)`. What happens?",
              options: [
                "The push throws a TypeError in all JavaScript modes",
                "The item is added; freeze does not affect nested arrays",
                "The push is silently ignored and items stays the same",
                "The whole order is copied first and then the item is added",
              ],
              answer: 1,
              feedback: [
                "Only writes to the frozen object's own properties are blocked. The array itself is not frozen.",
                "Correct. Object.freeze is shallow; freeze the nested array too if it must not change.",
                "The array is an ordinary, unfrozen object, so the push succeeds.",
                "JavaScript never copies objects implicitly on write.",
              ],
              explain: "Object.freeze is shallow. Nested objects and arrays need freezing separately.",
            },
            {
              type: "multi",
              prompt: "Which are good reasons to introduce a builder rather than an options object? Select all that apply.",
              options: [
                "Validation rules depend on combinations of several fields",
                "The class has two required fields",
                "The object is assembled gradually while a file is parsed line by line",
                "You want method chaining in the calling code because it reads well",
                "The finished object must be immutable while assembly needs many steps",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. A build() step is a natural place for cross-field validation.",
                "Two required fields are easiest as plain arguments or a small options object.",
                "Correct. Stepwise assembly from a parser is a classic builder use.",
                "Style alone does not justify an extra class with duplicated fields.",
                "Correct. The builder holds the mutable work-in-progress so the result can be frozen.",
              ],
              explain: "Builders earn their place with stepwise assembly, cross-field validation and immutable results.",
            },
          ],
          takeaways: [
            "In JavaScript, try an options object before a builder.",
            "A builder pays off for stepwise assembly, cross-field validation and immutable results.",
            "Value objects are immutable and compared by value, so they can be shared safely.",
          ],
        },
        {
          id: "singletons-and-dependency-injection",
          title: "Singleton, testing and dependency injection",
          objectives: [
            "Explain why a Singleton makes code hard to test",
            "Refactor a hidden dependency into an injected one",
            "Wire dependencies in one composition root",
          ],
          body: `## The problem: a dependency you cannot see

A library app charges late fees. Its fee calculator reads the current time from a shared clock singleton:

\`\`\`javascript
class SystemClock {
  static #instance;
  static getInstance() {
    if (!SystemClock.#instance) SystemClock.#instance = new SystemClock();
    return SystemClock.#instance;
  }
  now() { return new Date(); }
}

class LateFees {
  feeFor(loan) {
    const today = SystemClock.getInstance().now();
    const daysLate = Math.floor((today - loan.due) / 86400000);
    return daysLate > 0 ? daysLate * 20 : 0; // cents per day
  }
}
console.log(typeof new LateFees().feeFor({ due: new Date(2020, 0, 1) }));
// Output:
// number
\`\`\`

The **Singleton** pattern, as described in *Design Patterns*, ensures a class has only one instance and gives global access to it. That sounds tidy, but look at the test you now need to write: "a book three days late costs 60 cents". The answer depends on today's date, and \`LateFees\` gives you no way to say which day it is. The dependency on the clock is also invisible from the outside: the constructor takes nothing, so nothing warns a reader that the class touches global state.

Singletons cause three recurring problems:

1. **Hidden dependencies.** You must read every method to learn what the class relies on.
2. **Hard-to-control tests.** You cannot substitute a fake without reaching into the singleton, and changes made in one test leak into the next.
3. **Hidden coupling.** Any file can reach the instance, so it tends to grow into a shared bag of state.

## The idea: pass in what you need

**Dependency injection** means giving an object its collaborators from outside, usually through the constructor, instead of letting it create or look them up. Martin Fowler's article on inversion of control containers popularised the name. The object states its needs in its signature, and the caller decides which implementation to supply.

\`\`\`javascript
class LateFees {
  constructor({ clock, centsPerDay = 20 }) {
    this.clock = clock;
    this.centsPerDay = centsPerDay;
  }
  feeFor(loan) {
    const daysLate = Math.floor((this.clock.now() - loan.due) / 86400000);
    return daysLate > 0 ? daysLate * this.centsPerDay : 0;
  }
}

const fixedClock = { now: () => new Date(2026, 2, 13) }; // 13 March 2026
const fees = new LateFees({ clock: fixedClock });
console.log(fees.feeFor({ due: new Date(2026, 2, 10) }));
console.log(fees.feeFor({ due: new Date(2026, 2, 20) }));
// Output:
// 60
// 0
\`\`\`

The test controls time with a one-line fake. The constructor documents the dependency. And the fee rate became injectable too, which was free once the pattern was in place.

One limit of this example: it treats every day as 24 hours. Local dates that cross a daylight-saving change can be an hour short, which loses a day, so real code should count calendar days or work in UTC.

## One composition root

Someone still has to create the real objects. Do it in one place near the program's entry point, called the **composition root**:

\`\`\`javascript
function createApp() {
  const clock = { now: () => new Date() };
  const lateFees = new LateFees({ clock });
  return { lateFees };
}
class LateFees {
  constructor({ clock }) { this.clock = clock; }
}
console.log(JSON.stringify(Object.keys(createApp())));
// Output:
// ["lateFees"]
\`\`\`

If the app only ever needs one clock, it creates one here and passes it everywhere. You keep the useful part of a singleton (a single shared instance) without the global access. "Only one instance" becomes a decision made by the wiring, not a rule baked into the class.

## Is a JavaScript module a singleton?

An ES module is evaluated once, so an object exported from it is effectively a single shared instance. That is fine for things that are genuinely constant, such as a table of country codes. It has the same testing problems as a classic singleton when the object holds state or talks to the outside world. The fix is the same: export a factory, and let the composition root decide how many instances exist.

## When not to inject

- **Pure helpers.** There is no need to inject \`Math.max\` or a \`formatDate\` function with no side effects.
- **Values that never vary.** A constant does not need to be a constructor parameter.
- **Containers you do not need.** Dependency-injection containers that wire objects automatically help in very large applications. In most JavaScript projects a hand-written composition root is easier to read and debug.

Inject the things that make tests slow or unpredictable: time, randomness, network, storage and anything with side effects.

## Common mistakes

- Injecting dependencies but then also calling the singleton "just here", which brings the hidden dependency back.
- Constructors with ten injected collaborators. That usually means the class has too many responsibilities, not that injection is wrong.
- Passing a whole service locator (\`container.get("clock")\`) into every class, which hides dependencies again behind a different name.`,
          keyTerms: [
            { term: "Singleton", definition: "A pattern that restricts a class to one instance and provides global access to it." },
            { term: "Dependency injection", definition: "Supplying an object's collaborators from outside instead of creating or looking them up inside it." },
            { term: "Composition root", definition: "The one place, near the program's entry point, where real objects are created and wired together." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Inject the clock",
            prompt: `\`TrialAccount\` decides whether a free trial has expired, but it reads the real system time, so it cannot be tested. Change the class so that:

- the constructor takes an options object \`{ startedAt, trialDays, clock }\`, where \`clock\` has a \`now()\` method returning a \`Date\`;
- \`isExpired()\` uses the injected clock and returns \`true\` once **more than** \`trialDays\` full days have passed since \`startedAt\`;
- \`daysLeft()\` returns the whole days remaining, never below 0.`,
            starter: `class TrialAccount {
  constructor({ startedAt, trialDays }) {
    this.startedAt = startedAt;
    this.trialDays = trialDays;
  }
  #daysUsed() {
    return Math.floor((new Date() - this.startedAt) / 86400000);
  }
  isExpired() {
    return this.#daysUsed() > this.trialDays;
  }
  daysLeft() {
    return Math.max(0, this.trialDays - this.#daysUsed());
  }
}`,
            solution: `class TrialAccount {
  constructor({ startedAt, trialDays, clock }) {
    this.startedAt = startedAt;
    this.trialDays = trialDays;
    this.clock = clock;
  }
  #daysUsed() {
    return Math.floor((this.clock.now() - this.startedAt) / 86400000);
  }
  isExpired() {
    return this.#daysUsed() > this.trialDays;
  }
  daysLeft() {
    return Math.max(0, this.trialDays - this.#daysUsed());
  }
}`,
            tests: [
              { name: "not expired on day 5 of 14", check: "!new TrialAccount({ startedAt: new Date(2030, 0, 1), trialDays: 14, clock: { now: () => new Date(2030, 0, 6) } }).isExpired()" },
              { name: "not expired after exactly 14 days", check: "!new TrialAccount({ startedAt: new Date(2030, 0, 1), trialDays: 14, clock: { now: () => new Date(2030, 0, 15) } }).isExpired()" },
              { name: "expired after 15 days", check: "new TrialAccount({ startedAt: new Date(2030, 0, 1), trialDays: 14, clock: { now: () => new Date(2030, 0, 16) } }).isExpired()" },
              { name: "days left counts down", check: "new TrialAccount({ startedAt: new Date(2030, 0, 1), trialDays: 14, clock: { now: () => new Date(2030, 0, 11) } }).daysLeft() === 4" },
              { name: "days left never negative", check: "new TrialAccount({ startedAt: new Date(2010, 0, 1), trialDays: 14, clock: { now: () => new Date(2010, 5, 1) } }).daysLeft() === 0" },
            ],
            hints: ["Store the clock from the options object.", "Replace new Date() with this.clock.now()."],
          },
          check: [
            {
              type: "single",
              prompt: "What is the main testing problem with a class that calls `Config.getInstance()` inside its methods?",
              options: [
                "Static methods cannot be called from instance methods in JavaScript",
                "getInstance() is slower than reading an injected property each call",
                "The dependency is hidden and shared between tests",
                "Singletons cannot store configuration values that are read at runtime",
              ],
              answer: 2,
              feedback: [
                "Instance methods can call static methods freely.",
                "Any speed difference is negligible; the problem is control over the dependency.",
                "Correct. The class's signature does not reveal the dependency, and every test shares the same instance.",
                "A singleton can hold configuration; the issue is how tests control it.",
              ],
              explain: "Singletons hide dependencies and share state across tests. Injection makes the dependency visible and replaceable.",
            },
            {
              type: "multi",
              prompt: "Which collaborators are usually worth injecting into a billing class? Select all that apply.",
              options: [
                "A clock",
                "A random-number source for invoice IDs",
                "A pure helper that formats cents as currency text",
                "The payment gateway client that makes network calls",
                "The constant number of milliseconds in a day",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Time makes tests unpredictable unless you can control it.",
                "Correct. Randomness is another source of unpredictable test results.",
                "A pure function with no side effects can simply be imported and called.",
                "Correct. Network calls are slow and unreliable in tests, so inject a fake.",
                "A constant never varies, so injecting it only adds noise.",
              ],
              explain: "Inject what makes tests slow or unpredictable: time, randomness, I/O and side effects.",
            },
          ],
          takeaways: [
            "A Singleton hides a dependency and shares state, which makes tests hard to control.",
            "Dependency injection makes needs visible in the constructor and lets tests supply fakes.",
            "Create real objects once in a composition root and pass them in.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A drawing app has `if (kind === \"rect\") ... else if (kind === \"text\") ...` blocks that create shapes in the toolbar, the paste handler, the file loader and the undo system. A plugin author wants to add new shape kinds without editing the core.",
            prompt: "Which design change fits best?",
            options: [
              "A registry where plugins register one factory per kind",
              "A global ShapeSingleton that owns every shape the app creates",
              "A Shape base class with a static switch over all known kinds",
              "A builder with one method per shape kind on the core class",
            ],
            answer: 0,
            feedback: [
              "Correct. Plugins add kinds by registering, and the four call sites share one create() call.",
              "A singleton adds global state but still needs a switch to decide what to build.",
              "A static switch centralises the decision but still has to be edited for every new kind.",
              "One builder method per kind means editing the core for each plugin, the opposite of the goal.",
            ],
            explain: "A registry centralises creation and keeps it open for extension.",
          },
          {
            type: "code",
            prompt: "Complete the value object so that callers cannot change a `Temperature` after it is created.",
            language: "javascript",
            code: `class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
    Object.____(this);
  }
}
const t = new Temperature(21);
t.celsius = 99;
console.log(t.celsius);`,
            accept: ["freeze"],
            explain: "Object.freeze makes the object's own properties read-only, so the assignment is ignored (or throws in strict mode) and celsius stays 21.",
          },
          {
            type: "multi",
            prompt: "A `ReportScheduler` calls `EmailService.getInstance()` and `new Date()` inside its methods. Which changes belong in a refactoring that lets each test supply its own sender and clock? Select all that apply.",
            options: [
              "Accept an email sender and a clock as constructor parameters",
              "Make getInstance() return a fresh EmailService on each call",
              "Create the real sender and clock in the app's composition root",
              "Add a resetForTests() method to the singleton and call it in each test",
              "Pass a fake clock with a fixed now() in tests",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. Constructor parameters make the dependencies visible and replaceable.",
              "Then it is no longer a singleton, and the dependency is still hidden inside the methods.",
              "Correct. The composition root decides which real implementations the app uses.",
              "Reset hooks treat the symptom; tests still cannot supply their own sender, and forgetting a reset leaks state.",
              "Correct. A fixed clock makes time-based behaviour deterministic.",
            ],
            explain: "Inject the collaborators, wire real ones in the composition root, and use simple fakes in tests.",
          },
          {
            type: "single",
            prompt: "Two `Money` objects both hold 500 cents in GBP. `a === b` is `false`. Which statement is accurate?",
            options: [
              "The objects are not equal, because === is the only equality check",
              "=== compares identity, so value objects need their own equals()",
              "JavaScript compares frozen objects by their contents automatically",
              "The cents field must be a string for === to compare contents",
            ],
            answer: 1,
            feedback: [
              "=== tells you whether two references point to the same object, not whether two values are equal.",
              "Correct. Value objects define equality by their contents, so they provide an equals method.",
              "Freezing does not change how === works.",
              "The type of the field makes no difference to comparing two object references.",
            ],
            explain: "Object identity and value equality are different questions; value objects answer the second with equals().",
          },
          {
            type: "order",
            prompt: "Put these steps for replacing a singleton clock with an injected one in a sensible order.",
            items: [
              "Write a test that needs to control the current time and see it is impossible",
              "Add a clock parameter to the class's constructor",
              "Replace calls to the singleton inside the class with this.clock.now()",
              "Pass a fixed fake clock in the test and make it pass",
              "With the test green, create the real clock in the composition root and pass it in",
            ],
            explain: "Start from the need (an uncontrollable test), change the constructor, switch the internal calls, prove it with a fake, then wire the real clock at start-up.",
          },
          {
            type: "fill",
            prompt: "The one place near a program's entry point where real objects are created and wired together is called the composition ____.",
            accept: ["root", "composition root"],
            explain: "The composition root keeps wiring in one place so the rest of the code just receives its dependencies.",
          },
        ],
      },
    },
{
      id: "structural-patterns",
      title: "Structural patterns",
      summary: "Wrap, simplify and combine objects: Adapter and Facade, Decorator and Proxy, and Composite for tree structures.",
      lessons: [
        {
          id: "adapter-and-facade",
          title: "Adapter and Facade",
          objectives: [
            "Write an adapter that converts an awkward external interface into the one your code expects",
            "Use a facade to give a complicated subsystem one simple entry point",
            "Tell the two patterns apart by the problem each one solves",
          ],
          body: `## The problem: someone else's interface

Your shop's checkout code expects every shipping provider to look like this:

\`\`\`javascript
const provider = { quote: ({ kg, country }) => ({ cents: 1240, days: 3 }) };
console.log(provider.quote({ kg: 2, country: "DE" }).cents);
// Output:
// 1240
\`\`\`

Then the business signs with a new carrier whose client library (here a made-up one called ParcelHop) has a very different style: weights in grams, a numeric zone instead of a country code, prices as strings, and errors returned as status flags rather than thrown.

\`\`\`javascript
const parcelHop = {
  zoneFor: (iso) => ({ DE: 2, FR: 2, JP: 5 })[iso],
  rate: (grams, zone) => zone ? { ok: 1, amt: (3 + grams / 1000 * zone).toFixed(2), eta: zone + 1 } : { ok: 0, err: "ZONE?" },
};
console.log(JSON.stringify(parcelHop.rate(2000, 2)));
// Output:
// {"ok":1,"amt":"7.00","eta":3}
\`\`\`

You could sprinkle conversions through the checkout code. Every \`* 1000\`, \`parseFloat\` and \`if (res.ok === 0)\` would then be one more place that knows about ParcelHop, and switching carriers later would mean hunting them all down.

## Adapter

An **Adapter** wraps an object with an incompatible interface and presents the interface your code already expects. All the translation lives in one class.

\`\`\`text
 +----------+ quote() +-----------+ rate() +-----------+
 | Checkout |-------->| ParcelHop |------->| parcelHop |
 +----------+ kg, ISO |  Adapter  | grams, +-----------+
              cents   +-----------+ zone
\`\`\`

\`\`\`javascript
const parcelHop = {
  zoneFor: (iso) => ({ DE: 2, FR: 2, JP: 5 })[iso],
  rate: (grams, zone) => zone ? { ok: 1, amt: (3 + grams / 1000 * zone).toFixed(2), eta: zone + 1 } : { ok: 0, err: "ZONE?" },
};

class ParcelHopAdapter {
  constructor(client) { this.client = client; }
  quote({ kg, country }) {
    const res = this.client.rate(Math.round(kg * 1000), this.client.zoneFor(country));
    if (res.ok !== 1) throw new Error("ParcelHop cannot ship to " + country + " (" + res.err + ")");
    return { cents: Math.round(parseFloat(res.amt) * 100), days: res.eta };
  }
}

const shipping = new ParcelHopAdapter(parcelHop);
console.log(JSON.stringify(shipping.quote({ kg: 1.5, country: "JP" })));
try {
  shipping.quote({ kg: 1, country: "BR" });
} catch (e) {
  console.log(e.message);
}
// Output:
// {"cents":1050,"days":6}
// ParcelHop cannot ship to BR (ZONE?)
\`\`\`

Notice what the adapter does beyond renaming. It converts units, parses the price string into integer cents and turns a status flag into an exception, which is how the rest of the app reports failures. A good adapter makes the foreign object behave like a native one, including its errors. Because checkout depends on the \`quote\` shape and not on ParcelHop, you can test checkout with a two-line fake provider and test the adapter on its own against ParcelHop's documented responses.

## Facade

A **Facade** solves a different problem. Nothing has the "wrong" interface; there are simply too many steps. Publishing a lesson video on a learning platform might involve a transcoder, a file store, a catalogue and a notifier, always in the same order:

\`\`\`javascript
function createPublisher({ transcoder, store, catalogue, notifier }) {
  return {
    publish(lesson, rawVideo) {
      const video = transcoder.toStreamable(rawVideo);
      const url = store.put("lessons/" + lesson.id, video);
      catalogue.add({ ...lesson, url });
      notifier.tell(lesson.courseId, lesson.title + " is live");
      return url;
    },
  };
}

const log = [];
const publisher = createPublisher({
  transcoder: { toStreamable: (v) => v + ".hls" },
  store: { put: (key) => "https://cdn.example/" + key },
  catalogue: { add: (l) => log.push("catalogued " + l.id) },
  notifier: { tell: (c, msg) => log.push("notified " + c + ": " + msg) },
});
console.log(publisher.publish({ id: "l7", courseId: "c1", title: "Closures" }, "raw.mov"));
console.log(log.join(" | "));
// Output:
// https://cdn.example/lessons/l7
// catalogued l7 | notified c1: Closures is live
\`\`\`

Callers now have one method to call and cannot get the order wrong. The subsystem objects are still available for the rare caller that needs something unusual; a facade simplifies, it does not forbid.

## Telling them apart

| | Adapter | Facade |
|---|---|---|
| Problem | Interface does not match | Too many steps or objects |
| Wraps | Usually one object | Several objects |
| Result | The interface clients already expect | A new, simpler interface |

## When not to use them

- **You own both sides.** If the "awkward" interface is your own code, change it instead of wrapping it.
- **Leaky adapters.** An adapter that returns the provider's raw objects in some cases has not adapted anything; the foreign shape will spread.
- **Facades that grow into God objects.** A facade should coordinate, not absorb business rules. If it starts deciding prices or permissions, those rules belong elsewhere.
- **Wrapping for its own sake.** A thin wrapper around a well-designed library that you have no plans to replace is just one more file to read.

## Testing at the seam

Both patterns create a natural seam for tests. Code that depends on the adapter's \`quote\` shape can be tested with a fake provider written in two lines, with no network and no carrier account. The adapter itself deserves a small set of focused tests that feed it the responses the carrier documents, including the awkward ones: a missing zone, a price string with an unexpected format, an error status. Those tests are where you record what you learned about the external system, and they fail loudly when a new version of the client library changes its behaviour.

A facade is tested the same way: give it fakes for each subsystem object, call the single public method and check that each fake was called in the right order with the right values. Keep these tests few. Their job is to prove the coordination, not to re-test every subsystem through the facade.

## Common mistakes

- **Converting data in one direction only.** If the app also *sends* data to the provider, the adapter must translate both ways, or the foreign format leaks back in through arguments.
- **Swallowing errors.** Turning a failure flag into \`null\` instead of an exception hides problems; translate errors into the style the rest of your code already handles.
- **One adapter per call site.** Several slightly different adapters for the same provider defeat the purpose. Create one and share it.`,
          keyTerms: [
            { term: "Adapter", definition: "A wrapper that converts one object's interface into the interface its clients expect." },
            { term: "Facade", definition: "A single, simpler entry point that coordinates several objects in a subsystem." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Adapt a legacy weather station",
            prompt: `An old weather station client returns readings as a string such as \`"T=0712;H=45"\`, where \`T\` is the temperature in **tenths of a degree Fahrenheit** and \`H\` is the relative humidity in percent. If the sensor is offline it returns \`"ERR"\`.

Write a class \`StationAdapter\` that takes the legacy client in its constructor and offers \`current()\`, returning \`{ celsius, humidity }\`:

- \`celsius\` is rounded to one decimal place (use \`Math.round(c * 10) / 10\`); Celsius is \`(F - 32) * 5 / 9\`.
- \`humidity\` is a number.
- If the client returns \`"ERR"\`, throw an \`Error\`.`,
            starter: `class StationAdapter {
  constructor(client) {
    this.client = client;
  }
  current() {
    const raw = this.client.getReading();
    return { celsius: raw, humidity: raw };
  }
}`,
            solution: `class StationAdapter {
  constructor(client) {
    this.client = client;
  }
  current() {
    const raw = this.client.getReading();
    if (raw === "ERR") throw new Error("weather station offline");
    const fields = Object.fromEntries(raw.split(";").map((part) => part.split("=")));
    const fahrenheit = Number(fields.T) / 10;
    const celsius = Math.round(((fahrenheit - 32) * 5 / 9) * 10) / 10;
    return { celsius, humidity: Number(fields.H) };
  }
}`,
            tests: [
              { name: "converts 71.2 F to 21.8 C", check: "new StationAdapter({ getReading: () => 'T=0712;H=45' }).current().celsius === 21.8" },
              { name: "humidity is a number", check: "new StationAdapter({ getReading: () => 'T=0320;H=80' }).current().humidity === 80" },
              { name: "freezing point is 0 C", check: "new StationAdapter({ getReading: () => 'T=0320;H=80' }).current().celsius === 0" },
              { name: "offline sensor throws", check: "(() => { try { new StationAdapter({ getReading: () => 'ERR' }).current(); return false; } catch (e) { return true; } })()" },
            ],
            hints: ["Split on ';' and then on '=' to get the fields.", "Divide T by 10 before converting to Celsius."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your app sends SMS through an interface `send(to, text)`. A new provider's library offers `dispatchMessage({ msisdn, body, opts })` and returns `{ status: \"REJECTED\" }` instead of throwing.",
              prompt: "Which approach keeps the rest of the app unchanged?",
              options: [
                "A facade that also coordinates the user and billing services",
                "An adapter offering send(to, text) that throws on REJECTED",
                "Changing every caller to use dispatchMessage and to check status",
                "A subclass of the provider's client that overrides dispatchMessage",
              ],
              answer: 1,
              feedback: [
                "A facade simplifies a multi-object subsystem; here one object simply has the wrong interface.",
                "Correct. The adapter translates both the call shape and the error style into what the app already expects.",
                "That spreads the provider's interface through the whole code base, which makes switching providers expensive.",
                "Subclassing still exposes the provider's interface and couples you to its implementation.",
              ],
              explain: "When one object's interface does not match what your code expects, adapt it in one place, including how it reports errors.",
            },
            {
              type: "single",
              prompt: "A `CheckoutFacade` started as `placeOrder()` coordinating cart, payment and email. It now also calculates discounts, checks stock rules and decides loyalty points. What has gone wrong?",
              options: [
                "Facades must only ever wrap exactly one object",
                "It should have been written as an adapter instead",
                "It is turning into a God object full of business rules",
                "Nothing; facades are the right place for all checkout logic",
              ],
              answer: 2,
              feedback: [
                "Facades usually coordinate several objects; that part is fine.",
                "There is no interface mismatch to adapt, so an adapter would not help.",
                "Correct. A facade should sequence calls, while rules like discounts and stock belong in the objects that own that knowledge.",
                "Putting every rule in one coordinator makes it the class everyone edits and nobody understands.",
              ],
              explain: "Keep facades thin: they coordinate. When they start owning rules, move the rules to the objects responsible for them.",
            },
          ],
          takeaways: [
            "An adapter converts an interface, including units, data formats and error style, in one place.",
            "A facade gives a multi-step subsystem one simple entry point without hiding it completely.",
            "Do not wrap code you own and can change; change it directly.",
          ],
        },
        {
          id: "decorator-and-proxy",
          title: "Decorator and Proxy",
          objectives: [
            "Add caching, logging or timing to an object without editing it, using a decorator",
            "Use a proxy to control access to an object or delay creating it",
            "Predict how the order of stacked decorators changes behaviour",
          ],
          body: `## The problem: cross-cutting features

A currency service converts amounts using exchange rates. Over a few months, people ask for logging of every conversion, caching of repeated lookups, and timing so slow calls show up in the logs. If you edit the service for each request, a class about exchange rates fills up with code about logs and caches. If you subclass, you get \`LoggedRates\`, \`CachedRates\`, \`CachedLoggedRates\` and \`TimedCachedLoggedRates\`: one class for every combination.

Features like these are called **cross-cutting concerns**: they apply to many objects but are not part of any one object's job.

## Decorator

A **Decorator** wraps an object, offers the *same interface*, and adds behaviour before or after forwarding each call. Because a decorator looks exactly like the object it wraps, you can wrap a decorator in another decorator and choose the combination when you wire the objects together.

\`\`\`text
  caller
    |
    v
 +-----------+    +-----------+    +-----------+
 | withLog   |--->| withCache |--->|   rates   |
 +-----------+    +-----------+    +-----------+
  same interface   same interface   real work
\`\`\`

In JavaScript, decorators are often plain higher-order functions:

\`\`\`javascript
const rates = {
  calls: 0,
  rate(from, to) {
    this.calls += 1;
    return { "EUR>JPY": 160, "EUR>USD": 1.1 }[from + ">" + to];
  },
};

function withCache(service) {
  const cache = new Map();
  return {
    rate(from, to) {
      const key = from + ">" + to;
      if (!cache.has(key)) cache.set(key, service.rate(from, to));
      return cache.get(key);
    },
  };
}

function withLog(service, log) {
  return {
    rate(from, to) {
      const result = service.rate(from, to);
      log.push(from + "->" + to + " = " + result);
      return result;
    },
  };
}

const log = [];
const decorated = withLog(withCache(rates), log);
decorated.rate("EUR", "JPY");
decorated.rate("EUR", "JPY");
console.log(rates.calls, log.length);
// Output:
// 1 2
\`\`\`

The real service ran once; the logger saw both calls because it sits *outside* the cache. Swap the order to \`withCache(withLog(rates, log))\` and the second call never reaches the logger, so the log has one entry. Neither order is wrong, but they mean different things: "log every request" versus "log every real lookup". Decide deliberately and write the order down where the objects are wired.

## Proxy

A **Proxy** also has the same interface as the object it stands in for, but its purpose is to **control access** rather than to add features. Common kinds:

- **Protection proxy:** checks permissions before forwarding.
- **Virtual proxy:** delays creating an expensive object until it is first used.
- **Remote proxy:** makes an object on another machine look local (an API client is one).

\`\`\`javascript
function lazyReport(load) {
  let real = null;
  return {
    pageCount() {
      if (!real) real = load(); // created on first use only
      return real.pageCount();
    },
  };
}

function guarded(report, user) {
  return {
    pageCount() {
      if (!user.roles.includes("finance")) throw new Error("forbidden");
      return report.pageCount();
    },
  };
}

let loads = 0;
const report = guarded(lazyReport(() => { loads += 1; return { pageCount: () => 42 }; }), { roles: ["finance"] });
console.log(loads);
console.log(report.pageCount(), report.pageCount(), loads);
// Output:
// 0
// 42 42 1
\`\`\`

The structure is nearly identical to a decorator; the *intent* differs. That is common with patterns: the names describe the reason for the code, which helps reviewers more than the shape does.

JavaScript also has a built-in \`Proxy\` object that intercepts property access on any object. It is powerful for libraries, but hand-written wrappers like the ones above are easier to read and debug in application code.

The \`@decorator\` syntax you may meet in TypeScript is also a separate thing. It changes a class or its members when the class is defined, while the Decorator pattern wraps an object at run time.

## Trade-offs and when not to use them

- **Identity changes.** A wrapped object is a different object, so \`instanceof\` checks and \`===\` comparisons against the original fail.
- **Interface drift.** A decorator must forward *every* method callers use. If the inner object gains a method, every decorator must gain it too, or callers break.
- **Hidden behaviour.** Five stacked wrappers make "what happens when I call this?" hard to answer. Keep stacks short and build them in one visible place.
- **One fixed combination.** If you only ever need caching, put the cache where it is needed. Decorators pay off when combinations vary between contexts, such as caching in production and logging in development.
- **Caches need rules.** A cache without a size limit or expiry policy is a memory leak with good intentions.

## Common mistakes

- **Decorating something that changes underneath.** A cache in front of data that other code updates will serve stale answers. Either invalidate the cache when the data changes or keep caching to values that never change, such as yesterday's exchange rates.
- **Forgetting the return value.** A logging wrapper that calls the inner method but does not return its result quietly turns every answer into \`undefined\`.
- **Mixing patterns in one wrapper.** A single wrapper that logs, caches *and* checks permissions is three decorators in one; split it so each piece can be reused, ordered and tested on its own.`,
          keyTerms: [
            { term: "Decorator", definition: "A wrapper with the same interface as the wrapped object that adds behaviour before or after forwarding calls." },
            { term: "Proxy", definition: "A stand-in with the same interface as another object that controls access to it, for example by checking permissions or loading it lazily." },
            { term: "Cross-cutting concern", definition: "A feature such as logging, caching or access control that applies to many objects but is not the main job of any of them." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Cache and log a shop service",
            prompt: `A shop service has two methods: \`price(sku)\` returns a price in cents and \`stock(sku)\` returns how many are left. Write three functions. Each returns an object with the same two methods.

- \`withCache(service)\` remembers each price after the first lookup. Stock changes all the time, so it always asks the service for stock.
- \`withLog(service, log)\` forwards each call, pushes \`"price mug"\` or \`"stock mug"\` (the method name and the SKU) onto the \`log\` array, and returns the result.
- \`logEveryRequest(service, log)\` stacks both decorators in the order that logs **every** price request, including those answered from the cache.`,
            starter: `function withCache(service) {
  return {
    price(sku) { return service.price(sku); },
  };
}

function withLog(service, log) {
  return {
    price(sku) { service.price(sku); },
  };
}

function logEveryRequest(service, log) {
  return service;
}`,
            solution: `function withCache(service) {
  const cache = new Map();
  return {
    price(sku) {
      if (!cache.has(sku)) cache.set(sku, service.price(sku));
      return cache.get(sku);
    },
    stock(sku) { return service.stock(sku); },
  };
}

function withLog(service, log) {
  return {
    price(sku) {
      const result = service.price(sku);
      log.push("price " + sku);
      return result;
    },
    stock(sku) {
      const result = service.stock(sku);
      log.push("stock " + sku);
      return result;
    },
  };
}

function logEveryRequest(service, log) {
  return withLog(withCache(service), log);
}`,
            tests: [
              { name: "withCache looks up each price once", check: "(() => { let calls = 0; const s = withCache({ price: (sku) => { calls += 1; return sku.length * 100; }, stock: () => 1 }); return s.price('mug') === 300 && s.price('mug') === 300 && s.price('lamp') === 400 && calls === 2; })()" },
              { name: "withCache remembers a price of 0", check: "(() => { let calls = 0; const s = withCache({ price: () => { calls += 1; return 0; }, stock: () => 1 }); return s.price('leaflet') === 0 && s.price('leaflet') === 0 && calls === 1; })()" },
              { name: "each wrapped service has its own cache", check: "(() => { const a = withCache({ price: () => 100, stock: () => 1 }); const b = withCache({ price: () => 200, stock: () => 1 }); return a.price('mug') === 100 && b.price('mug') === 200; })()" },
              { name: "withCache never caches stock", check: "(() => { let left = 5; const s = withCache({ price: () => 1, stock: () => left-- }); return s.stock('mug') === 5 && s.stock('mug') === 4; })()" },
              { name: "withLog records each call and returns its result", check: "(() => { const log = []; const s = withLog({ price: () => 300, stock: () => 7 }, log); return s.price('mug') === 300 && s.stock('mug') === 7 && log.join() === 'price mug,stock mug'; })()" },
              { name: "logEveryRequest logs requests answered from the cache", check: "(() => { let calls = 0; const log = []; const s = logEveryRequest({ price: () => { calls += 1; return 300; }, stock: () => 7 }, log); s.price('mug'); s.price('mug'); return calls === 1 && log.join() === 'price mug,price mug'; })()" },
            ],
            hints: ["Create the Map inside withCache but outside the returned object, and use has() so that a price of 0 still counts as cached.", "The outermost decorator sees every call. A call answered by the cache never reaches anything inside it."],
          },
          check: [
            {
              type: "single",
              prompt: "What distinguishes a Proxy from a Decorator when both wrap an object with the same interface?",
              options: [
                "A proxy must use JavaScript's built-in Proxy object",
                "A decorator can only wrap functions, never objects",
                "The intent: a proxy controls access, a decorator adds behaviour",
                "A proxy changes the interface, a decorator keeps it the same",
              ],
              answer: 2,
              feedback: [
                "Hand-written wrapper objects are proxies too; the built-in Proxy is one way to implement them.",
                "Decorators can wrap objects or functions.",
                "Correct. The shapes are often identical, and the pattern name communicates the reason for the wrapper.",
                "Both keep the interface; changing it would make the wrapper an adapter.",
              ],
              explain: "Proxy and Decorator share a structure. Their names tell readers whether the wrapper is about access or about added features.",
            },
            {
              type: "multi",
              prompt: "A `withRetry` decorator wraps an inventory client that has `reserve()` and `release()`. Which are real risks of this design? Select all that apply.",
              options: [
                "If the decorator forwards only reserve(), callers of release() break",
                "Code that checks client instanceof InventoryClient now fails",
                "A retry decorator cannot be combined with a caching decorator",
                "Retrying reserve() could reserve twice if the first call actually succeeded",
                "The inner client can no longer be tested on its own",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. A decorator must forward every method callers rely on.",
                "Correct. The wrapper is a different object, so identity and instanceof checks against the inner class fail.",
                "Decorators with the same interface stack freely; that is their main advantage.",
                "Correct. Retrying an action with side effects is only safe if the action is idempotent.",
                "The inner client is unchanged and can still be tested directly.",
              ],
              explain: "Decorators must cover the whole interface, they change object identity, and behaviour they add (like retries) must suit the wrapped operation.",
            },
          ],
          takeaways: [
            "Decorators add cross-cutting behaviour by wrapping an object with the same interface.",
            "Stacking order changes meaning, so build decorator stacks in one visible place.",
            "A proxy controls access (permissions, lazy loading, remote calls) with the same structure.",
          ],
        },
        {
          id: "composite",
          title: "Composite: treating trees uniformly",
          objectives: [
            "Recognise problems whose data forms a part–whole tree",
            "Implement leaves and containers that share one interface",
            "Decide when a recursive function over plain data is enough",
          ],
          body: `## The problem: type checks at every level

A cloud-storage dashboard shows how much space each folder uses. Folders hold files and other folders, to any depth. A first attempt walks the tree with type checks:

\`\`\`javascript
function sizeOf(item) {
  if (item.type === "file") return item.bytes;
  if (item.type === "folder") return item.children.reduce((sum, c) => sum + sizeOf(c), 0);
  throw new Error("unknown type " + item.type);
}
const tree = { type: "folder", children: [{ type: "file", bytes: 300 }, { type: "folder", children: [{ type: "file", bytes: 700 }] }] };
console.log(sizeOf(tree));
// Output:
// 1000
\`\`\`

For one operation this is fine. But the dashboard also needs "count files", "render the tree", "find files larger than 1 MB" and "list shared items". Each is another function with the same \`if (type === ...)\` ladder. Then the product adds *shortcuts*, which count as zero bytes, and you must find every ladder and add a branch.

## Composite

The **Composite** pattern gives leaves (single items) and containers (groups of items) the **same interface**. A container implements each operation by asking its children and combining the answers. Client code calls \`size()\` on whatever it has and never checks what kind of node it is.

\`\`\`text
              +-----------------------+
              |  Node (interface)     |
              |  size(), print(depth) |
              +-----------------------+
                ^          ^        ^
                |          |        |
          +--------+ +----------+ +--------+
          |  File  | | Shortcut | | Folder |<>----+
          +--------+ +----------+ +--------+      |
                                     children: Node[]
\`\`\`

The diamond on \`Folder\` means a folder *contains* nodes, and since a folder is itself a node, folders can nest to any depth.

## Worked example

\`\`\`javascript
class File {
  constructor(name, bytes) { this.name = name; this.bytes = bytes; }
  size() { return this.bytes; }
  print(depth = 0) { return ["  ".repeat(depth) + this.name + " (" + this.bytes + ")"]; }
}

class Shortcut {
  constructor(name, target) { this.name = name; this.target = target; }
  size() { return 0; } // a shortcut takes no space of its own
  print(depth = 0) { return ["  ".repeat(depth) + this.name + " -> " + this.target.name]; }
}

class Folder {
  #children = [];
  constructor(name) { this.name = name; }
  add(...nodes) { this.#children.push(...nodes); return this; }
  size() { return this.#children.reduce((sum, child) => sum + child.size(), 0); }
  print(depth = 0) {
    const lines = ["  ".repeat(depth) + this.name + "/ (" + this.size() + ")"];
    for (const child of this.#children) lines.push(...child.print(depth + 1));
    return lines;
  }
}

const thesis = new File("thesis.pdf", 4200);
const root = new Folder("home").add(
  new Folder("study").add(thesis, new File("notes.md", 300)),
  new Folder("desktop").add(new Shortcut("thesis-link", thesis)),
);
console.log(root.print().join("\\n"));
// Output:
// home/ (4500)
//   study/ (4500)
//     thesis.pdf (4200)
//     notes.md (300)
//   desktop/ (0)
//     thesis-link -> thesis.pdf
\`\`\`

Adding \`Shortcut\` required **no changes** to \`Folder\` or to any client. Each node type knows how to answer each question about itself, which is polymorphism doing the work that the type ladder did before.

## Design decisions you must make

- **Where do child-adding methods live?** Only containers can hold children. Putting \`add\` on the shared interface lets clients treat everything uniformly but forces \`File.add\` to throw. Keeping it on \`Folder\` only, as above, is safer and usually clearer.
- **Cycles.** If a folder can be added inside its own descendant, \`size()\` recurses until the stack overflows. Either reject such additions in \`add\`, as shown below, or guarantee the data cannot contain cycles.
- **Depth.** Recursion depth equals tree depth. File systems and menus are shallow enough; machine-generated trees thousands of levels deep may need an explicit stack.
- **Caching.** Recomputing \`size()\` on every render walks the whole tree. That is fine for hundreds of nodes; for very large trees, cache totals and invalidate them on change.

## Rejecting cycles

The worked example leaves out the cycle check to stay short. Here is the check on its own. Before adding a node, the folder asks whether that node is the folder itself or already contains it:

\`\`\`javascript
class Folder {
  #children = [];
  constructor(name) { this.name = name; }
  contains(node) {
    return this.#children.some((child) => child === node || child.contains?.(node));
  }
  add(node) {
    if (node === this || node.contains?.(this)) {
      throw new Error("cannot put " + node.name + " inside itself");
    }
    this.#children.push(node);
    return this;
  }
}

const year = new Folder("2026");
const projects = new Folder("projects").add(new Folder("clients").add(year));
try {
  year.add(projects);
} catch (e) {
  console.log(e.message);
}
// Output:
// cannot put projects inside itself
\`\`\`

\`contains\` searches at every depth, so the check catches a folder dropped several levels down. The \`?.\` lets leaves such as \`File\` leave the method out. The check runs before the push, so a rejected call changes nothing.

## When not to use it

If the tree is plain data that arrives as JSON, is rendered once and has two or three operations, a recursive function like \`sizeOf\` above is simpler than turning every node into a class instance. Composite pays off when the tree lives for a while, supports many operations and is likely to gain new node types. In the capstone you will use it for nested groups of shapes on a canvas, where all three are true.

## Where you already meet it

Composite is everywhere once you know its shape. A user interface is a tree of components, where a panel lays out its children and a button lays out only itself. A navigation menu holds links and submenus. An organisation chart holds people and teams. A pricing engine can treat a bundle of products as one product whose price is the sum of its parts minus a discount. Arithmetic expressions form a tree too: a number is a leaf, and an addition node evaluates its two children and adds the results.

In each case the question to ask is the same: can a group be used anywhere a single item can? If the answer is yes, a shared interface removes type checks from every client.

## Common mistakes

- **Leaking the children array.** Returning the internal array lets callers add nodes that bypass checks such as cycle detection. Offer \`add\` and a read-only view instead.
- **Clients that still check types.** If code outside the tree keeps asking \`instanceof Folder\`, an operation is missing from the shared interface.
- **Parent pointers kept in two places.** If nodes store their parent, update it in exactly one method, or moves will leave nodes claiming two parents.`,
          keyTerms: [
            { term: "Composite", definition: "A pattern in which leaves and containers share one interface, so clients treat single items and groups the same way." },
            { term: "Leaf", definition: "A node in a composite tree with no children, such as a single file." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Price a gift hamper",
            prompt: `A gift shop sells hampers: boxes that contain items and smaller boxes. Write two classes with the same interface:

- \`Item(name, cents)\` with \`total()\` returning its price and \`count()\` returning 1.
- \`Box(name, wrappingCents)\` with \`add(...nodes)\` (returns the box, so calls can chain), \`total()\` returning its wrapping cost plus the totals of everything inside, and \`count()\` returning the number of **items** inside at any depth (boxes themselves are not counted).`,
            starter: `class Item {
  constructor(name, cents) {
    this.name = name;
    this.cents = cents;
  }
  total() {
    return this.cents;
  }
}

class Box {
  #children = [];
  constructor(name, wrappingCents) {
    this.name = name;
    this.wrappingCents = wrappingCents;
  }
  add(...nodes) {
    this.#children.push(...nodes);
  }
  total() {
    return this.wrappingCents;
  }
}`,
            solution: `class Item {
  constructor(name, cents) {
    this.name = name;
    this.cents = cents;
  }
  total() {
    return this.cents;
  }
  count() {
    return 1;
  }
}

class Box {
  #children = [];
  constructor(name, wrappingCents) {
    this.name = name;
    this.wrappingCents = wrappingCents;
  }
  add(...nodes) {
    this.#children.push(...nodes);
    return this;
  }
  total() {
    return this.#children.reduce((sum, c) => sum + c.total(), this.wrappingCents);
  }
  count() {
    return this.#children.reduce((sum, c) => sum + c.count(), 0);
  }
}`,
            tests: [
              { name: "a single item", check: "new Item('tea', 450).total() === 450 && new Item('tea', 450).count() === 1" },
              { name: "add chains", check: "(() => { const b = new Box('b', 100); return b.add(new Item('x', 1)) === b; })()" },
              { name: "nested totals include wrapping", check: "new Box('big', 200).add(new Item('jam', 600), new Box('small', 50).add(new Item('tea', 450), new Item('honey', 700))).total() === 2000" },
              { name: "counts items at any depth", check: "new Box('big', 200).add(new Item('jam', 600), new Box('small', 50).add(new Item('tea', 450), new Item('honey', 700))).count() === 3" },
            ],
            hints: ["A box's total starts from its own wrapping cost.", "Ask each child for its total() or count() rather than checking its type."],
          },
          check: [
            {
              type: "single",
              prompt: "In a Composite, why does adding a new leaf type (such as `Shortcut`) not require changes to `Folder`?",
              options: [
                "Folder uses instanceof to detect each new node type",
                "Folder stores children as plain JSON objects",
                "Folder only calls the shared interface methods on its children",
                "JavaScript adds missing methods to classes automatically",
              ],
              answer: 2,
              feedback: [
                "If Folder used instanceof, every new type would need a new branch in Folder.",
                "Storing plain data would bring the type checks back.",
                "Correct. Folder asks each child for size() or print() and does not care which class answers.",
                "JavaScript does nothing of the kind; each class must define the interface methods.",
              ],
              explain: "Composite relies on polymorphism: containers delegate to children through a shared interface.",
            },
            {
              type: "scenario",
              scenario: "An API returns a product-category tree as JSON. The page renders it once as a nested list. There are no other operations on the tree.",
              prompt: "What is the simplest good design?",
              options: [
                "A recursive render function over the plain JSON data",
                "Category and Subcategory classes implementing a composite interface",
                "A Visitor pattern so new operations can be added later",
                "A builder that converts the JSON into frozen objects first",
              ],
              answer: 0,
              feedback: [
                "Correct. One operation over short-lived plain data does not need classes.",
                "Composite pays off for long-lived trees with many operations; here it adds conversion code for one render.",
                "Adding machinery for operations that do not exist yet is speculative generality.",
                "Freezing and rebuilding the data adds work with no benefit for a single render.",
              ],
              explain: "Choose Composite when the tree is long-lived, has several operations and may gain node types. Otherwise recursion over plain data is enough.",
            },
          ],
          takeaways: [
            "Composite lets clients treat single items and groups identically through one interface.",
            "New node types plug in without changing containers or clients.",
            "Guard against cycles, and use plain recursion for short-lived data with one or two operations.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Onboarding a new employee requires calls to the HR system, the identity provider, the laptop-ordering service and the chat workspace, always in the same order. Each system already has a clean interface.",
            prompt: "Which pattern fits this need best?",
            options: [
              "Adapter, wrapping each system in its own class",
              "Facade, exposing one onboard(employee) operation",
              "Decorator, adding onboarding behaviour to the HR client",
              "Composite, treating the four systems as one tree",
            ],
            answer: 1,
            feedback: [
              "Adapters fix mismatched interfaces, but these interfaces are already clean.",
              "Correct. A facade coordinates a fixed sequence across several objects behind one simple call.",
              "Decorators add behaviour around one object's existing methods; they do not coordinate several systems.",
              "There is no part–whole tree here, just a sequence of steps.",
            ],
            explain: "Facade simplifies a multi-step, multi-object workflow; Adapter is for interface mismatches.",
          },
          {
            type: "debug",
            prompt: "This logging decorator breaks every caller that uses the result. Click the faulty line.",
            language: "javascript",
            code: `function withLog(fn, log) {
  return function (...args) {
    log.push(fn.name + "(" + args.join(",") + ")");
    fn(...args);
  };
}
const add = (a, b) => a + b;
const log = [];
const loggedAdd = withLog(add, log);
console.log(loggedAdd(2, 3), log);`,
            answerLine: 4,
            fix: "return fn(...args);",
            explain: "A decorator must keep the wrapped function's contract, including its return value. Without return, every call yields undefined.",
          },
          {
            type: "multi",
            prompt: "Which of these are proxies rather than decorators? Select all that apply.",
            options: [
              "A wrapper that loads a large PDF only when its first page is requested",
              "A wrapper that adds timing measurements to every database query",
              "A wrapper that refuses deleteUser() unless the caller is an admin",
              "A wrapper that logs every search query for the product team to study",
              "A local object whose methods send requests to a server and return the replies",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. This is a virtual proxy: it controls when the real object is created.",
              "Timing adds a feature around each call, which is the decorator's job.",
              "Correct. A protection proxy controls who may access the object.",
              "Logging is an added cross-cutting behaviour, so this is a decorator.",
              "Correct. A remote proxy makes an object elsewhere look local.",
            ],
            explain: "Proxies control access (lazy creation, permissions, remote location); decorators add behaviour.",
          },
          {
            type: "single",
            prompt: "A `Folder` composite lets users drag folders into other folders. One user drags \"Projects\" into its own subfolder \"Projects/2026\". What happens next time `size()` runs, unless the code guards against it?",
            options: [
              "size() returns 0 for the moved folder",
              "size() counts every file exactly twice",
              "size() recurses until the stack overflows",
              "size() skips the moved folder silently",
            ],
            answer: 2,
            feedback: [
              "Nothing in the recursion would produce 0; it keeps descending.",
              "It does not stop after two passes; the cycle has no end.",
              "Correct. The tree now contains a cycle, so the recursion never reaches a leaf-only level.",
              "Composite code has no built-in cycle detection to skip anything.",
            ],
            explain: "Composite recursion assumes a tree. Reject additions that would create a cycle.",
          },
          {
            type: "fill",
            prompt: "Logging, caching and access control apply to many objects without being the main job of any of them. Such features are called cross-____ concerns.",
            accept: ["cutting", "cutting concerns"],
            explain: "Cross-cutting concerns are a natural fit for decorators and proxies.",
          },
          {
            type: "short",
            prompt: "Your team wraps a well-designed, widely used date library in a `DateAdapter` with the same methods, \"in case we switch libraries\". Nobody plans to switch. Give a short code-review comment on this design.",
            modelAnswer: "The adapter does not convert anything: the library already has the interface we want, and there is no plan to replace it. It adds a file to read and maintain and must be updated whenever we use a new library function. I would remove it and call the library directly. If we ever switch, the calls are easy to find, and we can introduce an adapter then, when we know what the new library's interface looks like.",
            keyPoints: [
              "The adapter translates nothing, so it adds cost without solving an interface mismatch",
              "It must be extended for every new library function the team uses",
              "Wrapping for a hypothetical switch is speculative generality",
              "An adapter can be introduced later, when a real replacement exists",
            ],
          },
        ],
      },
    },
{
      id: "behavioural-patterns-1",
      title: "Behavioural patterns I",
      summary: "Vary algorithms with Strategy, broadcast changes with Observer, and turn actions into objects with Command for undo, redo and queues.",
      lessons: [
        {
          id: "strategy",
          title: "Strategy, and functions as strategies",
          objectives: [
            "Replace a growing conditional with interchangeable strategies",
            "Choose between strategies written as plain functions and strategies written as objects",
            "Recognise when a simple conditional is the better design",
          ],
          body: `## The problem: one function, many rules

A workshop-booking site prices tickets. It started with one rule and grew:

\`\`\`javascript
function price(booking) {
  const base = booking.seats * 4000; // cents
  if (booking.kind === "standard") return base;
  if (booking.kind === "member") return Math.round(base * 0.85);
  if (booking.kind === "group") return booking.seats >= 5 ? base - 5000 : base;
  if (booking.kind === "earlyBird") return booking.daysAhead >= 30 ? Math.round(base * 0.8) : base;
  throw new Error("unknown pricing " + booking.kind);
}
console.log(price({ kind: "group", seats: 6 }));
// Output:
// 19000
\`\`\`

Each new promotion edits this function, and every edit risks breaking the others. Testing "member pricing" means constructing bookings that pass through the whole ladder. Marketing also wants to run *two* promotions in different regions at the same time, which a single hard-coded ladder cannot do.

## Strategy

The **Strategy** pattern defines a family of interchangeable algorithms behind one interface, and lets the code that uses them (the *context*) be given whichever one it needs. The context depends on "something that can price a booking", not on any particular rule.

\`\`\`text
 +----------------+   uses    +---------------------+
 |    Checkout    |---------->| pricing(booking)    |
 | (the context)  |           | -> cents            |
 +----------------+           +---------------------+
                                ^       ^         ^
                                |       |         |
                         standard   member   earlyBird
\`\`\`

In languages without first-class functions, each strategy is a class implementing an interface. In JavaScript, a strategy is very often **just a function**:

\`\`\`javascript
const pricing = {
  standard: (b) => b.seats * 4000,
  member: (b) => Math.round(b.seats * 4000 * 0.85),
  group: (b) => b.seats * 4000 - (b.seats >= 5 ? 5000 : 0),
  earlyBird: (b) => Math.round(b.seats * 4000 * (b.daysAhead >= 30 ? 0.8 : 1)),
};

class Checkout {
  constructor(priceRule) { this.priceRule = priceRule; }
  total(booking) { return this.priceRule(booking); }
}

const ukCheckout = new Checkout(pricing.member);
const promoCheckout = new Checkout(pricing.earlyBird);
const booking = { seats: 2, daysAhead: 45 };
console.log(ukCheckout.total(booking), promoCheckout.total(booking));
// Output:
// 6800 6400
\`\`\`

Two checkouts with different rules now run side by side. Each rule is a one-line function that can be tested by calling it directly. A new promotion is a new entry, and \`Checkout\` never changes, which is the open–closed principle from Module 1.

Python treats functions the same way, so the idea carries over unchanged:

\`\`\`python
def standard(seats): return seats * 4000
def member(seats): return round(seats * 4000 * 0.85)

def total(seats, rule=standard):
    return rule(seats)

print(total(3), total(3, member))
# Output:
# 12000 10200
\`\`\`

## Functions or objects?

Use a **function** when the strategy is one operation with no configuration. Use an **object** (or a function that returns one) when a strategy needs several related methods or its own settings. An export strategy, for example, might need \`fileExtension\`, \`mimeType\` and \`render(doc)\` together; scattering those across three separate function tables invites mismatches.

A closure gives you configuration without a class:

\`\`\`javascript
const percentOff = (percent) => (b) => Math.round(b.seats * 4000 * (1 - percent / 100));
const blackFriday = percentOff(30);
console.log(blackFriday({ seats: 1 }));
// Output:
// 2800
\`\`\`

## The choice still has to happen somewhere

Strategy does not make the decision disappear; it moves it. Something must still pick \`pricing.member\` for members. Ideally that happens once, at the edge of the program: in the composition root, in configuration, or through a registry lookup as in Module 2. If the selection code ends up being the same \`if\` ladder you started with, copied next to each call, nothing has been gained.

## When not to use it

- **Two branches that never change.** \`isMember ? 0.85 : 1\` is clearer than a strategy table.
- **Strategies that need everything.** If each strategy needs access to most of the context's internals, the "family of algorithms" is really one algorithm, and splitting it just spreads it out.
- **Variation that depends on state changing over time.** If behaviour changes as an object moves through stages, you want the State pattern (Module 5), which looks similar but is driven by the object itself.

## Testing strategies

Strategies are among the easiest code to test, which is part of their value. Each pricing rule is a pure function of a booking, so its tests are a short table of inputs and expected totals with no setup. The context gets its own small test that uses a fake strategy, such as \`() => 123\`, to prove it calls whatever rule it was given and uses the answer correctly. Compare that with the original ladder, where every test of the early-bird rule had to know that \`kind\` must be \`"earlyBird"\` and that no earlier branch would intercept it.

## Common mistakes

- **Strategies that reach back into the context** for half of their data. Pass what the algorithm needs as arguments instead, so it stays testable on its own.
- **A strategy per tiny difference.** If two rules differ only in a number, use one configurable strategy, like \`percentOff\`, rather than two near-copies.
- **Silent fallbacks.** Looking up an unknown strategy name and quietly using a default hides configuration mistakes; fail loudly, as the registry in Module 2 does.

Refactoring a long conditional into strategies step by step is closely related to the named refactoring "replace conditional with polymorphism", covered in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).`,
          keyTerms: [
            { term: "Strategy", definition: "One of a family of interchangeable algorithms behind a common interface, supplied to the code that uses it." },
            { term: "Context", definition: "In the Strategy pattern, the object that uses a strategy without knowing which one it has." },
            { term: "First-class function", definition: "A function that can be stored in variables, passed as an argument and returned, like any other value." },
          ],
          exercise: {
            type: "match",
            title: "How much Strategy do you need?",
            prompt: "Match each situation to the design that fits it best.",
            pairs: [
              ["Sorting a table by whichever column the user clicks", "Pass a comparison function"],
              ["Exporting a document where each format needs an extension, a MIME type and a render method", "Strategy objects with several methods"],
              ["Choosing one of eight shipping calculators from a country code in configuration", "A lookup table of strategies chosen once at start-up"],
              ["Showing \"Free\" when a price is zero and the amount otherwise", "A simple conditional"],
            ],
            explain: "A single operation is a function. Several related operations belong together in a strategy object. Many variants selected by data call for a lookup chosen once. A two-way choice that never grows is clearest as a plain conditional.",
          },
          check: [
            {
              type: "single",
              prompt: "After introducing pricing strategies, a developer finds `if (user.isMember) rule = pricing.member; else if (...)` copied into four controllers. What is the best next step?",
              options: [
                "Delete the strategies and restore the original switch",
                "Choose the rule once, at start-up or via one lookup function",
                "Add a fifth copy for the new admin controller",
                "Turn each strategy into a subclass of Checkout",
              ],
              answer: 1,
              feedback: [
                "The strategies themselves are fine; the problem is where the choice is made.",
                "Correct. Strategy moves the decision; it should then live in one place, not be repeated.",
                "Another copy makes the duplication worse.",
                "Subclassing changes the mechanism but still leaves four copies of the selection logic.",
              ],
              explain: "Strategy does not remove the choice of algorithm. Make that choice once, at the edge of the program.",
            },
            {
              type: "scenario",
              scenario: "A tax calculation has two branches, domestic and export. It has not changed in three years and no new branches are planned.",
              prompt: "Should you convert it to the Strategy pattern?",
              options: [
                "Yes: every conditional should become polymorphism eventually",
                "Yes, but only with one strategy class per branch and a factory",
                "No: a small, stable conditional is already clear",
                "No: Strategy only works for sorting and comparison functions",
              ],
              answer: 2,
              feedback: [
                "Polymorphism is a tool for growing variation, not a rule for all conditionals.",
                "A factory and two classes add more machinery than the problem needs.",
                "Correct. The pattern pays off when variants multiply or must run side by side.",
                "Strategy applies to any family of interchangeable algorithms, not only sorting.",
              ],
              explain: "Use Strategy when variation is growing or needs to be configurable. A small stable conditional is simpler.",
            },
          ],
          takeaways: [
            "Strategy turns each variant of an algorithm into a separate, swappable unit.",
            "In JavaScript a strategy is often a plain function; use objects when it needs several methods.",
            "Strategy moves the decision about which algorithm to use; make that decision once.",
          ],
        },
        {
          id: "observer",
          title: "Observer and event emitters",
          objectives: [
            "Decouple the source of a change from the code that reacts to it",
            "Implement an event emitter whose subscriptions can be removed",
            "Avoid the common Observer failures: leaks, ordering assumptions and listener errors",
          ],
          body: `## The problem: a subject that knows too much

A note-taking editor must do several things whenever the document changes: save a draft, update the word count, refresh the outline sidebar and send the change to collaborators. The first version calls each of them directly:

\`\`\`javascript
const calls = [];
const autosave = { save: () => calls.push("save") };
const wordCount = { update: () => calls.push("count") };

class Editor {
  constructor() { this.text = ""; }
  type(chars) {
    this.text += chars;
    autosave.save(this.text);
    wordCount.update(this.text);
    // ...and the outline, and collaborators, and analytics
  }
}
new Editor().type("Hello");
console.log(calls.join(","));
// Output:
// save,count
\`\`\`

The editor now depends on every feature that cares about text, and every new feature edits \`Editor\`. You cannot even create an editor in a test without these collaborators existing.

## Observer

The **Observer** pattern reverses the dependency. The *subject* (the editor) keeps a list of *observers* and notifies them when something happens. It knows nothing about what they do. In JavaScript this is usually called an **event emitter**: objects subscribe with a function and the emitter calls each one.

\`\`\`text
 Editor           Emitter          autosave   wordCount
   |  emit(change)  |                  |          |
   |--------------->|  listener(change)|          |
   |                |----------------->|          |
   |                |  listener(change)           |
   |                |---------------------------->|
   |<---------------|                  |          |
\`\`\`

## Worked example

\`\`\`javascript
class Emitter {
  #listeners = new Map();
  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(fn);
    return () => this.#listeners.get(event).delete(fn); // unsubscribe
  }
  emit(event, data) {
    const errors = [];
    for (const fn of [...(this.#listeners.get(event) || [])]) {
      try { fn(data); } catch (e) { errors.push(e); }
    }
    return errors;
  }
}

class Editor {
  events = new Emitter();
  #text = "";
  type(chars) {
    this.#text += chars;
    const errors = this.events.emit("change", { text: this.#text });
    for (const e of errors) console.error(e); // report failures, do not hide them
  }
}

const editor = new Editor();
const seen = [];
const stopCounting = editor.events.on("change", (c) => seen.push("words:" + c.text.split(" ").length));
editor.events.on("change", (c) => seen.push("saved:" + c.text.length));
editor.type("Hello");
stopCounting();
editor.type(" world");
console.log(seen.join(" | "));
// Output:
// words:1 | saved:5 | saved:11
\`\`\`

The editor no longer imports autosave or word counting. Features attach themselves, and a test can create an \`Editor\` with no listeners at all.

## Three details that prevent real bugs

**1. Unsubscribing, and memory leaks.** \`on\` returns a function that removes the listener. This matters more than it looks. A listener closes over whatever it uses, often a whole panel or component. If the panel is closed but never unsubscribes, the emitter keeps a reference to the listener, which keeps the panel alive in memory and keeps it reacting to events it should ignore. Every \`on\` needs a matching cleanup, typically in a \`destroy\` or \`dispose\` method.

**2. Iterating over a copy.** \`emit\` loops over \`[...set]\`, a snapshot. If a listener unsubscribes itself, or subscribes a new listener, while the emitter is notifying, the snapshot keeps the current round predictable. The next \`emit\` sees the change. Without the copy, a \`Set\` would also run listeners added during the round and would not run ones removed before their turn. An array is worse: a listener that removes itself makes the loop skip the one after it:

\`\`\`javascript
const listeners = [];
function on(fn) {
  listeners.push(fn);
  return () => listeners.splice(listeners.indexOf(fn), 1);
}
const out = [];
const stopA = on((m) => { out.push("A" + m); stopA(); });
on((m) => out.push("B" + m));
on((m) => out.push("C" + m));
listeners.forEach((fn) => fn(1)); // no copy: B is skipped
listeners.forEach((fn) => fn(2));
console.log(out.join(" "));
// Output:
// A1 C1 B2 C2
\`\`\`

When A removes itself, B moves into index 0. The loop goes on to index 1, which is now C.

**3. One failing listener.** Without the \`try\`/\`catch\`, an exception in the word counter would stop autosave from running. Here errors are collected and returned, and \`Editor.type\` reports them. If the caller ignored the returned array, the failures would vanish silently. Whether to isolate or stop is a design decision; make it on purpose.

## Ordering

Listeners above run in the order they subscribed, because a \`Set\` preserves insertion order, and many emitters guarantee the same. Even so, do not let correctness depend on it. If autosave must run after a formatter has cleaned the text, make that dependency explicit: have the formatter emit its own \`formatted\` event, or call the two steps in sequence from one listener. Code that silently depends on subscription order breaks when someone moves an import.

## Trade-offs and when not to use it

- **Harder to follow.** "What happens when the text changes?" no longer has an answer you can read in one place. You must search for every \`on("change"\`.
- **Cascades.** A listener that emits another event, which triggers another listener, can produce loops or a flood of updates. Keep chains short and avoid emitting the same event from its own listener.
- **When there is exactly one reaction** that is part of the operation's meaning, such as "saving an invoice must also record it in the ledger", call it directly. Events are for reactions the subject should not need to know about.
- **Events as hidden commands.** If the subject emits an event and then *depends on* a listener having done something (for example, reading a value the listener was supposed to set), the coupling is still there, just harder to see. Events announce what happened; they should not be used to ask for work the subject needs.
- **Synchronous by design here.** The emitter in this lesson calls listeners immediately. Systems that deliver events later or across services add delivery and ordering problems of their own; those belong to the architecture of distributed systems, not to this pattern.`,
          keyTerms: [
            { term: "Observer", definition: "A pattern in which a subject notifies subscribed observers of changes without knowing what they do." },
            { term: "Event emitter", definition: "An object that lets listeners subscribe to named events and calls them when the event is emitted." },
            { term: "Lapsed listener", definition: "A listener that is never unsubscribed, keeping objects alive and reacting after it should have stopped." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a safe event emitter",
            prompt: `The starter \`Emitter\` delivers events, but listeners cannot unsubscribe and one failing listener stops the rest. Finish the class:

- \`on(event, fn)\` adds a listener and returns a function that removes it. Calling that function twice must do no harm.
- \`once(event, fn)\` adds a listener that runs only the first time the event is emitted.
- \`emit(event, data)\` calls every listener that was subscribed when \`emit\` started, even if a listener unsubscribes during the round.
- If a listener throws, \`emit\` still calls the others. It returns an array of the errors that were thrown, which is empty when nothing failed.`,
            starter: `class Emitter {
  #listeners = new Map();
  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    this.#listeners.get(event).push(fn);
  }
  emit(event, data) {
    (this.#listeners.get(event) ?? []).forEach((fn) => fn(data));
  }
}`,
            solution: `class Emitter {
  #listeners = new Map();
  on(event, fn) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(fn);
    return () => { this.#listeners.get(event).delete(fn); };
  }
  once(event, fn) {
    const stop = this.on(event, (data) => { stop(); fn(data); });
    return stop;
  }
  emit(event, data) {
    const errors = [];
    for (const fn of [...(this.#listeners.get(event) ?? [])]) {
      try {
        fn(data);
      } catch (e) {
        errors.push(e);
      }
    }
    return errors;
  }
}`,
            tests: [
              { name: "only listeners for that event receive the data", check: "(() => { const e = new Emitter(); const got = []; e.on('save', (d) => got.push('a' + d)); e.on('save', (d) => got.push('b' + d)); e.on('close', () => got.push('x')); const errors = e.emit('save', 1); return got.join() === 'a1,b1' && Array.isArray(errors) && errors.length === 0; })()" },
              { name: "unsubscribing twice removes only that listener", check: "(() => { const e = new Emitter(); const got = []; const stop = e.on('save', () => got.push('a')); e.on('save', () => got.push('b')); stop(); stop(); e.emit('save'); return got.join() === 'b'; })()" },
              { name: "a listener that removes itself does not make emit skip another", check: "(() => { const e = new Emitter(); const got = []; const stop = e.on('save', () => { got.push('a'); stop(); }); e.on('save', () => got.push('b')); e.on('save', () => got.push('c')); e.emit('save'); e.emit('save'); return got.join() === 'a,b,c,b,c'; })()" },
              { name: "a listener removed during the round still runs in that round", check: "(() => { const e = new Emitter(); const got = []; let stopB; e.on('save', () => { got.push('a'); stopB(); }); stopB = e.on('save', () => got.push('b')); e.emit('save'); e.emit('save'); return got.join() === 'a,b,a'; })()" },
              { name: "a failing listener is reported and does not stop the others", check: "(() => { const e = new Emitter(); const got = []; const boom = new Error('boom'); e.on('save', () => { throw boom; }); e.on('save', () => got.push('b')); const errors = e.emit('save'); return got.join() === 'b' && errors.length === 1 && errors[0] === boom; })()" },
              { name: "a once listener runs only for the first emit", check: "(() => { const e = new Emitter(); const got = []; e.once('save', (d) => got.push('a' + d)); e.on('save', (d) => got.push('b' + d)); e.emit('save', 1); e.emit('save', 2); return got.join() === 'a1,b1,b2'; })()" },
              { name: "an event with no listeners returns an empty array", check: "(() => { const r = new Emitter().emit('nothing'); return Array.isArray(r) && r.length === 0; })()" },
            ],
            hints: ["With an array, indexOf returns -1 the second time you unsubscribe, and splice(-1, 1) removes the last listener. A Set avoids that.", "Loop over a copy such as [...listeners], and put try/catch inside the loop, not around it.", "once can call on with a wrapper that first unsubscribes itself, then calls fn."],
          },
          check: [
            {
              type: "single",
              prompt: "A dashboard panel subscribes to `store.on(\"update\", render)` when it opens. When the panel is closed, its DOM is removed but nothing else happens. What problem follows?",
              options: [
                "The store throws an error when it tries to emit the next update",
                "The listener keeps the panel alive in memory and render still runs",
                "The panel is garbage-collected, and its listener is removed with it",
                "Nothing happens, as browsers unsubscribe removed elements for you",
              ],
              answer: 1,
              feedback: [
                "The store has no idea the panel closed, so it simply calls the listener as usual.",
                "Correct. This is a lapsed listener: the emitter's reference keeps the panel and its data reachable.",
                "The emitter still references the listener, which references the panel, so neither can be collected.",
                "Custom emitters know nothing about the DOM; only you can remove the subscription.",
              ],
              explain: "Every subscription needs a matching unsubscribe in the observer's cleanup, or it leaks.",
            },
            {
              type: "multi",
              prompt: "Which are good reasons to emit an event instead of calling a collaborator directly? Select all that apply.",
              options: [
                "Several optional features react to the change and the subject should not know them",
                "Plugins written by other teams need to react without editing the core",
                "Recording the ledger entry is an essential part of saving an invoice",
                "You want tests to create the subject with no collaborators attached",
                "Calling a function directly is considered old-fashioned",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. Observer removes the subject's dependency on each optional reaction.",
                "Correct. Subscribing lets outside code extend behaviour without changing the subject.",
                "If the reaction is part of the operation's meaning, call it directly so the flow is visible and guaranteed.",
                "Correct. With no listeners attached, the subject can be tested in isolation.",
                "Fashion is not a design reason; direct calls are easier to follow.",
              ],
              explain: "Events suit optional, decoupled reactions. Essential steps of an operation should stay explicit.",
            },
          ],
          takeaways: [
            "Observer lets a subject announce changes without depending on the code that reacts.",
            "Every subscription needs an unsubscribe, or listeners leak memory and keep running.",
            "Iterate over a snapshot, decide how listener errors are handled, and never rely on subscription order.",
          ],
        },
        {
          id: "command",
          title: "Command: undo, redo and queued jobs",
          objectives: [
            "Represent user actions as command objects with execute and undo",
            "Implement an undo/redo history with two stacks",
            "Use commands as data for queues, logs and retries",
          ],
          body: `## The problem: undo for everything

A simple whiteboard app lets users add sticky notes, move them and recolour them. Users ask for undo and redo. The first attempt saves a copy of the whole board before every action. It works, but the board holds hundreds of notes and images, so the memory use grows quickly, and the "copy everything" code has to know about every kind of data on the board.

The deeper problem is that actions are just method calls. Once \`board.move(note, 40, 10)\` has run, nothing remembers what happened or how to reverse it.

## Command

The **Command** pattern turns a request into an object. A command knows how to **execute** itself and, for undo, how to **undo** itself. Because it is an object, you can store it, put it in a list, log it, send it somewhere else or run it later.

\`\`\`text
 +---------+  run(cmd)  +---------------+
 | Toolbar |----------->|    History    |
 +---------+            +---------------+
                        | done: Cmd[]   |
                        | undone: Cmd[] |
                        +---------------+
                               |  execute() / undo()
                               v
               +---------------------------------+
               | Command                         |
               | execute()  undo()  label        |
               +---------------------------------+
                  ^                  ^
            +-----------+      +-------------+
            | MoveNote  |      | RecolorNote |
            +-----------+      +-------------+
\`\`\`

## Worked example

\`\`\`javascript
class MoveNote {
  constructor(note, dx, dy) { Object.assign(this, { note, dx, dy, label: "Move " + note.id }); }
  execute() {
    this.from = { x: this.note.x, y: this.note.y };
    this.note.x += this.dx;
    this.note.y += this.dy;
  }
  undo() { Object.assign(this.note, this.from); }
}

class RecolorNote {
  constructor(note, color) { Object.assign(this, { note, color, label: "Recolour " + note.id }); }
  execute() { this.previous = this.note.color; this.note.color = this.color; }
  undo() { this.note.color = this.previous; }
}

class History {
  #done = [];
  #undone = [];
  run(command) {
    command.execute();
    this.#done.push(command);
    this.#undone = []; // a new action invalidates the redo branch
  }
  undo() {
    const command = this.#done.pop();
    if (!command) return null;
    command.undo();
    this.#undone.push(command);
    return command.label;
  }
  redo() {
    const command = this.#undone.pop();
    if (!command) return null;
    command.execute();
    this.#done.push(command);
    return command.label;
  }
}

const note = { id: "n1", x: 0, y: 0, color: "yellow" };
const history = new History();
history.run(new MoveNote(note, 40, 10));
history.run(new RecolorNote(note, "pink"));
console.log(history.undo(), note.color);
console.log(history.undo(), note.x);
console.log(history.redo(), note.x, note.color);
// Output:
// Recolour n1 yellow
// Move n1 0
// Move n1 40 yellow
\`\`\`

Notice the details:

- \`RecolorNote\` captures the previous colour **when it executes**, not when it is created. If it captured it in the constructor, a command created early and run later would restore the wrong colour.
- \`MoveNote\` restores the saved position instead of subtracting the distance, because floating-point subtraction may not give back the exact old value: \`(0.1 + 0.2) - 0.2\` is not \`0.1\`.
- Running a new command **clears the redo stack**. After undoing two steps and then typing something new, "redo" would otherwise replay actions on top of a state they were never designed for.
- Each command stores only what it needs to reverse itself: a few numbers, not a copy of the board.
- The \`label\` gives you "Undo Move n1" menu text for free.

## Grouping commands into one undo step

Dragging a selection of five notes should undo in one step. A **composite command** holds several commands and offers the same \`execute\` and \`undo\`, so the history treats the group like any other command:

\`\`\`javascript
class CommandGroup {
  constructor(label, commands) { Object.assign(this, { label, commands }); }
  execute() { for (const c of this.commands) c.execute(); }
  undo() { for (const c of [...this.commands].reverse()) c.undo(); }
}

function recolor(note, color) {
  let previous;
  return {
    execute() { previous = note.color; note.color = color; },
    undo() { note.color = previous; },
  };
}

const note = { color: "yellow" };
const group = new CommandGroup("Recolour twice", [recolor(note, "pink"), recolor(note, "green")]);
group.execute();
console.log(note.color);
group.undo();
console.log(note.color);
// Output:
// green
// yellow
\`\`\`

Undo runs in **reverse order**. Undoing the pink step first would leave the note pink, because the green step remembers pink as its previous colour. If a command in the group can fail, undo the ones that already ran before passing the error on.

## Commands as data: queues and jobs

Commands do not have to hold functions. A command can be plain data, such as \`{ type: "sendReminder", bookingId: 42 }\`, with a separate handler table that knows how to run each type. Data commands can be stored in a queue, written to a log, retried after a failure, or replayed to rebuild state.

\`\`\`javascript
const handlers = {
  sendReminder: (p, out) => out.push("reminder for booking " + p.bookingId),
  closeWaitlist: (p, out) => out.push("waitlist closed for " + p.workshop),
};
const queue = [
  { type: "sendReminder", payload: { bookingId: 42 } },
  { type: "closeWaitlist", payload: { workshop: "pottery" } },
];
const out = [];
while (queue.length) {
  const job = queue.shift();
  if (!Object.hasOwn(handlers, job.type)) throw new Error("unknown job type " + job.type);
  handlers[job.type](job.payload, out);
}
console.log(out.join("; "));
// Output:
// reminder for booking 42; waitlist closed for pottery
\`\`\`

Because the job is data, a worker could pick it up later or on another machine, and a failed job can simply be put back on the queue. The \`Object.hasOwn\` check rejects unknown job types. It looks only at the table's own keys, so an inherited name such as \`toString\` is refused too.

## Trade-offs and when not to use it

- **Undo must be exact.** Every command's \`undo\` must restore precisely the state before \`execute\`. Commands that touch the outside world (sending an email) cannot be undone at all; mark them as irreversible rather than pretending.
- **Snapshots can be simpler.** If the state is small, storing a copy before each action (the Memento idea) is less code than writing an \`undo\` for every command. Commands win when state is large or actions are many and varied.
- **Ceremony for one-off calls.** If an action is never undone, queued, logged or replayed, wrapping it in a command class is pure indirection.
- **Commands that capture too much.** A command holding a reference to the whole board, rather than to the one note it changes, keeps large objects alive for as long as the history exists. Cap the history length as well; few users need ten thousand undo steps.
- **Retries need idempotent handlers.** If a job may run twice after a failure, running it twice must be safe. Designing that across services is covered in [Software Architecture and System Design](#/course/software-architecture-system-design).`,
          keyTerms: [
            { term: "Command", definition: "An object that represents a request, with an execute method and often an undo method." },
            { term: "Undo stack", definition: "The list of executed commands, most recent last, that undo pops from." },
            { term: "Redo stack", definition: "The list of undone commands that redo replays; any new command clears it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Undo and redo for a to-do list",
            prompt: `A to-do app represents actions as commands with \`execute()\` and \`undo()\`. Write a \`History\` class with:

- \`run(command)\`: executes it and records it for undo; it also **clears** anything that could be redone.
- \`undo()\`: undoes the most recent command and makes it available to redo; returns \`false\` if there is nothing to undo, otherwise \`true\`.
- \`redo()\`: re-executes the most recently undone command; returns \`false\` if there is nothing to redo, otherwise \`true\`.
- \`canUndo()\` and \`canRedo()\`: booleans.

An \`AddItem\` command is provided for you to test with.`,
            starter: `class AddItem {
  constructor(list, text) { this.list = list; this.text = text; }
  execute() { this.list.push(this.text); }
  undo() { this.list.pop(); }
}

class History {
  #done = [];
  run(command) {
    command.execute();
    this.#done.push(command);
  }
  undo() {
    const command = this.#done.pop();
    command.undo();
    return true;
  }
  redo() {
    return false;
  }
  canUndo() {
    return this.#done.length > 0;
  }
  canRedo() {
    return false;
  }
}`,
            solution: `class AddItem {
  constructor(list, text) { this.list = list; this.text = text; }
  execute() { this.list.push(this.text); }
  undo() { this.list.pop(); }
}

class History {
  #done = [];
  #undone = [];
  run(command) {
    command.execute();
    this.#done.push(command);
    this.#undone = [];
  }
  undo() {
    const command = this.#done.pop();
    if (!command) return false;
    command.undo();
    this.#undone.push(command);
    return true;
  }
  redo() {
    const command = this.#undone.pop();
    if (!command) return false;
    command.execute();
    this.#done.push(command);
    return true;
  }
  canUndo() {
    return this.#done.length > 0;
  }
  canRedo() {
    return this.#undone.length > 0;
  }
}`,
            tests: [
              { name: "undo reverses the last command", check: "(() => { const l = []; const h = new History(); h.run(new AddItem(l, 'milk')); h.run(new AddItem(l, 'eggs')); h.undo(); return l.join() === 'milk'; })()" },
              { name: "redo replays an undone command", check: "(() => { const l = []; const h = new History(); h.run(new AddItem(l, 'milk')); h.undo(); return h.redo() === true && l.join() === 'milk'; })()" },
              { name: "a new command clears redo", check: "(() => { const l = []; const h = new History(); h.run(new AddItem(l, 'a')); h.undo(); h.run(new AddItem(l, 'b')); return h.canRedo() === false && h.redo() === false && l.join() === 'b'; })()" },
              { name: "undo on empty history returns false", check: "new History().undo() === false && new History().canUndo() === false" },
            ],
            hints: ["Keep a second array for undone commands.", "Check for an empty stack before calling undo() or execute()."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A `SetTitle` command stores the old title in its constructor. The app creates the command when a dialog opens, but only runs it when the user clicks OK, after an autosave has already changed the title.",
              prompt: "What goes wrong when the user later presses undo?",
              options: [
                "Undo throws because the command was created too early",
                "Undo restores the title from before the autosave changed it",
                "Undo works correctly because the old title was saved in time",
                "Undo is skipped because commands created in dialogs are ignored",
              ],
              answer: 1,
              feedback: [
                "Nothing throws; the command quietly holds a stale value.",
                "Correct. The previous value must be captured in execute(), when the change actually happens.",
                "The saved value is the one from when the dialog opened, which is no longer the state before execute().",
                "Commands are not treated differently based on where they were created.",
              ],
              explain: "Capture the state needed for undo at execute time, not at construction time.",
            },
            {
              type: "single",
              prompt: "A photo editor's state is one 200-character settings string. Which undo approach is simplest?",
              options: [
                "Store a snapshot of the settings string before each change",
                "One Command class with execute() and undo() for every action",
                "An event emitter that broadcasts every settings change",
                "A builder that rebuilds the settings from the first version",
              ],
              answer: 0,
              feedback: [
                "Correct. When state is tiny, snapshots are less code and hard to get subtly wrong.",
                "Commands pay off for large state or varied actions; here they add a class per action for little gain.",
                "Broadcasting changes does not, by itself, let you reverse them.",
                "Replaying from the first version is far more work than keeping a few small snapshots.",
              ],
              explain: "Snapshots (Memento) beat commands when the state is small; commands win for large state and many action types.",
            },
          ],
          takeaways: [
            "A command turns an action into an object that can be executed, undone, stored and replayed.",
            "Undo/redo needs two stacks, and any new command clears the redo stack.",
            "Commands as plain data make queues, logs and retries possible; snapshots are simpler for tiny state.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A report generator has `if (format === \"csv\") ... else if (format === \"xlsx\") ...` inside `generate()`. Different customers need different formats, and two new formats are planned this quarter.",
            prompt: "Which change fits best?",
            options: [
              "Add the two new branches to the existing if chain",
              "Pass a format strategy with the methods each format needs",
              "Emit a \"generate\" event and let format listeners respond",
              "Wrap generate() in a decorator for each new format",
            ],
            answer: 1,
            feedback: [
              "That works today but keeps growing a function that every format change must edit.",
              "Correct. Each format becomes a strategy, and generate() stops changing when formats are added.",
              "Several listeners could all respond; choosing exactly one algorithm is Strategy's job, not Observer's.",
              "Decorators add behaviour around a call; they do not replace the core algorithm cleanly.",
            ],
            explain: "Growing, interchangeable algorithms are the Strategy pattern's home ground.",
          },
          {
            type: "code",
            prompt: "Complete the unsubscribe function so that it removes the listener from the set.",
            language: "javascript",
            code: `class Emitter {
  constructor() { this.listeners = new Set(); }
  on(fn) {
    this.listeners.add(fn);
    return () => this.listeners.____(fn);
  }
  emit(x) { for (const fn of [...this.listeners]) fn(x); }
}
const e = new Emitter();
const off = e.on((x) => console.log("got", x));
e.emit(1);
off();
e.emit(2);`,
            accept: ["delete"],
            explain: "Set.prototype.delete removes the listener, so the second emit prints nothing.",
          },
          {
            type: "debug",
            prompt: "Undoing twice in a row undoes the same command twice. Click the faulty line.",
            language: "javascript",
            code: `class History {
  constructor() { this.done = []; this.undone = []; }
  run(cmd) { cmd.execute(); this.done.push(cmd); this.undone = []; }
  undo() {
    const cmd = this.done.pop();
    if (!cmd) return;
    cmd.undo();
    this.done.push(cmd);
  }
}
const log = [];
const h = new History();
h.run({ execute: () => log.push("do A"), undo: () => log.push("undo A") });
h.run({ execute: () => log.push("do B"), undo: () => log.push("undo B") });
h.undo();
h.undo();
console.log(log.join(", "));`,
            answerLine: 8,
            fix: "this.undone.push(cmd);",
            explain: "The undone command is pushed back onto the done stack, so the next undo pops it again. It belongs on the undone (redo) stack.",
          },
          {
            type: "multi",
            prompt: "Which practices make an event emitter safer to use? Select all that apply.",
            options: [
              "Return an unsubscribe function from on()",
              "Rely on listeners always running in subscription order",
              "Iterate over a copy of the listeners while emitting",
              "Let one listener's exception silently stop the later ones",
              "Remove subscriptions in each observer's dispose or cleanup method",
            ],
            answers: [0, 2, 4],
            feedback: [
              "Correct. Easy unsubscription is the first defence against lapsed listeners.",
              "Even where order is guaranteed, relying on it hides a dependency; make it explicit.",
              "Correct. A snapshot keeps each round predictable when listeners subscribe or unsubscribe mid-emit.",
              "Silently stopping later listeners is a hidden failure; isolate or report errors deliberately.",
              "Correct. Pairing every subscribe with a cleanup prevents leaks.",
            ],
            explain: "Unsubscribe paths, snapshots and deliberate error handling avoid the classic Observer bugs.",
          },
          {
            type: "single",
            prompt: "Which feature is the Command pattern least likely to help with?",
            options: [
              "Undo and redo in a drawing program",
              "Retrying failed background jobs from a queue",
              "Choosing a sort order when a user clicks a column",
              "Recording user actions so a session can be replayed",
            ],
            answer: 2,
            feedback: [
              "Undo and redo are a classic Command use: each command knows how to reverse itself.",
              "Jobs stored as command data can be put back on the queue and retried.",
              "Correct. Picking an algorithm such as a comparison is Strategy; nothing needs to be stored, undone or replayed.",
              "A log of command objects can be replayed to reproduce a session.",
            ],
            explain: "Command is about actions as objects: undo, queues, logs and replay. Choosing an algorithm is Strategy.",
          },
          {
            type: "fill",
            prompt: "An observer that is never unsubscribed, keeping objects alive and still reacting to events, is often called a ____ listener.",
            accept: ["lapsed", "leaked", "leaking"],
            explain: "Lapsed listeners are the classic Observer memory leak: the emitter's reference keeps the observer reachable.",
          },
        ],
      },
    },
{
      id: "behavioural-patterns-2",
      title: "Behavioural patterns II",
      summary: "Model lifecycles with State or transition tables, vary steps with Template Method or hooks, traverse with generators, and process requests through chains and middleware.",
      lessons: [
        {
          id: "state-and-state-machines",
          title: "State pattern vs explicit state machines",
          objectives: [
            "Replace a set of boolean flags with one explicit state",
            "Implement a lifecycle as a transition table and as State objects",
            "Choose between the two based on how much behaviour differs per state",
          ],
          body: `## The problem: flags that contradict each other

A workshop booking starts life with a few booleans: \`isConfirmed\`, \`isCancelled\`, \`isAttended\`. Each new rule adds an \`if\`:

\`\`\`javascript
const booking = { isConfirmed: true, isCancelled: true, isAttended: true };
function canRefund(b) {
  return b.isConfirmed && !b.isCancelled && !b.isAttended;
}
console.log(canRefund(booking));
// Output:
// false
\`\`\`

Three booleans allow eight combinations, but only four make sense. "Cancelled *and* attended" should be impossible, yet nothing stops a buggy handler from producing it, and then every function has to guess what such a booking means. The real concept hiding behind the flags is a **lifecycle**: a booking is in exactly one state at a time and moves between states only through specific events.

\`\`\`text
               confirm             attend
 +-----------+         +-----------+        +----------+
 | requested |-------->| confirmed |------->| attended |
 +-----------+         +-----------+        +----------+
       |                     |
       | cancel              | cancel
       v                     v
 +-----------------------------------+
 |             cancelled             |
 +-----------------------------------+
\`\`\`

## Option 1: an explicit transition table

The lightest structure is a **state machine** written as data: for each state, which events are allowed and where they lead.

\`\`\`javascript
const bookingMachine = {
  requested: { confirm: "confirmed", cancel: "cancelled" },
  confirmed: { attend: "attended", cancel: "cancelled" },
  attended: {},
  cancelled: {},
};

function next(state, event) {
  const moves = bookingMachine[state] ?? {};
  if (!Object.hasOwn(moves, event)) throw new Error("cannot " + event + " when " + state);
  return moves[event];
}

let state = "requested";
state = next(state, "confirm");
state = next(state, "attend");
console.log(state);
try {
  next(state, "cancel");
} catch (e) {
  console.log(e.message);
}
console.log(Object.keys(bookingMachine.confirmed).join(", "));
// Output:
// attended
// cannot cancel when attended
// attend, cancel
\`\`\`

One string replaces three booleans, so impossible combinations cannot be represented. Every legal move is visible in one object, which a reviewer (or a product manager) can check against the diagram line by line. Because the table is data, you can also generate things from it: the buttons to show (\`Object.keys(machine[state])\`), documentation, or a test that every state is reachable. \`Object.hasOwn\` checks only the row's own keys, because a plain object also inherits names such as \`toString\`.

## Option 2: the State pattern

The **State** pattern, from *Design Patterns*, goes further: each state is an object with the same methods, and the context delegates to its current state object. Use it when states differ in **behaviour**, not just in which transitions are allowed.

\`\`\`javascript
const states = {
  requested: {
    confirm: () => "confirmed",
    cancel: (b) => { b.refundCents = b.paidCents; return "cancelled"; },
    label: () => "Waiting for confirmation",
  },
  confirmed: {
    cancel: (b) => { b.refundCents = Math.round(b.paidCents * 0.5); return "cancelled"; },
    attend: () => "attended",
    label: () => "See you there",
  },
  attended: { label: () => "Thanks for coming" },
  cancelled: { label: (b) => "Cancelled, refund " + b.refundCents / 100 },
};

class Booking {
  #state = "requested";
  refundCents = 0;
  constructor(paidCents) { this.paidCents = paidCents; }
  #send(event) {
    const handler = states[this.#state][event];
    if (!handler) throw new Error("cannot " + event + " when " + this.#state);
    this.#state = handler(this); // each handler returns the next state
  }
  confirm() { this.#send("confirm"); }
  cancel() { this.#send("cancel"); }
  attend() { this.#send("attend"); }
  get label() { return states[this.#state].label(this); }
}

const early = new Booking(4000);
early.cancel();
const late = new Booking(4000);
late.confirm();
late.cancel();
console.log(early.label + " | " + late.label);
// Output:
// Cancelled, refund 40 | Cancelled, refund 20
\`\`\`

Cancelling means something different in each state: a full refund before confirmation, half afterwards. Each state's behaviour sits together, and \`Booking\` contains no \`if (state === ...)\` at all. Handlers return the name of the next state, and only the private \`#send\` method assigns it, so no caller can jump to a state directly. Classic implementations use one class per state; in JavaScript an object of functions per state is usually enough.

## Choosing between them

| Question | Transition table | State pattern |
|---|---|---|
| Behaviour per state | Mostly the same | Differs substantially |
| Who reads it | Anyone, it is data | Developers |
| Validation and tooling | Easy: walk the data | Harder |
| Adding a state | Add a row | Add an object |

Many real systems combine them: a table decides *which* transitions are legal, and a small map of functions runs the side effects for particular transitions.

## Testing a lifecycle

State machines make thorough testing unusually cheap. Because every legal move is listed, you can write one test per row of the table and one test per *illegal* move that matters, such as "an attended booking cannot be cancelled". A short loop can also check structural properties of the table itself: every target is a known state, every state except the start is reachable, and terminal states have no outgoing events. Those checks catch typos like \`"canceled"\` versus \`"cancelled"\` before any user does. With the State pattern, test each state object's methods directly, then add a few end-to-end tests that drive a booking through its whole life.

## When not to use either

A value with two states and one transition, such as \`isOpen\`, does not need a machine. And if the "states" are really independent facts (a booking can be *paid* and separately *reviewed*), forcing them into one lifecycle creates a combinatorial explosion of states. Model independent facts separately.

## Common mistakes

- **Setting the state from outside.** If any code can assign \`booking.state = "attended"\`, the table protects nothing. Keep the state private and change it only through events.
- **Silent no-ops.** Ignoring an invalid event hides bugs; throwing (or returning an explicit result) surfaces them.
- **Strategy confusion.** Strategy and State look alike. A strategy is chosen *from outside* and rarely changes; a state is changed *by the object itself* as events arrive.`,
          keyTerms: [
            { term: "State machine", definition: "A model in which something is in exactly one of a fixed set of states and moves between them only through defined events." },
            { term: "Transition table", definition: "Data that lists, for each state, the allowed events and the state each one leads to." },
            { term: "State pattern", definition: "A pattern where each state is an object with the same methods and the context delegates to its current state." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A print-job state machine",
            prompt: `A print server tracks jobs through these transitions:

- \`queued\` → \`start\` → \`printing\`
- \`queued\` → \`cancel\` → \`cancelled\`
- \`printing\` → \`finish\` → \`done\`
- \`printing\` → \`jam\` → \`failed\`
- \`failed\` → \`retry\` → \`queued\`

Write a transition table \`printJob\` and two functions:

- \`next(state, event)\` returns the new state, or throws an \`Error\` for an event that is not allowed in that state.
- \`allowedEvents(state)\` returns an array of the events allowed in that state (an empty array for \`done\` and \`cancelled\`).`,
            starter: `const printJob = {
  queued: { start: "printing" },
  printing: { finish: "done" },
};

function next(state, event) {
  return printJob[state][event];
}

function allowedEvents(state) {
  return [];
}`,
            solution: `const printJob = {
  queued: { start: "printing", cancel: "cancelled" },
  printing: { finish: "done", jam: "failed" },
  failed: { retry: "queued" },
  done: {},
  cancelled: {},
};

function next(state, event) {
  const moves = printJob[state] ?? {};
  if (!Object.hasOwn(moves, event)) throw new Error("cannot " + event + " when " + state);
  return moves[event];
}

function allowedEvents(state) {
  return Object.keys(printJob[state] || {});
}`,
            tests: [
              { name: "happy path ends in done", check: "next(next('queued', 'start'), 'finish') === 'done'" },
              { name: "a failed job can be retried", check: "next(next(next('queued', 'start'), 'jam'), 'retry') === 'queued'" },
              { name: "invalid event throws", check: "(() => { try { next('done', 'start'); return false; } catch (e) { return true; } })()" },
              { name: "lists allowed events", check: "allowedEvents('printing').sort().join() === 'finish,jam' && allowedEvents('cancelled').length === 0" },
            ],
            hints: ["Every state needs a row, even if it is an empty object.", "Object.keys on a row gives the allowed events."],
          },
          check: [
            {
              type: "single",
              prompt: "An order has the flags `isPaid`, `isShipped` and `isRefunded`. Why is a single `status` field usually better?",
              options: [
                "Strings use less memory than three booleans",
                "Impossible combinations cannot be represented at all",
                "Boolean fields cannot be stored in a database",
                "A status field makes refunds faster to process",
              ],
              answer: 1,
              feedback: [
                "Memory is not the concern; correctness is.",
                "Correct. One value from a fixed set rules out contradictions such as shipped-but-refunded-but-unpaid.",
                "Databases store booleans without trouble.",
                "Speed is not affected; the gain is that only valid states exist.",
              ],
              explain: "Flags multiply into combinations, most of them invalid. A single state from a defined set removes them.",
            },
            {
              type: "scenario",
              scenario: "A subscription has states trial, active, past_due and cancelled. In every state, the only differences are which buttons appear and which transitions are allowed; no method behaves differently.",
              prompt: "Which design fits best?",
              options: [
                "A State class per state, each implementing every method",
                "A strategy object chosen by the user at sign-up",
                "Four boolean flags with an if ladder in each method",
                "A transition table, with buttons derived from its keys",
              ],
              answer: 3,
              feedback: [
                "State objects pay off when behaviour differs per state; here only the transitions do.",
                "Strategy is chosen from outside and fixed; a lifecycle changes as events arrive.",
                "Flags bring back impossible combinations and scattered checks.",
                "Correct. When only transitions differ, data is the simplest and most reviewable form.",
              ],
              explain: "Use a table when states differ only in allowed transitions; use State objects when behaviour differs.",
            },
          ],
          takeaways: [
            "Replace contradictory flags with one explicit state and defined transitions.",
            "A transition table is data: easy to review, validate and derive UI from.",
            "Use the State pattern when behaviour, not just allowed moves, differs per state.",
          ],
        },
        {
          id: "template-method-hooks-and-iterators",
          title: "Template Method, hooks and generators as iterators",
          objectives: [
            "Fix the order of an algorithm's steps while letting callers vary individual steps",
            "Replace Template Method subclasses with a hooks object where that is simpler",
            "Explain how a generator iterates a structure lazily without exposing its internals",
          ],
          body: `## The problem: the same steps, slightly different

An online school imports class lists from several sources: a spreadsheet export, a partner's JSON feed and a legacy text file. Each import follows the same steps: **read** the raw input, **parse** it into records, **validate** each record, then **save** the valid ones and report the rest. Only reading and parsing differ between sources. Copying the whole procedure three times means that a fix to validation must be made three times, and eventually one copy forgets to report rejected rows.

## Template Method

The **Template Method** pattern puts the fixed sequence in a base class method and leaves particular steps to subclasses. The base class owns the *order*; subclasses own the *details*.

\`\`\`javascript
class Importer {
  run(raw) {
    const records = this.parse(raw);
    const valid = records.filter((r) => this.isValid(r));
    return { saved: valid.length, rejected: records.length - valid.length };
  }
  isValid(r) { return Boolean(r.email && r.email.includes("@")); } // default hook
  parse() { throw new Error("subclasses must implement parse"); }
}

class CsvImporter extends Importer {
  parse(raw) {
    return raw.trim().split("\\n").map((line) => {
      const [name, email] = line.split(",");
      return { name, email };
    });
  }
}

console.log(JSON.stringify(new CsvImporter().run("Ana,ana@school.test\\nBo,missing\\nCy,cy@school.test")));
// Output:
// {"saved":2,"rejected":1}
\`\`\`

\`parse\` is a **required step**: the base class throws if a subclass forgets it. \`isValid\` is a **hook**: it has a sensible default that subclasses may override. Naming the difference in comments or docs tells subclass authors which methods they must write and which they may leave alone.

## The JavaScript alternative: pass the steps in

Template Method relies on inheritance, with the fragility discussed in Module 1. When the varying steps are small, pass them in as functions instead. The fixed algorithm becomes a function that receives a **hooks object**:

\`\`\`javascript
function runImport(raw, { parse, isValid = (r) => Boolean(r.email && r.email.includes("@")) }) {
  const records = parse(raw);
  const valid = records.filter(isValid);
  return { saved: valid.length, rejected: records.length - valid.length };
}

const fromJson = (raw) => JSON.parse(raw).students;
console.log(JSON.stringify(runImport('{"students":[{"email":"di@school.test"},{"email":""}]}', { parse: fromJson })));
// Output:
// {"saved":1,"rejected":1}
\`\`\`

The order of steps is fixed, there is no subclass, and each step can be tested as a plain function. The guarantee is in fact stronger. JavaScript has no \`final\` methods, so a subclass of \`Importer\` could override \`run\` itself, while a caller of \`runImport\` can only supply the steps. Prefer hooks when steps are independent functions; keep Template Method when a framework expects you to extend its base class, or when the steps share a lot of state that would otherwise be passed around.

## Iterator: walking a structure without knowing it

The second behavioural tool in this lesson answers a different question: how can code loop over a collection without knowing how it is stored? The **Iterator** pattern provides a standard way to get "the next item". JavaScript builds it into the language: any object with a \`[Symbol.iterator]\` method works with \`for...of\`, spread and destructuring. The easiest way to write one is a **generator function** (\`function*\`), which pauses at each \`yield\`.

Here a course outline stores modules and lessons in a tree, and a generator walks it depth-first:

\`\`\`javascript
class Outline {
  constructor(title, children = []) { this.title = title; this.children = children; }
  *[Symbol.iterator]() {
    yield this.title;
    for (const child of this.children) yield* child; // delegate to the child's iterator
  }
}

const course = new Outline("Patterns", [
  new Outline("Creational", [new Outline("Factory"), new Outline("Builder")]),
  new Outline("Structural", [new Outline("Adapter")]),
]);
console.log([...course].join(" > "));
for (const title of course) {
  if (title === "Builder") { console.log("found Builder"); break; }
}
// Output:
// Patterns > Creational > Factory > Builder > Structural > Adapter
// found Builder
\`\`\`

Callers loop with \`for...of\` and never see \`children\`. Change the storage tomorrow (an array of rows with parent IDs, say) and only the generator changes.

## Laziness

Generators produce values **on demand**. The loop above stops at "Builder", so "Structural" and "Adapter" are never visited. That makes generators good for large or endless sequences, such as walking pages of results one page at a time, or generating IDs, because nothing is computed until someone asks. If each page must be fetched over the network, use an async generator (\`async function*\`) and loop with \`for await...of\`. Laziness also means work happens at surprising moments: code inside the generator runs interleaved with the loop body, not all up front. Keep side effects out of generators, or make the interleaving obvious.

## When not to use them

- **Template Method or hooks for one variant.** If there is only one importer, write one function.
- **Too many hooks.** A template with eight optional hooks has turned into a configuration language; split it into smaller functions the caller composes.
- **A custom iterator over an array.** If the data already lives in an array, return the array (or a copy). Write an iterator when the structure is a tree, a lazily loaded source, or something you want to keep private.
- **Iterating while changing.** Adding or removing items from a structure while a generator is walking it gives confusing results. Collect changes and apply them after the loop.`,
          keyTerms: [
            { term: "Template Method", definition: "A pattern where a base class fixes the order of an algorithm's steps and subclasses supply some of the steps." },
            { term: "Hook", definition: "A step in a template that has a default and may optionally be overridden or supplied by the caller." },
            { term: "Generator", definition: "A function declared with function* that can pause at each yield and resume when the next value is requested." },
          ],
          exercise: {
            type: "predict",
            title: "Lazy generators",
            language: "javascript",
            prompt: "The generator logs each time it produces a value, and the loop stops early. Predict exactly what the program prints.",
            code: `const log = [];
function* pages() {
  for (let n = 1; n <= 4; n++) {
    log.push("load" + n);
    yield n;
  }
}
for (const page of pages()) {
  log.push("show" + page);
  if (page === 2) break;
}
console.log(log.join(" "));`,
            accept: ["load1 show1 load2 show2"],
            explain: "A generator runs only until its next yield, so loading and showing interleave. After page 2 the loop breaks, so pages 3 and 4 are never loaded.",
          },
          check: [
            {
              type: "single",
              prompt: "In a Template Method base class, what is the difference between a required step and a hook?",
              options: [
                "A hook has a default; a required step has none",
                "Hooks must be async functions; required steps must be synchronous",
                "Required steps are private fields; hooks are always public getters",
                "There is no difference; the two words are used interchangeably",
              ],
              answer: 0,
              feedback: [
                "Correct. Subclasses must implement required steps, while hooks are optional customisation points.",
                "Neither has to be async or sync; the distinction is about defaults.",
                "Both are ordinary methods; privacy is unrelated.",
                "The distinction matters to subclass authors, who need to know what they must write.",
              ],
              explain: "Required steps have no default (often they throw); hooks have a sensible default that can be overridden.",
            },
            {
              type: "multi",
              prompt: "Which are benefits of exposing a tree's contents through a generator-based iterator? Select all that apply.",
              options: [
                "Callers can use for...of, spread and destructuring",
                "The tree's internal storage can change without breaking callers",
                "Items are produced only as they are requested",
                "Items are computed up front, so errors appear early",
                "Iteration automatically copies the tree to prevent mutation",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct. Implementing Symbol.iterator plugs into every built-in iteration feature.",
                "Correct. Callers depend on the iteration protocol, not on how children are stored.",
                "Correct. Generators are lazy, so early exits skip unneeded work.",
                "Generators are lazy; errors appear during iteration, when the failing item is reached.",
                "Nothing is copied; changing the tree during iteration can still cause confusing results.",
              ],
              explain: "Iterators hide storage and integrate with the language; generators add laziness, not eager computation or copying.",
            },
          ],
          takeaways: [
            "Template Method fixes the order of steps and lets subclasses fill in particular steps.",
            "In JavaScript a function with a hooks object fixes the order without inheritance.",
            "Generators implement the Iterator pattern lazily and hide how a structure is stored.",
          ],
        },
        {
          id: "chain-of-responsibility-and-middleware",
          title: "Chain of Responsibility and middleware pipelines",
          objectives: [
            "Route a request through a chain of handlers that each decide to handle it or pass it on",
            "Implement a synchronous middleware pipeline with a next function",
            "Explain why order matters in a chain and how to make it visible",
          ],
          body: `## The problem: one function deciding everything

An online learning platform handles refund requests. Small refunds are approved automatically, larger ones by a support agent, and the largest need the finance team. Fraud checks run first. The first version is a single function full of nested \`if\` statements, and each policy change (a new country rule, a higher auto-approve limit during a sale) means editing it, with the risk of breaking the other branches.

## Chain of Responsibility

The **Chain of Responsibility** pattern passes a request along a chain of handlers. Each handler either deals with the request or passes it to the next one. The sender does not know which handler will respond.

\`\`\`javascript
const fraudCheck = (req, next) => (req.refundsThisMonth > 3 ? "held for fraud review" : next(req));
const autoApprove = (req, next) => (req.cents <= 2000 ? "approved automatically" : next(req));
const supportAgent = (req, next) => (req.cents <= 20000 ? "sent to support" : next(req));
const finance = () => "sent to finance";

function chain(...handlers) {
  return (req) => {
    const call = (i, r) => handlers[i](r, (r2) => call(i + 1, r2));
    return call(0, req);
  };
}

const handleRefund = chain(fraudCheck, autoApprove, supportAgent, finance);
console.log(handleRefund({ cents: 1500, refundsThisMonth: 0 }));
console.log(handleRefund({ cents: 45000, refundsThisMonth: 1 }));
console.log(handleRefund({ cents: 900, refundsThisMonth: 5 }));
// Output:
// approved automatically
// sent to finance
// held for fraud review
\`\`\`

Each rule is now a small function that can be tested alone, and the policy is the *list* passed to \`chain\`. Raising the auto-approve limit touches one handler; adding a country rule inserts one handler into the list.

Order is part of the design. Put \`autoApprove\` before \`fraudCheck\` and a fraudster's small refunds sail through. Because the order lives in one visible line, a reviewer can see it and question it.

## Middleware: a chain where everyone participates

**Middleware** is a close relative that you will meet in web frameworks and in the capstone. Instead of one handler taking the request, *every* function in the pipeline gets a turn: it can act before calling \`next()\`, after it returns, or stop the pipeline by not calling it. Here is a synchronous pipeline for an editor that applies document operations:

\`\`\`text
 request
    |
    v
 +--------+ next +---------+ next +----------+ next +-------+
 | logger |----->| permits |----->| validate |----->| apply |
 +--------+      +---------+      +----------+      +-------+
    ^                                                   |
    +---------------- result flows back ----------------+
\`\`\`

\`\`\`javascript
function compose(middleware, final) {
  return (ctx) => {
    const dispatch = (i) => (i === middleware.length ? final(ctx) : middleware[i](ctx, () => dispatch(i + 1)));
    return dispatch(0);
  };
}

const logger = (ctx, next) => {
  ctx.log.push("start " + ctx.op.type);
  const result = next();
  ctx.log.push("end " + ctx.op.type + " -> " + result);
  return result;
};
const permits = (ctx, next) => (ctx.user.canEdit ? next() : "denied");
const validate = (ctx, next) => (ctx.op.text.length <= 280 ? next() : "too long");
const apply = (ctx) => { ctx.doc.push(ctx.op.text); return "ok"; };

const run = compose([logger, permits, validate], apply);
const doc = [];
const log = [];
run({ op: { type: "insert", text: "Hello" }, user: { canEdit: true }, doc, log });
run({ op: { type: "insert", text: "Hi" }, user: { canEdit: false }, doc, log });
console.log(doc.length, log.join(" | "));
// Output:
// 1 start insert | end insert -> ok | start insert | end insert -> denied
\`\`\`

The logger wraps everything after it, so it sees both the request and the final result, including the denial. \`permits\` stops the pipeline by returning without calling \`next\`. Note the **onion** shape: code before \`next()\` runs on the way in, code after it on the way out.

## Chain vs middleware vs decorator

- In a **chain of responsibility**, usually exactly one handler deals with the request.
- In a **middleware pipeline**, many functions take part, and each may stop the flow.
- A **decorator stack** has the same onion shape, but each layer is fixed when objects are wired and wraps one object's interface; middleware is a list of functions around one operation, often configured per route or command type.

## When not to use it

- **Two fixed steps.** If the order and the steps never change, call them in sequence.
- **Requests that must be handled.** A chain can end without anyone handling the request. Always finish with a final handler, as \`finance\` and \`apply\` do, or make "unhandled" an explicit error.
- **Debugging cost.** A long pipeline makes "why was this rejected?" harder to answer. Give handlers names and log which one produced the result.

## Common mistakes

- **Dropping the downstream result.** Forgetting to return \`next()\`'s result means outer middleware sees \`undefined\`.
- **Calling the next step twice.** A second \`next()\` call runs the rest of the pipeline twice: two inserts, two emails.
- **Hidden ordering.** Registering middleware from many files makes the order depend on import order. Build the list in one place.
- **Middleware that does too much.** A single "security" middleware that authenticates, checks permissions and rate-limits is three concerns that cannot be reordered or reused separately. Keep each step to one job, just as you would for any function.
- **Mutating the context carelessly.** Middleware often adds data to the shared \`ctx\` for later steps, such as the current user. Document which middleware sets which fields, or later steps will depend on fields that an earlier step only sometimes provides.`,
          keyTerms: [
            { term: "Chain of Responsibility", definition: "A pattern that passes a request along a list of handlers until one of them handles it." },
            { term: "Middleware", definition: "Functions arranged in a pipeline around an operation, each able to act before and after calling the next one, or to stop the flow." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write compose()",
            prompt: `Write \`compose(middleware, final)\`. It returns a function \`(ctx) => result\` that runs the pipeline:

- Each middleware is called as \`mw(ctx, next)\`, where calling \`next()\` runs the next middleware and returns its result.
- After the last middleware, \`next()\` calls \`final(ctx)\`.
- A middleware that returns without calling \`next()\` stops the pipeline, and its return value becomes the result.
- With an empty middleware list, the result is \`final(ctx)\`.`,
            starter: `function compose(middleware, final) {
  return (ctx) => {
    for (const mw of middleware) {
      mw(ctx, () => {});
    }
    return final(ctx);
  };
}`,
            solution: `function compose(middleware, final) {
  return (ctx) => {
    const dispatch = (i) => {
      if (i === middleware.length) return final(ctx);
      return middleware[i](ctx, () => dispatch(i + 1));
    };
    return dispatch(0);
  };
}`,
            tests: [
              { name: "runs in order around final", check: "(() => { const seen = []; const mw = (name) => (ctx, next) => { seen.push(name + ':in'); const r = next(); seen.push(name + ':out'); return r; }; const r = compose([mw('a'), mw('b')], () => { seen.push('final'); return 7; })({}); return r === 7 && seen.join() === 'a:in,b:in,final,b:out,a:out'; })()" },
              { name: "a middleware can stop the pipeline", check: "(() => { let ran = false; const r = compose([(ctx, next) => 'stopped'], () => { ran = true; return 'final'; })({}); return r === 'stopped' && !ran; })()" },
              { name: "empty list calls final", check: "compose([], (ctx) => ctx.n * 2)({ n: 21 }) === 42" },
              { name: "middleware can change ctx for later steps", check: "compose([(ctx, next) => { ctx.n += 1; return next(); }], (ctx) => ctx.n)({ n: 1 }) === 2" },
            ],
            hints: ["Write a dispatch(i) function that calls middleware[i] with a next that calls dispatch(i + 1).", "Return the result of every call so values flow back out."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A refund chain is `chain(autoApprove, fraudCheck, supportAgent, finance)`. Auto-approval handles anything up to 20 euros.",
              prompt: "What is the consequence of this order?",
              options: [
                "Every request reaches finance; a chain runs every handler",
                "Small refunds skip the fraud check entirely",
                "Nothing changes: handler order never matters in a chain",
                "Fraud checks run twice for small refunds and once for large ones",
              ],
              answer: 1,
              feedback: [
                "In a chain of responsibility, a handler that handles the request stops it there.",
                "Correct. autoApprove handles small refunds first, so fraudCheck never sees them.",
                "Order is part of the policy; moving a handler changes which one responds.",
                "Each handler runs at most once per request; small ones never reach fraudCheck at all.",
              ],
              explain: "In a chain, the first handler that handles a request ends it. Put gatekeeping checks before approvals.",
            },
            {
              type: "single",
              prompt: "A logging middleware calls `next()` but does not return its result. What do the outer middleware and the caller receive?",
              options: [
                "The result of the final handler, unchanged",
                "An error thrown by compose()",
                "undefined instead of the real result",
                "The log entries that the middleware pushed",
              ],
              answer: 2,
              feedback: [
                "The result is lost at the logger because it is never returned.",
                "No error is thrown; JavaScript functions without return give undefined.",
                "Correct. Every layer must return next()'s result for values to flow back out.",
                "Pushing to a log has nothing to do with the return value.",
              ],
              explain: "Middleware must return next()'s value (or its own) or results are silently lost.",
            },
          ],
          takeaways: [
            "A chain of responsibility lets small handlers decide in turn, with the order defined in one place.",
            "Middleware lets every step act before and after the rest of the pipeline, or stop it.",
            "Return next()'s result, call next() at most once, and end chains with a final handler.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A document in a publishing tool can be draft, in_review, approved or published. In review, `edit()` must record reviewer comments; in draft it edits text freely; once published it creates a new revision. Several other methods also behave differently per state.",
            prompt: "Which design fits best?",
            options: [
              "A transition table only, with no per-state behaviour",
              "A strategy chosen once when the document is created",
              "The State pattern, with one object per state",
              "A middleware pipeline that runs every state's logic in turn",
            ],
            answer: 2,
            feedback: [
              "A table captures allowed transitions well, but here the methods themselves behave differently per state.",
              "Strategy is chosen once from outside; the document's behaviour must change as it moves through its lifecycle.",
              "Correct. Behaviour differs substantially per state, which is exactly what State objects organise.",
              "Running every state's logic in turn would apply the wrong behaviour in most states.",
            ],
            explain: "When behaviour (not only allowed transitions) varies per state, use State objects; a table can still define the transitions.",
          },
          {
            type: "debug",
            prompt: "Every valid event is rejected by this state machine. Click the faulty line.",
            language: "javascript",
            code: `const machine = {
  open: { close: "closed" },
  closed: { open: "open", lock: "locked" },
  locked: { unlock: "closed" },
};
function next(state, event) {
  const moves = machine[event] ?? {};
  if (!Object.hasOwn(moves, event)) throw new Error("cannot " + event + " when " + state);
  return moves[event];
}
console.log(next("closed", "lock"));`,
            answerLine: 7,
            fix: "const moves = machine[state] ?? {};",
            explain: "The table is indexed by state first and event second. Looking up machine[event] finds no row, or the wrong one, so every valid transition throws.",
          },
          {
            type: "multi",
            prompt: "A Template Method base class `Exporter` has `run()` calling `header()`, `rows()` and `footer()`. Which statements are accurate? Select all that apply.",
            options: [
              "run() fixes the step order for every subclass that leaves run() alone",
              "A function that takes { header, rows, footer } as hooks could fix the order too",
              "Subclasses depend on the base class, so changes to run() can break them",
              "Template Method removes the need to test each exporter",
              "Each step must be implemented in a separate file",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct. The base class owns the sequence. JavaScript has no final methods, so this relies on subclasses not overriding run().",
              "Correct. A hooks object fixes the order in a plain function without inheritance.",
              "Correct. Template Method uses inheritance, with its usual coupling to the base class.",
              "Each concrete exporter still needs tests for its own steps.",
              "File layout is unrelated to the pattern.",
            ],
            explain: "Template Method fixes the order through inheritance; hooks achieve the same with functions. Both still need tests.",
          },
          {
            type: "single",
            prompt: "A middleware calls `next()` twice by mistake. What happens in an editor pipeline whose final step inserts text?",
            options: [
              "The second call is ignored by compose()",
              "The text is inserted twice into the document",
              "The pipeline throws a stack overflow error",
              "Only the logger runs twice",
            ],
            answer: 1,
            feedback: [
              "A simple compose has no guard, so both calls run the rest of the pipeline.",
              "Correct. Each next() runs everything after it, including the final insert.",
              "Two calls are not unbounded recursion; they just run the tail twice.",
              "Middleware after the faulty one, and the final step, all run twice.",
            ],
            explain: "next() runs the rest of the pipeline. Calling it twice duplicates every later step and side effect.",
          },
          {
            type: "order",
            prompt: "A refund request passes through a chain built as `chain(fraudCheck, autoApprove, supportAgent, finance)`. Put the handlers in the order a large, non-fraudulent refund visits them.",
            items: ["fraudCheck", "autoApprove", "supportAgent", "finance"],
            explain: "Handlers are tried in list order. A large, clean refund passes the fraud check, is too large to auto-approve or for support, and ends at finance.",
          },
          {
            type: "fill",
            prompt: "A JavaScript function declared with `function*` that pauses at each `yield` is called a ____ function.",
            accept: ["generator", "generator function"],
            explain: "Generator functions return iterators that produce values lazily, one per yield.",
          },
        ],
      },
    },
{
      id: "patterns-in-practice",
      title: "Patterns in practice",
      summary: "Recognise anti-patterns and over-engineering, move code toward and away from patterns safely, and communicate designs to your team.",
      lessons: [
        {
          id: "anti-patterns-and-over-engineering",
          title: "Anti-patterns and over-engineering",
          objectives: [
            "Recognise the God object, speculative generality and pattern-itis in real code",
            "Explain why some classic patterns shrink to a function or disappear in JavaScript",
            "Judge whether a proposed pattern earns its cost",
          ],
          body: `## The problem: two ways to get design wrong

Design can fail in two opposite directions. **Under-design** puts everything in one place until nobody can change it safely. **Over-design** adds layers, interfaces and patterns for needs that never arrive, until nobody can find where anything actually happens. An **anti-pattern** is a common response to a problem that looks reasonable at the time but usually makes things worse. Knowing the anti-patterns is as useful as knowing the patterns, because they are what you will actually find in most code bases.

## The God object (under-design)

A **God object** knows and does too much. It often starts as a sensible \`App\` or \`Manager\` class and accretes every feature that did not have an obvious home: users, billing, emails, reports, settings. Signs:

- hundreds of methods and dozens of fields, most used by only a few methods each;
- every feature branch touches it, so merge conflicts concentrate there;
- tests need to construct the whole world to exercise one method.

The cure is the one from Module 1: find the responsibilities hiding inside it and give each one a home. Fields that are always used together, with the methods that use them, usually form a class waiting to be extracted. Do it gradually, one responsibility at a time, with tests around the behaviour you move.

## Speculative generality and pattern-itis (over-design)

**Speculative generality** is abstraction for imagined futures: an interface with one implementation, a factory that builds one class, a plugin system with no plugins, parameters nobody passes. **Pattern-itis** is its enthusiastic cousin: using patterns because they are known, not because the problem calls for them.

Here is a real-looking example. The requirement: greet a user by name, in English.

\`\`\`javascript
class GreetingStrategy { greet() { throw new Error("abstract"); } }
class EnglishGreetingStrategy extends GreetingStrategy { greet(name) { return "Hello, " + name; } }
class GreetingStrategyFactory {
  static create(locale) {
    if (locale === "en") return new EnglishGreetingStrategy();
    throw new Error("unsupported locale");
  }
}
class GreetingService {
  static #instance;
  static getInstance() { return (GreetingService.#instance ??= new GreetingService()); }
  greet(name, locale = "en") { return GreetingStrategyFactory.create(locale).greet(name); }
}
console.log(GreetingService.getInstance().greet("Priya"));
// Output:
// Hello, Priya
\`\`\`

Four classes, three patterns, one string concatenation. Compare:

\`\`\`javascript
const greet = (name) => "Hello, " + name;
console.log(greet("Priya"));
// Output:
// Hello, Priya
\`\`\`

The second version is not "less professional". It is easier to read, test and change, and when a second language genuinely arrives, turning \`greet\` into a lookup of functions takes minutes. The cost of the first version is paid every day by every reader; its benefit only appears if the imagined future happens in the imagined way.

## Patterns that JavaScript absorbs

Many patterns in *Design Patterns* were written for languages where functions are not values and every behaviour must live in a class. Peter Norvig made this point in a well-known talk on design patterns in dynamic languages: several patterns become simpler or invisible when the language has first-class functions and flexible objects. In JavaScript:

| Pattern | Often becomes |
|---|---|
| Strategy | A function passed as an argument |
| Command | A closure, or a plain data object plus a handler table |
| Template Method | A function that takes hook functions |
| Iterator | A generator and \`for...of\` |
| Singleton | A module-level value created once (with the testing caveats from Module 2) |
| Factory | A function that returns an object |

The *ideas* still matter: you still separate the varying algorithm, still treat actions as values, still hide traversal. Only the ceremony disappears. Naming the idea ("this function is the pricing strategy") still helps your reader.

## How to judge a proposed pattern

Ask these questions in review, of your own code first:

1. **What change does this make easier?** Name a concrete change that has happened or is scheduled. "Flexibility" is not an answer.
2. **What does it cost a new reader?** Count the files and indirections between the call site and the code that does the work.
3. **Is there a smaller version?** A function, a lookup table or a parameter often gives most of the benefit.
4. **Can we add it later?** If the pattern can be introduced in an afternoon when needed, waiting is nearly free and avoids guessing wrong.

## Common mistakes

- **Treating pattern count as quality.** Reviewers and interviewers are more impressed by the simplest design that handles the real requirements.
- **Fixing a God object with a big-bang rewrite.** Extract one responsibility at a time, keeping the system working between steps. The safe mechanics are taught in [Refactoring and Legacy Code](#/course/refactoring-legacy-code).
- **Over-correcting.** "No patterns ever" is its own anti-pattern. When three exporters already exist and a fourth is due, a registry is the simple design.`,
          keyTerms: [
            { term: "Anti-pattern", definition: "A common response to a problem that seems reasonable but usually causes more problems than it solves." },
            { term: "God object", definition: "A class that knows and does too much, so most changes touch it." },
            { term: "Speculative generality", definition: "Abstractions added for future needs that have not arrived and may never arrive." },
          ],
          exercise: {
            type: "classify",
            title: "Justified, or over-engineered?",
            prompt: "Sort each design proposal by whether the pattern earns its place right now.",
            categories: ["Justified", "Over-engineered"],
            items: [
              { text: "A registry for exporters: three formats exist, two more are scheduled, and plugins must add their own.", category: "Justified" },
              { text: "An abstract Repository interface with one in-memory implementation, \"in case we add a database\".", category: "Over-engineered" },
              { text: "Command objects for whiteboard actions, because users need multi-step undo and redo.", category: "Justified" },
              { text: "A Builder for a Point class with x and y.", category: "Over-engineered" },
              { text: "An adapter around a payment provider whose responses use different units and error styles from the app.", category: "Justified" },
              { text: "A Singleton ConfigManager wrapping a constant object that never changes at runtime.", category: "Over-engineered" },
              { text: "A transition table for an order lifecycle with seven states and rules reviewed by the finance team.", category: "Justified" },
              { text: "A Strategy hierarchy for a tax rule with one branch that has not changed in four years.", category: "Over-engineered" },
            ],
            explain: "A pattern is justified when a concrete, current need exists: real variation, undo, a mismatched interface, a lifecycle that others must review. It is over-engineered when it serves an imagined future or wraps something that never varies.",
          },
          check: [
            {
              type: "single",
              prompt: "Which sign most strongly suggests a God object?",
              options: [
                "A class with many short, well-named methods",
                "A class that almost every feature change has to edit",
                "A class that is used by many other modules",
                "A class that has a long, descriptive name",
              ],
              answer: 1,
              feedback: [
                "Many methods can be fine if they share one responsibility.",
                "Correct. When unrelated changes all land in one class, it holds too many responsibilities.",
                "Being widely used is normal for a small, stable utility; what matters is how much it does.",
                "Name length says nothing about how many responsibilities a class holds.",
              ],
              explain: "The defining symptom is concentration of change: unrelated features all edit the same class.",
            },
            {
              type: "scenario",
              scenario: "In review, a colleague proposes replacing a 6-line `exportCsv(rows)` function with an `ExporterFactory`, an `Exporter` interface and a `CsvExporter` class. There is only one export format and none is planned.",
              prompt: "What is the most useful review comment?",
              options: [
                "Approve: factories are a widely recommended practice for exporters",
                "Ask for an abstract base class too, for a complete hierarchy",
                "Ask what concrete change it makes easier; keep the function for now",
                "Ask them to make ExporterFactory a singleton too",
              ],
              answer: 2,
              feedback: [
                "No pattern is a best practice in the abstract; it needs a problem to solve.",
                "More abstraction for one format deepens the speculative generality.",
                "Correct. Tie the pattern to a real change; until then the function is simpler and easy to evolve later.",
                "Adding global state makes the design harder to test, not better.",
              ],
              explain: "Patterns should address a concrete, current need. When the need arrives, introducing the pattern is quick.",
            },
          ],
          takeaways: [
            "God objects concentrate change; extract one responsibility at a time.",
            "Speculative generality and pattern-itis cost every reader for benefits that may never come.",
            "In JavaScript many patterns shrink to functions, closures and generators, but the ideas remain.",
          ],
        },
        {
          id: "refactoring-toward-and-away-from-patterns",
          title: "Refactoring toward and away from a pattern",
          objectives: [
            "Introduce a pattern in small, test-protected steps when real variation arrives",
            "Remove a pattern that no longer pays for itself",
            "Use tests as the safety net that makes both directions routine",
          ],
          body: `## The problem: designs must follow the requirements

Patterns are rarely right on day one. A function that was perfect for one export format becomes awkward at four, and a plugin system built for many integrations may end up with one. Good design is not choosing the right pattern up front; it is moving the code to the design the requirements *currently* need, cheaply and safely. That means you need to be able to refactor in both directions: **toward** a pattern when variation appears, and **away** from one when it has become dead weight.

This lesson works through one example of each. The general mechanics of refactoring (small steps, characterisation tests, seams in untested code) are taught in [Refactoring and Legacy Code](#/course/refactoring-legacy-code); here the focus is on the pattern decisions.

## A tiny test harness

Refactoring needs tests that pin down behaviour before you change structure. Here is a minimal harness so the examples run anywhere:

\`\`\`javascript
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? "pass " : "FAIL ") + name);
}
check("addition works", 1 + 1, 2);
// Output:
// pass addition works
\`\`\`

## Toward a pattern: from a switch to a strategy registry

A sales dashboard formats numbers for reports. It started with two cases and now has four, and the same \`switch\` appears in the PDF report too:

\`\`\`javascript
function formatValue(kind, value) {
  switch (kind) {
    case "money": return "€" + (value / 100).toFixed(2);
    case "percent": return Math.round(value * 100) + "%";
    case "count": return String(value);
    case "duration": return Math.floor(value / 60) + "m " + (value % 60) + "s";
    default: throw new Error("unknown kind " + kind);
  }
}
console.log(formatValue("duration", 135));
// Output:
// 2m 15s
\`\`\`

**Step 1: pin the behaviour.** Before changing anything, write tests for every case, including the error.

**Step 2: extract each branch into a function** with the same behaviour, and make the switch call them. Run the tests.

**Step 3: replace the switch with a lookup table.** Run the tests again.

**Step 4: point the second copy (the PDF report) at the same table** and delete its switch. Run the tests.

The result, with the tests that guarded every step:

\`\`\`javascript
function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log((ok ? "pass " : "FAIL ") + name);
}

const formatters = {
  money: (v) => "€" + (v / 100).toFixed(2),
  percent: (v) => Math.round(v * 100) + "%",
  count: (v) => String(v),
  duration: (v) => Math.floor(v / 60) + "m " + (v % 60) + "s",
};

function formatValue(kind, value) {
  if (!Object.hasOwn(formatters, kind)) throw new Error("unknown kind " + kind);
  return formatters[kind](value);
}

check("money", formatValue("money", 1999), "€19.99");
check("percent", formatValue("percent", 0.256), "26%");
check("count", formatValue("count", 42), "42");
check("duration", formatValue("duration", 135), "2m 15s");
let message = "";
try { formatValue("speed", 3); } catch (e) { message = e.message; }
check("unknown kind", message, "unknown kind speed");
// Output:
// pass money
// pass percent
// pass count
// pass duration
// pass unknown kind
\`\`\`

Every step left the program working. If a test had failed, the change since the last green run would be a few lines, so the cause would be obvious. Note the \`Object.hasOwn\` check: a plain object also inherits names such as \`constructor\`, so a bare \`formatters[kind]\` would accept a kind that the switch rejected. A \`Map\`, as in the Module 2 registry, avoids the problem too. Adding a fifth format is now one line in one place, and both reports get it.

## Away from a pattern: inlining a lonely strategy

The opposite case is just as common. Two years ago, a team built a \`ShippingCalculator\` that took a \`rateStrategy\` object "so we can support several carriers". Only one strategy was ever written, and every reader has to jump through three files to see a one-line formula.

\`\`\`javascript
function check(name, actual, expected) {
  console.log((JSON.stringify(actual) === JSON.stringify(expected) ? "pass " : "FAIL ") + name);
}

// After inlining: the single strategy's formula now lives where it is used.
class ShippingCalculator {
  quote(kg) {
    return 499 + Math.ceil(kg) * 150; // cents: base fee plus 1.50 per started kg
  }
}

const calc = new ShippingCalculator();
check("light parcel", calc.quote(0.4), 649);
check("heavy parcel", calc.quote(3.2), 1099);
// Output:
// pass light parcel
// pass heavy parcel
\`\`\`

The steps mirror the first example in reverse. Pin the behaviour with tests through the public \`quote\` method. Copy the strategy's formula into the calculator. Stop passing the strategy at the one place that constructs the calculator. Delete the strategy class and its interface. Run the tests after each step. The tests did not change at all, because they test behaviour, not structure. That is what makes refactoring in either direction cheap.

## When to refactor, and when not

- **Refactor toward a pattern when the pain is real:** the third copy of a switch, a second implementation that is actually being written, a bug caused by duplicated rules.
- **Refactor away when the pattern has no variation behind it** and readers pay for indirection with no return.
- **Do not refactor without tests** around the behaviour you are moving. If there are none, write characterisation tests first.
- **Prefer the smallest pattern that removes the pain.** In the first example a lookup table of functions was enough; a class hierarchy of formatter objects would have been heavier for no extra benefit.
- **Keep refactoring separate from behaviour changes.** Make the structural change in one commit or pull request, then add the new format in the next. Reviewers can then check each one properly.`,
          keyTerms: [
            { term: "Refactoring", definition: "Changing the structure of code without changing its observable behaviour." },
            { term: "Inline", definition: "Replacing an indirection, such as a strategy object or helper, with the code it contained." },
            { term: "Characterisation test", definition: "A test that records what code currently does, so that a refactoring can be checked against it." },
          ],
          exercise: {
            type: "order",
            title: "Safe steps toward a registry",
            prompt: "Two copies of a growing `switch` choose how notifications are sent (email, SMS, push). Put the refactoring steps in a safe order.",
            items: [
              "Write tests that pin the current behaviour of every case, including unknown types",
              "Extract each case's body into its own function and call those functions from the switch",
              "Run the tests to confirm the extracted functions behave the same while the switch still calls them",
              "Replace the switch with a lookup table of those functions",
              "Point the second copy of the switch at the same table and delete it",
              "Run the tests again, then add the new notification type in a separate change",
            ],
            explain: "Pin behaviour first, change structure in small steps with a test run after each, remove duplication, and only then make the behaviour change, separately, so each step is easy to verify and review.",
          },
          check: [
            {
              type: "single",
              prompt: "During a refactoring from a switch to a strategy table, a test fails after you replace the switch. What is the most effective next move?",
              options: [
                "Keep going and fix all failures at the end",
                "Delete the failing test since the code has changed shape",
                "Undo the last small step and redo it more carefully",
                "Add a try/catch so the failure no longer stops the program",
              ],
              answer: 2,
              feedback: [
                "Piling more changes on a red build makes the cause harder to find.",
                "Tests check behaviour, which a refactoring must not change; the test is telling you something.",
                "Correct. The cause lies in the last few lines; reverting and retrying is usually fastest.",
                "Hiding the failure changes behaviour and defeats the purpose of the test.",
              ],
              explain: "Small steps with a test run after each mean a failure always points at a tiny change.",
            },
            {
              type: "multi",
              prompt: "Which are good signals to refactor *away* from a pattern? Select all that apply.",
              options: [
                "An interface has had exactly one implementation for years",
                "The family of strategies grows by one or two every quarter",
                "Readers must open three files to find a one-line formula",
                "The pattern appears in a well-known book",
                "The plugin system's only plugin is the built-in one",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. An abstraction with nothing to vary over is pure indirection.",
                "A growing family is the reason the pattern exists; keep it.",
                "Correct. High reading cost with no variation behind it is the main argument for inlining.",
                "Being in a book is no argument either way; the code's actual needs are.",
                "Correct. A plugin mechanism with no external plugins is speculative generality.",
              ],
              explain: "Remove patterns that have no variation behind them and impose reading costs; keep the ones that serve real, growing needs.",
            },
          ],
          takeaways: [
            "Move code toward a pattern when real variation arrives, and away when it no longer exists.",
            "Pin behaviour with tests, change structure in small steps, and run the tests after each.",
            "Keep structural changes and behaviour changes in separate commits.",
          ],
        },
        {
          id: "communicating-designs",
          title: "Communicating designs: text UML, reviews and decisions",
          objectives: [
            "Draw readable text class and sequence diagrams",
            "Name patterns precisely in code review to speed up shared understanding",
            "Write a short design decision note that records a rejected alternative",
          ],
          body: `## The problem: designs that live in one head

A design that only its author understands is fragile. Reviewers approve what they cannot follow, new teammates reverse decisions they do not know were deliberate, and the same debate repeats every six months. Communicating a design is part of the work, not an extra. This lesson covers three lightweight tools that fit in a pull request or a README: text diagrams, pattern names in review, and short decision notes.

## Text class diagrams

UML (the Unified Modeling Language) defines a large notation for diagrams. You need only a small part of it, and you can draw it in plain text so it lives next to the code and shows up in diffs. A class diagram shows types, their important members and how they relate:

\`\`\`text
 +------------------+        +-------------------+
 | Editor           |        | History           |
 +------------------+  uses  +-------------------+
 | - doc: Group     |------->| - done: Command[] |
 | + run(cmd)       |        | + run(cmd)        |
 | + undo()         |        | + undo()          |
 | + on(evt, fn)    |        | + redo()          |
 +------------------+        +-------------------+
          |                           |
          | emits                     | stores
          v                           v
 +------------------+        +-------------------+
 | Emitter          |        | <<interface>>     |
 +------------------+        | Command           |
                             | + execute()       |
                             | + undo()          |
                             +-------------------+
                                ^             ^
                                | implements  |
                         +-----------+ +-------------+
                         | MoveShape | | RecolorShape|
                         +-----------+ +-------------+
\`\`\`

The conventions used here, which you should state in a legend the first time:

- \`+\` public and \`-\` private members; list only what helps the reader.
- An arrow with a label (\`uses\`, \`emits\`, \`stores\`) for dependencies.
- \`^\` with "implements" or "extends" for type relationships.
- \`<<interface>>\` for a role that several types fulfil; in JavaScript this is a documented shape, not a keyword.

Keep diagrams small: one diagram per question you want to answer ("how does undo work?"), not one diagram of the whole system.

## Text sequence diagrams

A class diagram shows structure; a **sequence diagram** shows one scenario over time. Time flows downwards, and each arrow is a call or a reply:

\`\`\`text
 User       Editor      History      MoveShape     Emitter
  |  drag     |            |             |            |
  |---------->|  run(cmd)  |             |            |
  |           |----------->|  execute()  |            |
  |           |            |------------>|            |
  |           |<-----------|             |            |
  |           |  emit("changed")         |            |
  |           |-------------------------------------->|
  |  Ctrl+Z   |            |             |            |
  |---------->|  undo()    |             |            |
  |           |----------->|  undo()     |            |
  |           |            |------------>|            |
  |           |<-----------|             |            |
  |           |  emit("changed")         |            |
  |           |-------------------------------------->|
\`\`\`

This is the same design as the class diagram: the editor passes the command to the history, then announces the change once the history returns. Undo changes the board too, so it is announced as well. Check your own diagrams against each other in this way, because each call between objects in a sequence diagram should match a method or a labelled arrow in the class diagram.

Sequence diagrams are the fastest way to answer "what happens when…?" questions in review, and drawing one often reveals a design problem, such as an object that calls back into its caller in a confusing loop.

## Naming patterns in code review

Pattern names are a shared vocabulary. Compare two review comments on the same code:

> "This wraps the client and adds a cache, but it doesn't forward \`release()\`."

> "This is a caching decorator, but it doesn't forward \`release()\`, so it isn't substitutable for the client."

The second comment tells the author what the wrapper is *for* and which rule it breaks, in one sentence. Use names to *explain*, not to impress: "consider a Strategy here" is helpful only if you also say what varies. Equally useful is naming the absence of a need: "this factory has one product; can we just call the constructor?"

In code, a short comment or a name such as \`withCaching\` or \`pricingStrategy\` tells future readers the intent. Do not put pattern names on everything; \`UserFactoryManagerImpl\` tells nobody anything.

## Documenting a design decision

When you choose one design over another for reasons that are not obvious from the code, write it down in a short note stored with the code. A simple structure:

- **Context:** the problem and the forces at play.
- **Decision:** what you chose.
- **Alternatives considered:** what you rejected, and why. A rejected pattern is often the most valuable part, because it stops the next person from "improving" the code back into it.
- **Consequences:** what gets easier, what gets harder, and what would make you revisit the decision.

For example: *"We considered the State pattern for document status, but behaviour differs only in allowed transitions, so we chose a transition table. Revisit if states start needing different edit behaviour."* Three sentences like that can save a week of rework. For architecture-level decisions, teams use a fuller format called an architecture decision record, covered in [Software Architecture and System Design](#/course/software-architecture-system-design).

## Common mistakes

- **Diagrams nobody updates.** Keep them small and near the code they describe, so changing the code reminds you to change the diagram.
- **Too much notation.** If readers need a UML reference to understand your diagram, simplify it.
- **Recording only the winner.** Without the alternatives, a decision note cannot answer "why didn't we just…?", which is the question it exists to answer.`,
          keyTerms: [
            { term: "Class diagram", definition: "A diagram of types, their key members and the relationships between them." },
            { term: "Sequence diagram", definition: "A diagram of the calls between objects over time for one scenario, with time flowing downwards." },
            { term: "Design decision note", definition: "A short record of a design choice: its context, the decision, the alternatives rejected and the consequences." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a decision note",
            prompt: `Pick a design decision from any exercise in this course, or from your own code. For example: a registry for exporters, a transition table instead of State objects, or keeping a plain conditional instead of Strategy.

Write a decision note of 120 to 200 words with the four headings Context, Decision, Alternatives considered and Consequences. Include at least one pattern you considered and rejected, and say what would make you revisit the decision. Then draw a small text diagram (class or sequence, at most 64 characters wide) that a reviewer would need to understand the decision.`,
            guidance: `A strong answer:

- states the **context** in terms of a concrete need (for example "three exporters exist and plugins must add more"), not general goals like "flexibility";
- names the **decision** precisely, using a pattern name only where it helps;
- explains why at least one **alternative** was rejected, with a reason tied to the context (for example "State objects would add a class per status while behaviour does not differ");
- lists **consequences** on both sides, including what becomes harder;
- names a **trigger to revisit** the decision, such as a second implementation being scheduled;
- includes a diagram that answers one question and stays small enough to read on a phone.`,
          },
          check: [
            {
              type: "single",
              prompt: "In a text sequence diagram, what does the vertical direction represent?",
              options: [
                "The inheritance hierarchy, with base classes at the top",
                "The passage of time, with earlier calls higher up",
                "How many instances of each class exist",
                "The importance of each object in the design",
              ],
              answer: 1,
              feedback: [
                "Inheritance belongs in class diagrams, not sequence diagrams.",
                "Correct. Each arrow lower down happens after those above it.",
                "Sequence diagrams do not show instance counts.",
                "Position does not encode importance.",
              ],
              explain: "Sequence diagrams show one scenario over time; time flows downwards.",
            },
            {
              type: "multi",
              prompt: "Which belong in a short design decision note? Select all that apply.",
              options: [
                "The problem and forces that led to the decision",
                "A complete listing of the source code involved",
                "Alternatives that were considered and why they were rejected",
                "The names of everyone who attended the meeting",
                "What would make the team revisit the decision",
              ],
              answers: [0, 2, 4],
              feedback: [
                "Correct. Context explains why the decision made sense at the time.",
                "The code lives in the repository; the note explains the reasoning the code cannot show.",
                "Correct. Rejected alternatives prevent the same debate from repeating.",
                "Attendance is not what future readers need to understand the design.",
                "Correct. A revisit trigger turns the note into guidance for the future.",
              ],
              explain: "A decision note captures context, the choice, rejected alternatives and consequences, including when to revisit.",
            },
          ],
          takeaways: [
            "Small text class and sequence diagrams live with the code and show up in diffs.",
            "Pattern names in review explain intent quickly when paired with what varies or what breaks.",
            "Record rejected alternatives and revisit triggers, not just the decision.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A `Platform` class has grown to 140 methods covering users, courses, payments, emails and reports. Every pull request edits it, and its tests take minutes to set up.",
            prompt: "What is the best plan?",
            options: [
              "Rewrite Platform from scratch as twelve new services over one sprint",
              "Extract one responsibility at a time, with tests around each move",
              "Split the file into five files that still define one Platform class",
              "Make Platform a singleton so everything shares a single instance",
            ],
            answer: 1,
            feedback: [
              "Big-bang rewrites of central classes are risky and stall feature work while they run.",
              "Correct. Gradual extraction keeps the system working and reduces the God object step by step.",
              "Splitting files without splitting responsibilities hides the problem rather than solving it.",
              "A singleton adds global state and does nothing about the responsibilities it holds.",
            ],
            explain: "God objects are fixed incrementally: one responsibility, with its data and tests, at a time.",
          },
          {
            type: "multi",
            prompt: "Which classic patterns often reduce to a plain function, closure or language feature in JavaScript? Select all that apply.",
            options: [
              "Strategy, as a function passed as an argument",
              "Iterator, as a generator used with for...of",
              "Composite, as a single flat array",
              "Command, as a closure or a data object with a handler",
              "Adapter, as renaming the variable that holds the client",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. First-class functions make a strategy class unnecessary in simple cases.",
              "Correct. Generators implement the iteration protocol directly.",
              "A flat array loses the part–whole structure; Composite is about nested trees.",
              "Correct. A closure captures an action; data plus handlers supports queues and logs.",
              "Renaming a variable converts nothing; an adapter still has to translate the interface.",
            ],
            explain: "Patterns built around passing behaviour or traversing collections shrink in JavaScript; structural translation and trees still need real code.",
          },
          {
            type: "order",
            prompt: "Put these steps for inlining a strategy that only ever had one implementation in a safe order.",
            items: [
              "Write tests through the public method that uses the strategy",
              "Copy the strategy's logic into the class that uses it",
              "Stop passing the strategy where the class is constructed",
              "Delete the strategy class and its interface",
              "Run the tests one last time, now that the strategy class is gone",
            ],
            explain: "Pin behaviour first, move the logic, remove the wiring, delete the dead code, and confirm with the same tests.",
          },
          {
            type: "single",
            prompt: "Which review comment uses a pattern name most helpfully?",
            options: [
              "\"Use more design patterns in this module; it feels procedural.\"",
              "\"This is basically a Strategy, I think.\"",
              "\"This proxy checks roles, but bulkDelete() bypasses it.\"",
              "\"Rename this class to PricingStrategyFactoryImpl.\"",
            ],
            answer: 2,
            feedback: [
              "More patterns is not a goal; the comment gives the author nothing to act on.",
              "Naming the pattern without saying what varies or what is wrong does not help the author.",
              "Correct. It names the intent (access control) and the specific way the code breaks it.",
              "Stacking pattern names into a class name obscures what the class actually does.",
            ],
            explain: "Use pattern names to communicate intent and a concrete problem, not as labels or goals.",
          },
          {
            type: "fill",
            prompt: "Adding interfaces, factories or plugin points for future needs that have not arrived is a smell called speculative ____.",
            accept: ["generality", "generalization", "generalisation"],
            explain: "Speculative generality makes code harder to read today for benefits that may never come.",
          },
          {
            type: "short",
            prompt: "Your team chose a transition table instead of the State pattern for an order lifecycle. Write the \"Alternatives considered\" section of the decision note in two to four sentences.",
            modelAnswer: "We considered the State pattern, with one object per order status. We rejected it because the statuses differ only in which transitions are allowed, not in how methods behave, so State objects would add a class per status without removing any conditionals. A table also lets the finance team review every legal transition in one place. We would revisit this if statuses start needing different behaviour, for example if editing an order worked differently once it is paid.",
            keyPoints: [
              "Names the rejected alternative explicitly (the State pattern)",
              "Gives a reason tied to the context: behaviour does not differ per state",
              "Mentions a benefit of the chosen table, such as reviewability",
              "States a condition under which the decision should be revisited",
            ],
          },
        ],
      },
    },
],
  project: {
    title: "Sketchboard: an extensible whiteboard editor core",
    brief: `Build the **core** of a collaborative whiteboard editor in JavaScript: the model and logic underneath a user interface, not the interface itself. Product teams will build a web canvas, a mobile app and an export service on top of your core, so it must be easy to extend without editing it, and every behaviour must be covered by tests that run without a browser.

The core manages a board made of shapes (at least sticky notes, rectangles and text) that can be nested inside groups. Users can add, move, recolour, group and delete elements, undo and redo any of these actions, and export the board in at least two formats. Other parts of the product need to know when the board changes.

Your design must use **at least four patterns, each of which earns its place**. Natural candidates are Command for undoable actions, Composite for groups, Observer for change notifications, Strategy or a registry for exporters, Decorator for cross-cutting concerns such as logging or permission checks, and a factory or registry for shape types. Using a pattern where a function would do counts against you, so justify each one.

**Deliverables**

1. A repository with the core as plain JavaScript (classes or functions, no framework) and a test suite you can run with one command. Any test runner is fine; Node's built-in test runner with \`assert.deepStrictEqual\` is a good default. The small \`check\` harness from Module 6 works for simple values, but it compares JSON text, so it misses differences such as \`NaN\` against \`null\`, and it does not set a failing exit code.
2. A \`DESIGN.md\` of 600–1,200 words containing: a text class diagram and at least one text sequence diagram (each at most 64 characters wide), a short section per pattern explaining what change it makes easier, and one **decision note** for a pattern you considered and **rejected**, with the reason and a revisit trigger.
3. A \`README.md\` that explains how to run the tests and shows a ten-line usage example.

Time is simulated: inject a clock wherever you need timestamps, so tests are deterministic.`,
    requirements: [
      "Shapes are created through a registry or factory keyed by type; registering a new shape type requires no edits to existing core files",
      "Groups can contain shapes and other groups to any depth, and bounds or counts are computed through one shared interface without type checks in client code; decide what an empty group returns, document it and test it",
      "Add, move, recolour, group and delete are commands; undo and redo restore the exact previous state, and any new command clears the redo history",
      "A sequence of moves made while dragging a selection can be undone in one step",
      "Observers can subscribe to change notifications and unsubscribe; a failing observer does not stop the others, and notifications are not sent for actions that fail",
      "At least two export formats (for example JSON and SVG text) are implemented as interchangeable strategies, and adding a format requires no edits to the exporter that selects them",
      "At least one cross-cutting concern (such as an action log or a read-only permission check) is added as a decorator or middleware without editing the command classes",
      "All time-dependent behaviour uses an injected clock, and the whole test suite runs without a browser or network",
    ],
    milestones: [
      {
        id: "model-and-composite",
        title: "Shapes, groups and the registry",
        description: "Model the board as a Composite of shapes and groups, and create shapes through a registry.",
        checks: [
          "A test builds a three-level nested group and asserts its bounding box and element count",
          "A test registers a new shape type in the test file and creates it without changing any core file",
          "Adding a group inside its own descendant is rejected with a clear error",
        ],
      },
      {
        id: "commands-and-history",
        title: "Commands with undo and redo",
        description: "Implement each user action as a command and add a history with undo, redo and grouped commands.",
        checks: [
          "Tests cover execute, undo and redo for every command type",
          "A test shows that a new command after an undo makes redo unavailable",
          "A test shows that a grouped drag of three shapes is undone by one undo call",
        ],
      },
      {
        id: "notifications-and-exports",
        title: "Change notifications and export strategies",
        description: "Let other components observe board changes and add at least two exporters chosen through a registry or strategy table.",
        checks: [
          "A test subscribes, unsubscribes and verifies no further notifications arrive",
          "A test shows that an observer which throws does not prevent other observers from being notified",
          "Both export formats are tested against expected output for the same small board",
        ],
      },
      {
        id: "cross-cutting-and-design-doc",
        title: "Cross-cutting concern and design document",
        description: "Add a decorator or middleware for logging or permissions, then write DESIGN.md with diagrams, pattern justifications and a rejected-pattern decision note.",
        checks: [
          "A read-only or logging wrapper is tested without modifying any command class",
          "DESIGN.md contains a class diagram, a sequence diagram for undo, and a decision note naming a rejected pattern",
          "A teammate or reviewer can follow the README to run the tests from a fresh clone",
        ],
      },
    ],
    testCases: [
      {
        name: "Undo restores exact state",
        steps: "Create a board with one note at (0, 0) in yellow. Move it by (40, 10), recolour it pink, then undo twice.",
        expected: "The note is back at (0, 0) and is yellow; redo once moves it to (40, 10) and leaves it yellow.",
      },
      {
        name: "New action clears redo",
        steps: "Add two notes, undo once, then add a rectangle.",
        expected: "Redo is unavailable and the board contains one note and one rectangle.",
      },
      {
        name: "Nested group bounds",
        steps: "Put a rectangle at (10, 10, 20×20) and a note at (100, 50, 30×30) into a group, nest that group in another group with a text at (0, 0, 5×5), and ask the outer group for its bounds.",
        expected: "The bounds are x 0, y 0, width 130, height 80, computed without any instanceof or type checks in the calling code.",
      },
      {
        name: "Observer isolation and unsubscribe",
        steps: "Subscribe three observers, the second of which throws. Move a shape. Unsubscribe the third observer and move the shape again.",
        expected: "Observers one and three receive the first change and the failure is reported; after unsubscribing, only observer one receives the second change.",
      },
      {
        name: "Adding an export format",
        steps: "In the test file, register a Markdown exporter that lists shape types, then export a board with two notes and a group.",
        expected: "The export succeeds through the same export call as the built-in formats, and no core file was modified.",
      },
      {
        name: "Read-only wrapper",
        steps: "Wrap the board's command runner in a read-only decorator for a viewer and try to delete a shape.",
        expected: "The delete is refused with a clear error, the board is unchanged, and no change notification is sent.",
      },
    ],
    rubric: [
      {
        criterion: "Pattern choice and justification",
        levels: {
          excellent: "At least four patterns, each tied in DESIGN.md to a concrete change it makes easier; nothing is a pattern that should be a function.",
          proficient: "Four patterns are used and mostly justified; one is weaker or slightly over-engineered.",
          developing: "Patterns are present but unjustified, forced, or fewer than four.",
        },
      },
      {
        criterion: "Correctness of undo, redo and grouping",
        levels: {
          excellent: "Undo and redo restore exact state for every command, grouped actions undo in one step, and edge cases (empty history, redo after new action) are tested.",
          proficient: "Undo and redo work for all commands; one edge case is untested.",
          developing: "Some commands cannot be undone correctly, or redo behaves inconsistently.",
        },
      },
      {
        criterion: "Extensibility without modification",
        levels: {
          excellent: "New shape types, exporters and cross-cutting wrappers are added in tests without editing core files, and the tests prove it.",
          proficient: "Most extension points work without edits; one requires a small change to core code.",
          developing: "Adding a type or format requires editing switches or conditionals in the core.",
        },
      },
      {
        criterion: "Test suite quality",
        levels: {
          excellent: "Tests are deterministic (injected clock), fast, organised by behaviour, and cover each requirement and test case above.",
          proficient: "Tests cover the main behaviours and run reliably; a few requirements are only partly covered.",
          developing: "Tests are sparse, depend on real time or order, or fail intermittently.",
        },
      },
      {
        criterion: "Encapsulation and responsibilities",
        levels: {
          excellent: "Each class has a clear responsibility, invariants are enforced inside objects, and no internal arrays or state leak to callers.",
          proficient: "Responsibilities are mostly clear; one class does slightly too much or leaks a reference.",
          developing: "A central class does most of the work, or callers routinely modify internal state directly.",
        },
      },
      {
        criterion: "Design communication",
        levels: {
          excellent: "DESIGN.md has accurate, readable class and sequence diagrams, a convincing rejected-pattern decision note with a revisit trigger, and a README a newcomer can follow.",
          proficient: "Diagrams and decision note are present and mostly accurate; some explanations are thin.",
          developing: "Diagrams are missing, inaccurate or unreadable, or no rejected alternative is recorded.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Add a State machine for the editor's tool modes (select, draw, text) and justify table versus State objects in DESIGN.md",
      "Store commands as plain data so a session can be saved and replayed to rebuild the board exactly",
      "Add a lazy-loading proxy for image shapes whose pixel data is only loaded when first exported",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A course platform stores `enrolment.status` as a public field. The rule \"you cannot complete a course you have not started\" is checked in two of the five places that set the status.",
        prompt: "Which change addresses the root cause?",
        options: [
          "Add the missing check to the other three places",
          "Give Enrolment start() and complete() methods that enforce the rule; make status private",
          "Add a database trigger that logs invalid status values",
          "Write a weekly report that lists enrolments in impossible states",
        ],
        answer: 1,
        feedback: [
          "This fixes today's callers but leaves the rule scattered, so the next caller can skip it again.",
          "Correct. Putting the invariant inside the object, behind its own methods, protects every caller.",
          "Logging invalid values detects the problem after the fact instead of preventing it.",
          "A report finds bad data later; it does not stop it from being created.",
        ],
        explain: "Encapsulate the state and enforce the invariant in the object that owns it.",
      },
      {
        type: "single",
        prompt: "A subclass overrides `add()` and `addAll()` to count items, and the count doubles. What is the underlying cause?",
        options: [
          "The base addAll() calls add(), which runs the override",
          "JavaScript runs each overridden method twice",
          "Private fields in the base class are copied into each subclass instance",
          "The subclass forgot to call its constructor",
        ],
        answer: 0,
        feedback: [
          "Correct. The subclass depends on an implementation detail of the base class: the fragile base class problem.",
          "Overridden methods run once per call; the second call comes from the base class itself.",
          "Private fields are not copied, and they would not cause double counting.",
          "A missing constructor call would throw, not double a count.",
        ],
        explain: "Self-calls inside a base class reach subclass overrides. Composition avoids depending on such details.",
      },
      {
        type: "multi",
        prompt: "A `ReportService` calls `new PdfRenderer()` and `Clock.getInstance().now()` inside its methods. Which SOLID principles and practices point toward changing this? Select all that apply.",
        options: [
          "Dependency inversion: depend on a renderer abstraction rather than a concrete class",
          "Liskov substitution: PdfRenderer must extend ReportService",
          "Dependency injection: pass the renderer and clock in through the constructor",
          "Interface segregation: ReportService should implement every renderer method",
          "Testability: a fixed fake clock makes date-based reports deterministic",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct. High-level report policy should not depend on a concrete low-level renderer.",
          "LSP is about subtypes keeping promises; nothing here needs inheritance.",
          "Correct. Injection makes both dependencies visible and replaceable.",
          "ISP argues for narrower dependencies, not for implementing extra methods.",
          "Correct. Hidden time dependencies are a classic source of flaky tests.",
        ],
        explain: "Concrete construction and singleton lookups inside policy code hide dependencies; inversion and injection fix that.",
      },
      {
        type: "code",
        prompt: "Complete the registry so that registering the same shape kind twice is refused.",
        language: "javascript",
        code: `class ShapeRegistry {
  #factories = new Map();
  register(kind, factory) {
    if (this.#factories.____(kind)) throw new Error(kind + " is already registered");
    this.#factories.set(kind, factory);
  }
}
const shapes = new ShapeRegistry();
shapes.register("note", () => ({ kind: "note" }));
try { shapes.register("note", () => ({})); } catch (e) { console.log(e.message); }`,
        accept: ["has", "get"],
        explain: "Map.prototype.has checks whether a key is already present, so a duplicate registration fails loudly instead of silently replacing a working factory. get works here too, because a factory function is always truthy, but has states the intent.",
      },
      {
        type: "single",
        prompt: "Your app expects `storage.save(key, text)` but the new cloud SDK offers `putObject({ Bucket, Key, Body })` and returns error codes instead of throwing. Which pattern fits?",
        options: [
          "Facade",
          "Adapter",
          "Composite",
          "Template Method",
        ],
        answer: 1,
        feedback: [
          "A facade simplifies a multi-object subsystem; here one object has the wrong interface.",
          "Correct. An adapter converts the SDK's interface and error style into the one the app expects.",
          "Composite is for part–whole trees.",
          "Template Method fixes an algorithm's steps; it does not translate interfaces.",
        ],
        explain: "Adapter converts one interface into another, including how errors are reported.",
      },
      {
        type: "debug",
        prompt: "This caching decorator returns the first product's price for every product. Click the faulty line.",
        language: "javascript",
        code: `function withCache(service) {
  const cache = new Map();
  return {
    price(sku) {
      const key = "price";
      if (!cache.has(key)) cache.set(key, service.price(sku));
      return cache.get(key);
    },
  };
}
const shop = withCache({ price: (sku) => sku.length * 100 });
console.log(shop.price("mug"), shop.price("lamp"));`,
        answerLine: 5,
        fix: "const key = sku;",
        explain: "The cache key ignores the argument, so every product shares one cached price. The key must include the sku.",
      },
      {
        type: "scenario",
        scenario: "A navigation menu has links and submenus nested several levels deep. The app needs to render it, count links, find a link by URL and disable items by permission, and new item types (dividers, badges) are planned.",
        prompt: "Which design fits best?",
        options: [
          "One recursive function per operation that checks each node's type",
          "A Composite where every node type shares render, count and find",
          "A Singleton MenuManager holding a flat array of every item",
          "A Chain of Responsibility that passes each operation along the items",
        ],
        answer: 1,
        feedback: [
          "With four operations and new node types planned, every function would need a new branch for each type.",
          "Correct. A long-lived tree with several operations and growing node types is where Composite pays off.",
          "A flat array loses the nesting, and a singleton adds global state.",
          "A chain lets one handler deal with a request; menu operations need to combine results from the whole tree.",
        ],
        explain: "Composite suits long-lived trees with several operations and growing node types.",
      },
      {
        type: "multi",
        prompt: "Which are real risks of the Observer pattern? Select all that apply.",
        options: [
          "Listeners that are never unsubscribed keep objects alive",
          "The subject must import and know about every observer",
          "Code may come to depend on the order in which listeners were added",
          "Observers cannot receive any data that describes what changed",
          "One listener's exception can stop later listeners if errors are not handled",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Correct. Lapsed listeners are the classic Observer memory leak.",
          "The point of Observer is that the subject does not know its observers.",
          "Correct. Relying on subscription order hides a dependency between listeners.",
          "Emitters typically pass event data to every listener.",
          "Correct. Decide deliberately whether to isolate or propagate listener errors.",
        ],
        explain: "Observer decouples the subject but brings leaks, ordering assumptions and error propagation to manage.",
      },
      {
        type: "single",
        prompt: "In an undo/redo history, why must running a new command clear the redo stack?",
        options: [
          "Redo commands would be replayed onto a state they were not recorded against",
          "JavaScript arrays cannot hold more than one stack of commands",
          "Undo stacks are limited to ten items by convention",
          "The new command would otherwise be undone immediately",
        ],
        answer: 0,
        feedback: [
          "Correct. After a new action, the undone branch no longer matches the current state.",
          "Arrays have no such limit; the reason is about state consistency.",
          "There is no such convention, and it would not explain clearing redo.",
          "Clearing redo does not affect whether the new command stays applied.",
        ],
        explain: "Redo replays actions against the state they came from. A new action creates a different history, so the old redo branch is invalid.",
      },
      {
        type: "fill",
        prompt: "When behaviour differs substantially between the stages of an object's lifecycle, each stage can be an object with the same methods. This is the ____ pattern.",
        accept: ["State", "state pattern"],
        explain: "The State pattern delegates to an object for the current state; a transition table is lighter when only allowed moves differ.",
      },
      {
        type: "order",
        prompt: "A request passes through `compose([logger, auth, validate], apply)`. Put the events in the order they happen for a request that passes every check.",
        items: [
          "logger runs its code before next()",
          "auth checks permission and calls next()",
          "validate checks the input and calls next()",
          "apply performs the operation and returns a result",
          "logger runs its code after next() returns",
        ],
        explain: "Middleware forms an onion: each layer runs on the way in, the final handler runs, and outer layers resume on the way out.",
      },
      {
        type: "scenario",
        scenario: "A pull request introduces a `NotificationStrategyFactory`, an abstract `NotificationStrategy` and an `EmailNotificationStrategy`. Email is the only channel and no other is planned.",
        prompt: "What is the best review outcome?",
        options: [
          "Approve: the abstraction will be needed eventually",
          "Ask for a Singleton around the factory to avoid duplicate instances",
          "Ask for a plain sendEmail function until a second channel is real",
          "Ask for a builder to construct each strategy",
        ],
        answer: 2,
        feedback: [
          "\"Eventually\" is speculation; the abstraction costs every reader now.",
          "A singleton adds global state to an abstraction that should not exist yet.",
          "Correct. Introduce the pattern when variation actually arrives; it takes little time then.",
          "More machinery deepens the over-engineering.",
        ],
        explain: "Speculative generality: wait for real variation before adding pattern machinery.",
      },
      {
        type: "short",
        prompt: "Explain, in three or four sentences, why the same Template Method design might be written as a function with a hooks object in JavaScript, and when you would keep the class version.",
        modelAnswer: "Template Method fixes the order of steps in a base class and lets subclasses supply some steps, which ties subclasses to the base class through inheritance. In JavaScript, functions are values, so a plain function can fix the same order and receive the varying steps as a hooks object, which avoids subclasses and makes each step easy to test alone. I would keep the class version when a framework expects me to extend its base class, or when the steps share a lot of state that would be awkward to pass between separate functions.",
        keyPoints: [
          "Both versions fix the order of steps while letting some steps vary",
          "The class version relies on inheritance and its coupling to the base class",
          "A hooks object works because JavaScript functions are first-class values",
          "Keep the class version for framework base classes or heavily shared state",
        ],
      },
      {
        type: "single",
        prompt: "What is the main purpose of the \"Alternatives considered\" section in a design decision note?",
        options: [
          "To show that the team worked hard on the decision",
          "To list every pattern in the catalogue for reference",
          "To record why the other options were rejected",
          "To assign blame if the chosen design later fails",
        ],
        answer: 2,
        feedback: [
          "Effort is not what future readers need; reasons are.",
          "A catalogue listing adds noise without explaining this decision.",
          "Correct. Recorded reasons stop future teammates from reverting a deliberate choice without understanding it.",
          "Decision notes exist to share reasoning, not to assign blame.",
        ],
        explain: "Rejected alternatives with reasons answer \"why didn't we just…?\" and prevent rework.",
      },
    ],
  },
};
