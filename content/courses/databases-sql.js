export default {
  id: "databases-sql",
  version: 1,
  status: "published",
  title: "Databases and SQL",
  subtitle: "Store, query and protect data with SQLite and standard SQL",
  summary:
    "Learn how relational databases organise data, write SQL to query, summarise and join tables, change data safely, and design schemas that stay correct as they grow.",
  description: `Almost every application you use keeps its data in a database, and most of those databases speak SQL. This course teaches you to think in tables and to write SQL that answers real questions correctly, not just queries that happen to run.

You will work with two small, realistic databases, a college (students, courses, enrollments) and an online stationery shop (customers, products, orders). Every query exercise runs for real in SQLite inside your browser, and your result is compared with the correct one. Along the way you will meet the classic traps, such as NULL comparisons, missing WHERE clauses, duplicated rows from joins and SQL injection, and learn why they happen.

The course uses SQLite because it needs no server, but the SQL you learn is standard. Where PostgreSQL or MySQL behave differently, the lessons say so. You finish by designing and building a library-loans database with constraints, sample data and a set of reporting queries.`,
  school: "cs",
  level: "beginner",
  audience: "Beginners who want to store and query data confidently, whether they are learning to code, analysing data or building their first application.",
  updated: "2026-12",
  tags: ["sql", "databases", "sqlite", "postgresql", "relational model", "joins", "aggregation", "schema design", "transactions", "indexes", "sql injection"],
  skills: [
    "Write SELECT queries that filter, sort and match patterns",
    "Handle NULL values correctly in comparisons and aggregates",
    "Summarise data with aggregate functions, GROUP BY and HAVING",
    "Combine tables with INNER and LEFT joins without duplicating results",
    "Insert, update and delete data safely inside transactions",
    "Design normalised schemas with primary keys, foreign keys and constraints",
    "Decide when an index helps and use parameterised queries to prevent SQL injection",
  ],
  objectives: [
    "Explain why applications use databases instead of files or spreadsheets, including ACID guarantees",
    "Read and describe a relational schema: tables, columns, types, primary keys and foreign keys",
    "Write correct SELECT queries using WHERE, ORDER BY, LIMIT, DISTINCT, LIKE and IS NULL",
    "Summarise and combine data with aggregate functions, GROUP BY, HAVING, joins, subqueries and CASE",
    "Change data with INSERT, UPDATE and DELETE without damaging unrelated rows",
    "Design a small normalised schema with constraints that protect data quality",
    "Use indexes, transactions and parameterised queries appropriately",
  ],
  prerequisites: { courses: [], knowledge: ["Comfortable using a web browser and typing text", "Basic arithmetic, such as averages and percentages", "For lesson 5.3 and the capstone README: reading and adapting a few lines of JavaScript or Python (Programming Fundamentals or Python for Beginners covers this)"] },
  resources: [
    { title: "SQL As Understood By SQLite", url: "https://www.sqlite.org/lang.html", note: "Official reference for every SQL statement SQLite supports" },
    { title: "Datatypes In SQLite", url: "https://www.sqlite.org/datatype3.html", note: "How SQLite's flexible typing and type affinity work" },
    { title: "SQLite Foreign Key Support", url: "https://www.sqlite.org/foreignkeys.html", note: "Including why foreign keys must be switched on per connection" },
    { title: "PostgreSQL Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", note: "Official tutorial for a popular server database" },
    { title: "OWASP SQL Injection Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", note: "Defensive guidance on parameterised queries and related measures" },
    { title: "Database normalization (Wikipedia)", url: "https://en.wikipedia.org/wiki/Database_normalization", note: "Background on normal forms" },
  ],
  glossary: [
    { term: "Database management system (DBMS)", definition: "Software that stores data, enforces rules about it, answers queries and coordinates many users. SQLite, PostgreSQL and MySQL are examples." },
    { term: "SQL", definition: "Structured Query Language: the standard language for defining, querying and changing data in relational databases." },
    { term: "Table", definition: "A named set of rows that all share the same columns." },
    { term: "Row", definition: "One record in a table, such as one student or one order." },
    { term: "Column", definition: "One named attribute that every row in a table has, such as name or price." },
    { term: "Schema", definition: "The structure of a database: its tables, columns, types, keys and constraints." },
    { term: "Primary key", definition: "A column, or set of columns, whose value uniquely identifies each row in a table." },
    { term: "Foreign key", definition: "A column whose values must match the primary key of a row in another table, linking the two tables." },
    { term: "NULL", definition: "A marker meaning a value is missing or unknown. It is not zero and not an empty string." },
    { term: "Aggregate function", definition: "A function such as COUNT, SUM or AVG that combines many rows into one value." },
    { term: "Join", definition: "Combining rows from two tables by pairing rows that satisfy a condition, usually matching keys." },
    { term: "Constraint", definition: "A rule declared in the schema, such as NOT NULL or UNIQUE, that the database enforces on every change." },
    { term: "Normalisation", definition: "Organising tables so each fact is stored once, which prevents contradictory copies of the same data." },
    { term: "Index", definition: "An extra data structure that lets the database find rows by a column's value without reading the whole table." },
    { term: "Transaction", definition: "A group of statements that succeed or fail as one unit." },
    { term: "ACID", definition: "Atomicity, Consistency, Isolation, Durability: the guarantees a transactional database gives about changes." },
    { term: "SQL injection", definition: "A vulnerability where untrusted input is pasted into SQL text and changes the meaning of the query." },
    { term: "Parameterised query", definition: "A query whose values are sent separately from the SQL text through placeholders, so input is never interpreted as SQL." },
  ],
  modules: [
    {
      id: "foundations",
      title: "Foundations: why databases and the relational model",
      summary: "What a database gives you that files and spreadsheets do not, how relational tables are structured, and how to read data with your first SELECT.",
      lessons: [
        {
          id: "why-databases",
          title: "Why databases exist",
          objectives: [
            "Explain the problems that appear when shared data lives in files or spreadsheets",
            "Describe what a database management system does and where SQL fits",
            "Explain atomicity, consistency, isolation and durability in everyday terms",
          ],
          body: `Imagine a small online stationery shop that tracks its orders in a spreadsheet. Each row is an order: the customer's name, their country, the products, the total and the status. For the first few weeks this works. Then the problems start.

## Where spreadsheets and files break down

- **Duplicated facts drift apart.** Nadia appears on twelve rows. When she moves country, someone updates three of them. Now the spreadsheet says two different things about the same person, and nobody knows which is true.
- **Nothing enforces the rules.** A tired colleague types "twelve" in the price column, or leaves the status blank. The spreadsheet accepts it, and the monthly total is quietly wrong.
- **Two people, one file.** Two staff members edit the file at the same time. Whoever saves last silently overwrites the other's changes.
- **Half-finished work.** The laptop crashes while someone is recording an order and reducing stock. The order is saved but the stock is not, so the shop sells a pen it does not have.
- **Questions take manual effort.** "Which customers ordered more than twice this month?" means sorting, filtering and counting by hand, and doing it again next month.

None of these is a problem for one person keeping a personal list. They become serious as soon as data is shared, important, or changed by software.

## What a database management system does

A **database management system (DBMS)** is software that stores data and takes responsibility for it. It:

- stores data in a defined structure, called a **schema**, so every order has the same fields;
- enforces **rules** you declare, such as "price must be a number of zero or more";
- lets many users and programs read and write at the same time without corrupting the data;
- recovers to a consistent state after a crash;
- answers questions you ask in a query language.

That language is **SQL** (Structured Query Language, often pronounced "sequel" or "S-Q-L"). SQL is *declarative*: you describe the result you want, and the database works out how to get it.

\`\`\`sql
SELECT name, price
FROM products
WHERE stock > 0;
\`\`\`

This says *what* you want (names and prices of products in stock), not *how* to find them. The database decides whether to read every row or use a shortcut.

A common misconception is that SQL *is* a database. SQL is the language. **SQLite**, **PostgreSQL** and **MySQL** are database systems that understand it, each with small differences called *dialects*. SQLite is a library that keeps a whole database in a single file and runs inside your application. It is built into phones and web browsers, so "databases are only for big companies" is also a myth. PostgreSQL and MySQL run as separate server programs that many clients connect to over a network. This course uses SQLite, and points out where the others differ.

## ACID: the promises behind a transaction

A **transaction** is a group of changes that belong together, such as "record the order and reduce the stock". Databases that support transactions give four guarantees, known as **ACID**:

| Property | Plain-English promise | Shop example |
|---|---|---|
| **Atomicity** | All of the changes happen, or none do | A crash mid-order never leaves an order recorded without its stock reduced |
| **Consistency** | Every change leaves the data obeying the declared rules | An update that would make stock negative is rejected |
| **Isolation** | Transactions running at the same time do not see each other's half-finished work | A report running during checkout never sees an order without its items |
| **Durability** | Once the database confirms a change, it survives a crash or power cut | A confirmed order is still there after a restart |

:::key Why this matters
A spreadsheet stores values. A database stores values *and* protects their meaning: structure, rules, safe sharing and crash recovery. Those protections are why applications are built on databases.
:::

You will see each ACID property again later, when you change data and use transactions directly. For now, the important idea is that a database lets you state rules once and have them enforced for every user and every program, every time.`,
          keyTerms: [
            { term: "DBMS", definition: "Database management system: software that stores data, enforces its rules and answers queries." },
            { term: "Declarative language", definition: "A language in which you describe the result you want rather than the steps to produce it." },
            { term: "ACID", definition: "Atomicity, Consistency, Isolation, Durability: guarantees about how transactions behave." },
          ],
          exercise: {
            type: "classify",
            title: "Which ACID property is this?",
            prompt: "Sort each situation into the ACID property it best illustrates.",
            categories: ["Atomicity", "Consistency", "Isolation", "Durability"],
            items: [
              { text: "A power cut during a bank transfer leaves both accounts unchanged, rather than one debited and the other not", category: "Atomicity" },
              { text: "If one step of checkout fails, the steps already done are undone", category: "Atomicity" },
              { text: "An update that would set a product's stock below zero is rejected", category: "Consistency" },
              { text: "A grade of 140 is refused because the column only allows 0 to 100", category: "Consistency" },
              { text: "A report running while orders are placed never sees an order without its items", category: "Isolation" },
              { text: "A report started before a sale does not see that sale's half-written rows", category: "Isolation" },
              { text: "After the app says \"Order confirmed\", the order is still there when the server restarts", category: "Durability" },
              { text: "A committed change is safely written to storage, not just held in memory", category: "Durability" },
            ],
            explain:
              "Atomicity is all-or-nothing. Consistency means declared rules always hold. Isolation keeps concurrent transactions from seeing each other's partial work. Durability means confirmed changes survive failures.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement about SQL and SQLite is accurate?",
              options: [
                "SQL is a language; SQLite is one database system that understands it",
                "SQL and SQLite are two names for the same product",
                "SQLite is a language and SQL is the file format it uses",
                "SQL works with server databases such as PostgreSQL, not embedded ones",
              ],
              answer: 0,
              feedback: [
                "Correct: SQL is the query language, and SQLite, PostgreSQL and MySQL are systems that implement it.",
                "They are different things. SQL is a standard language implemented by many products.",
                "It is the other way round: SQL is the language, SQLite is the engine.",
                "SQLite is not a server, and it uses SQL. SQL works with embedded and server databases alike.",
              ],
              explain: "SQL is the standard language; SQLite, PostgreSQL and MySQL are database systems with their own dialects of it.",
            },
            {
              type: "scenario",
              scenario: "A team keeps customer details on every row of an orders spreadsheet. After a customer changes their email, some rows show the old address and some show the new one.",
              prompt: "What is the root cause of this problem?",
              options: [
                "One fact is stored in many places",
                "The spreadsheet has grown too long for anyone to keep up to date",
                "Spreadsheets do not support editing many rows at once",
                "The orders were not sorted by customer before editing",
              ],
              answer: 0,
              feedback: [
                "Correct: duplicated facts must all be updated together, and in practice they rarely are.",
                "Length is not the issue. Even a short sheet with repeated facts can contradict itself.",
                "Find-and-replace can edit many rows. The trouble is that every copy has to be found and changed.",
                "Sorting makes the copies easier to spot, but each one still has to change. The repetition is the cause.",
              ],
              explain: "When one fact is stored many times, every copy must change together. Databases avoid this by storing each fact once, as you will see in schema design.",
            },
          ],
          takeaways: [
            "Files and spreadsheets struggle with shared data: duplicated facts drift, rules are not enforced and concurrent edits collide.",
            "A DBMS stores structured data, enforces rules, handles concurrent users and recovers from crashes.",
            "SQL is a declarative language; SQLite, PostgreSQL and MySQL are systems that speak dialects of it.",
            "ACID describes the all-or-nothing, rule-preserving, isolated and durable behaviour of transactions.",
          ],
          resources: [{ title: "ACID (Wikipedia)", url: "https://en.wikipedia.org/wiki/ACID", note: "Background on the four transaction properties" }],
        },
        {
          id: "tables-and-keys",
          title: "Tables, columns, types and keys",
          objectives: [
            "Describe a relational table in terms of rows, columns and types",
            "Explain how SQLite's flexible typing differs from PostgreSQL",
            "Identify primary keys, composite keys and foreign keys in a schema",
          ],
          body: `A **relational database** stores data in **tables**. Each table describes one kind of thing, such as students, courses or orders. The design comes from the *relational model*, proposed by Edgar F. Codd in 1970, and it is still the foundation of SQLite, PostgreSQL and MySQL.

## Rows, columns and the schema

Here is part of the \`students\` table from the school database you will use throughout this course:

| id | name | email | year | city |
|---|---|---|---|---|
| 1 | Amara Okafor | amara@example.edu | 2 | Lagos |
| 2 | Ben Carter | ben@example.edu | 1 | Leeds |
| 6 | Farah Haddad | farah@example.edu | 1 | NULL |

- A **row** is one record: one student.
- A **column** is one attribute every row has, such as \`email\`.
- Each cell holds **one value**. You would not put two email addresses in one cell.
- \`NULL\` marks a missing value. Farah's city is unknown.

The structure is defined with \`CREATE TABLE\`, and that definition is part of the **schema**:

\`\`\`sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  year INTEGER NOT NULL CHECK (year BETWEEN 1 AND 4),
  city TEXT
);
\`\`\`

A common misconception is that a table is like a spreadsheet, where row 3 is "the third student". In the relational model, rows have **no built-in order**. The database may return them in any order it finds convenient, and that order can change. If order matters, you ask for it with \`ORDER BY\`, which you will meet soon. Rows are identified by their **key**, not by their position.

## Types, and how SQLite differs

Each column has a **type**. SQLite stores values in five *storage classes*: \`NULL\`, \`INTEGER\`, \`REAL\` (decimal numbers), \`TEXT\` and \`BLOB\` (raw bytes). SQLite has no separate date type. Dates are usually stored as text in the ISO format \`'2025-09-01'\`, which sorts correctly.

SQLite's typing is unusually flexible. A column's declared type is a *preference*, called **type affinity**, rather than a strict rule. In an ordinary SQLite table, a column declared \`INTEGER\` will accept the text \`'abc'\` and store it as text. PostgreSQL would reject that value with an error. Since version 3.37, SQLite also supports \`STRICT\` tables that reject mismatched types. The lesson: don't rely on a declared type alone to keep bad data out. Use constraints such as \`CHECK\`, which you will meet later.

## Primary keys

A **primary key** is a column whose value uniquely identifies each row. In \`students\`, that is \`id\`. A good primary key is:

- **unique**: no two rows share it;
- **always present**: never NULL;
- **stable**: it never needs to change.

Why not use \`name\`? Two students can share a name. Why not \`email\`? People change their email address, and every reference to the old value would then need updating. A meaningless number such as \`id\` (a *surrogate key*) avoids both problems. In SQLite, a column declared \`INTEGER PRIMARY KEY\` is filled in automatically if you leave it out when inserting. PostgreSQL uses \`GENERATED ALWAYS AS IDENTITY\` for the same purpose, and MySQL uses \`AUTO_INCREMENT\`.

Sometimes no single column is enough. In the shop database, \`order_items\` records which products are in which order:

\`\`\`sql
CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
\`\`\`

Here the **composite primary key** \`(order_id, product_id)\` says each product appears at most once per order. The quantity column handles "three of the same notebook".

## Foreign keys link tables

The school database splits data across three tables: \`students\`, \`courses\` and \`enrollments\`. An enrollment row does not repeat the student's name. It stores \`student_id\`, which **refers to** a row in \`students\`:

\`\`\`sql
student_id INTEGER NOT NULL REFERENCES students(id)
\`\`\`

\`student_id\` is a **foreign key**. It says "this value must be the \`id\` of an existing student". Storing the name once in \`students\` and pointing to it everywhere else means a name change happens in exactly one place.

:::warning SQLite dialect note
SQLite only enforces foreign keys after \`PRAGMA foreign_keys = ON;\` is run on each connection. PostgreSQL, and MySQL's default InnoDB engine, enforce them automatically. The course's SQL lab turns this on for you.
:::`,
          keyTerms: [
            { term: "Relational model", definition: "A way of organising data as tables of rows and columns, linked by keys." },
            { term: "Type affinity", definition: "SQLite's preferred type for a column, used to convert values where possible rather than to reject them." },
            { term: "Surrogate key", definition: "A meaningless identifier, usually a number, used as a primary key instead of real-world data." },
            { term: "Composite key", definition: "A primary key made of two or more columns together." },
          ],
          exercise: {
            type: "match",
            title: "Match the column to its role",
            prompt: "Match each column (or column set) from the school and shop databases to the role it plays.",
            pairs: [
              ["students.id", "Primary key: a unique, stable identifier for each student"],
              ["enrollments.student_id", "Foreign key: must match the id of a row in another table"],
              ["order_items (order_id, product_id)", "Composite primary key: two columns that together identify a row"],
              ["students.email", "UNIQUE column: no two rows may share it, but it is not the main identifier"],
              ["enrollments.grade", "Nullable column: the value may be missing"],
            ],
            explain:
              "The primary key identifies a row, a foreign key points to another table's primary key, a composite key uses several columns together, UNIQUE forbids duplicates, and a column without NOT NULL may hold NULL.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is students.id a better primary key than students.email?",
              options: [
                "An id never changes; an email address can",
                "Emails are too long to be used efficiently as a key",
                "Text columns cannot be unique",
                "The id column is listed first in the table",
              ],
              answer: 0,
              feedback: [
                "Correct: keys are copied into other tables as foreign keys, so a key that changes would need updating everywhere.",
                "Databases store and index long text easily. Length is not the problem.",
                "Text columns can be UNIQUE: email is declared UNIQUE in this very table.",
                "Column order has no effect on which column makes a good key.",
              ],
              explain: "Primary keys should be stable. An email can change, and every foreign key holding the old value would then be wrong.",
            },
            {
              type: "multi",
              prompt: "Which statements about rows in a relational table are true? Select all that apply.",
              options: [
                "Rows have no guaranteed order unless you ask for one",
                "Each row is identified by its primary key",
                "Row 1 is always the first row inserted",
                "Each cell can hold a list of values if you separate them with commas",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: without ORDER BY the database may return rows in any order.",
                "Correct: identity comes from the key, not the position.",
                "Position is not identity, and results are not guaranteed to come back in insertion order.",
                "A packed list breaks first normal form: you cannot reliably filter or join on part of a cell.",
              ],
              explain: "Relational tables are unordered sets of rows identified by keys, with one value per cell.",
            },
          ],
          takeaways: [
            "A table holds one kind of thing: rows are records, columns are attributes, and each cell holds one value.",
            "Rows have no built-in order; identity comes from the primary key.",
            "SQLite types are flexible preferences, unlike PostgreSQL's strict types, so constraints matter.",
            "Foreign keys store a reference to another table's primary key instead of copying its data.",
          ],
          resources: [{ title: "Datatypes In SQLite", url: "https://www.sqlite.org/datatype3.html", note: "Storage classes and type affinity" }],
        },
        {
          id: "first-select",
          title: "Reading data with SELECT",
          objectives: [
            "Write SELECT queries that return chosen columns from a table",
            "Use expressions and aliases to compute new columns",
            "Explain why SELECT * is fine for exploring but risky in application code",
          ],
          body: `Every question you ask a relational database starts with \`SELECT\`. In this lesson you will read data from the shop database and shape the columns you get back.

## The smallest useful query

\`\`\`sql
SELECT name, price
FROM products;
\`\`\`

Read it as "from the products table, give me the name and price of every row". The result is itself a small table: two columns and one row per product.

| name | price |
|---|---|
| Dot-grid notebook | 12.5 |
| Lined notebook | 9.0 |
| Fineliner set | 15.0 |
| ... | ... |

A few rules of the language:

- **Keywords are case-insensitive.** \`select\` works as well as \`SELECT\`. Writing keywords in capitals is a convention that makes queries easier to scan.
- **Text values go in single quotes**, as in \`'Pens'\`. Double quotes are for identifiers, such as a column name containing a space.
- **A semicolon ends a statement.** It matters when you run several statements together.
- **Whitespace is free.** Put clauses on separate lines so the query reads well.

## SELECT * and when to avoid it

\`SELECT *\` returns every column:

\`\`\`sql
SELECT * FROM customers;
\`\`\`

This is ideal for exploring a table you don't know yet. In application code it causes problems. It fetches columns you don't need, which can be large. It also makes your code depend on the table's current column list, so adding a column later can change what your program receives. Name the columns you need.

## Computed columns and aliases

The column list can contain **expressions**, not just column names. Suppose the shop wants prices including 20% sales tax:

\`\`\`sql
SELECT name,
       price,
       price * 1.2 AS price_with_tax
FROM products;
\`\`\`

\`AS price_with_tax\` gives the computed column an **alias**, a name for the result. Without it, the column would be labelled with the expression text.

A common misconception is that this changes the prices stored in the table. It does not. \`SELECT\` is **read-only**: it computes values for the result and leaves the stored data exactly as it was. Changing data requires \`UPDATE\`, which you will meet in a later module.

You can also combine text. SQLite and PostgreSQL use \`||\` to join strings:

\`\`\`sql
SELECT name || ' (' || category || ')' AS label
FROM products;
\`\`\`

This returns values such as \`Fountain pen (Pens)\`. MySQL uses the \`CONCAT()\` function instead, because by default it treats \`||\` as logical OR.

:::warning Integer division
In SQLite and PostgreSQL, dividing one integer by another discards the remainder: \`7 / 2\` gives \`3\`. Write \`7 / 2.0\` to get \`3.5\`. MySQL returns \`3.5\` for \`7 / 2\`. Results that are mysteriously rounded down usually come from this.
:::

## The order a query is evaluated

You *write* \`SELECT\` first, but the database logically starts with \`FROM\`: it finds the table, then works out the columns for each row. This explains a rule you will meet later. In standard SQL, an alias defined in \`SELECT\` cannot be used in \`WHERE\`, because \`WHERE\` is evaluated before \`SELECT\` has produced the alias. (SQLite bends this rule; lesson 2.1 explains.) Keeping that logical order in mind will help with every clause that follows: \`FROM\`, then \`WHERE\`, then \`GROUP BY\`, then \`HAVING\`, then \`SELECT\`, then \`ORDER BY\` and \`LIMIT\`.

## Practise in the SQL lab

The best way to learn SQL is to run queries and look at the results. The exercise below opens the SQL lab with the course datasets loaded, so you can try queries freely and compare results.`,
          keyTerms: [
            { term: "Result set", definition: "The table of rows and columns that a query returns." },
            { term: "Alias", definition: "A name given to a column or table in a query, written with AS." },
            { term: "Expression", definition: "A calculation, such as price * 1.2, that produces a value for each row." },
          ],
          exercise: {
            type: "lab",
            title: "Explore the shop database",
            prompt: "Use the SQL lab to explore the shop dataset and see how the column list shapes a result.",
            lab: "sql",
            task: "Choose the shop dataset. Run SELECT * FROM products; and note the columns. Then run SELECT name, price, price * 1.2 AS price_with_tax FROM products; and look at the new column. Then run SELECT name, price, price * 1.2 AS price_with_tax FROM products; SELECT name, price FROM products; together in one run (the lab shows the last result, and each run starts from a fresh copy of the database) and confirm the second query still shows the original prices. Finally, try SELECT 7 / 2, 7 / 2.0; and explain the difference in the two results.",
          },
          check: [
            {
              type: "code",
              language: "sql",
              prompt: "Complete the query so it returns each product's name and its price in cents (price multiplied by one hundred).",
              code: "SELECT name, price * ____ AS price_in_cents\nFROM products;",
              accept: ["100", "100.0"],
              explain: "Multiplying by 100 converts a price in currency units to cents. The alias names the computed column; the stored price is unchanged.",
            },
            {
              type: "single",
              prompt: "After running SELECT name, price * 1.2 AS price_with_tax FROM products; what has happened to the price column in the table?",
              options: [
                "Nothing: SELECT only reads data and computes a result",
                "Every price has been increased by 20%",
                "A new column called price_with_tax has been added to the table",
                "The prices are increased until the session ends",
              ],
              answer: 0,
              feedback: [
                "Correct: SELECT is read-only. The calculation exists only in the result.",
                "Only UPDATE changes stored values.",
                "Aliases name result columns. Adding a column to a table needs ALTER TABLE.",
                "There is no temporary change: the stored data was never touched.",
              ],
              explain: "SELECT never modifies stored data. Expressions and aliases only shape the result you see.",
            },
          ],
          takeaways: [
            "SELECT lists the columns you want; FROM names the table they come from.",
            "SELECT * is for exploring; name the columns you need in application code.",
            "Expressions and aliases compute new result columns without changing stored data.",
            "Watch for integer division: 7 / 2 is 3 in SQLite and PostgreSQL.",
          ],
          resources: [{ title: "SQLite SELECT", url: "https://www.sqlite.org/lang_select.html", note: "Full syntax of the SELECT statement" }],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A shop's order-processing script crashes after saving a new order but before reducing the product's stock. When it restarts, the order exists but the stock count is unchanged.",
            prompt: "Which ACID property would have prevented this if both changes were in one transaction?",
            options: ["Atomicity", "Durability", "Isolation", "Consistency"],
            answer: 0,
            feedback: [
              "Correct: atomicity makes the two changes all-or-nothing, so the half-finished order would be rolled back.",
              "Durability protects changes after they are confirmed. Here the problem is an unfinished group of changes.",
              "Isolation is about concurrent transactions seeing each other's work. Only one process was involved.",
              "Consistency enforces declared rules. No rule says an order and a stock change must happen together unless they are grouped in a transaction.",
            ],
            explain: "Atomicity guarantees that a transaction's changes are applied completely or not at all.",
          },
          {
            type: "single",
            prompt: "In an ordinary (non-STRICT) SQLite table, what happens when you store the text 'abc' in a column declared INTEGER with no other constraints?",
            options: [
              "SQLite stores it as text",
              "SQLite rejects it with a type error",
              "SQLite converts it to 0",
              "SQLite stores NULL instead",
            ],
            answer: 0,
            feedback: [
              "Correct: the declared type is an affinity, a preference. Text that cannot be converted to a number is stored as text.",
              "That is what PostgreSQL does, and what SQLite does for STRICT tables, but not for ordinary tables.",
              "SQLite does not silently convert unconvertible text to zero.",
              "The value is stored; it is not replaced with NULL.",
            ],
            explain: "SQLite uses type affinity. Use STRICT tables or CHECK constraints when you need the type enforced.",
          },
          {
            type: "multi",
            prompt: "Which are good properties for a primary key? Select all that apply.",
            options: ["Unique for every row", "Never NULL", "Stable: it never needs to change", "Meaningful to users, such as a person's full name"],
            answers: [0, 1, 2],
            feedback: [
              "Correct: a key must identify exactly one row.",
              "Correct: a missing key cannot identify anything.",
              "Correct: keys are referenced elsewhere, so changes would ripple through other tables.",
              "Names are not unique and can change, so they make poor keys.",
            ],
            explain: "A primary key must be unique, present and stable. Meaningless surrogate ids satisfy all three.",
          },
          {
            type: "fill",
            prompt: "In the school database, enrollments.student_id must match an existing students.id. A column like this is called a ____ key.",
            accept: ["foreign", "foreign key"],
            explain: "A foreign key references the primary key of another table, linking rows without copying their data.",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This query should list product names with their category in brackets, such as Fountain pen (Pens), for two categories. Click the line with a quoting mistake.",
            code: "SELECT name || ' (' || category || ')' AS label,\n       price\nFROM products\nWHERE category = \"Pens\" OR category = 'Desk';",
            answerLine: 4,
            fix: "WHERE category = 'Pens' OR category = 'Desk';",
            explain: "Text values belong in single quotes. Double quotes mark identifiers, so \"Pens\" is read as a column name. Depending on how SQLite was built, it either reports \"no such column\" or quietly falls back to treating it as text; PostgreSQL always reports an unknown column. Never rely on the fallback.",
          },
          {
            type: "order",
            prompt: "Put these clauses in the order the database logically evaluates them.",
            items: ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"],
            explain: "The database finds the rows (FROM), filters them (WHERE), groups them (GROUP BY), filters groups (HAVING), computes the output columns (SELECT) and finally sorts (ORDER BY).",
          },
        ],
      },
    },
    {
      id: "querying",
      title: "Asking precise questions",
      summary: "Filter rows with WHERE, combine conditions correctly, sort and limit results, match text patterns and handle missing values.",
      lessons: [
        {
          id: "filtering-rows",
          title: "Filtering rows with WHERE",
          objectives: [
            "Filter rows using comparison operators, BETWEEN and IN",
            "Combine conditions with AND, OR and NOT",
            "Use parentheses to control how AND and OR combine",
          ],
          body: `Most questions are about *some* rows, not all of them: products under 20, students in their final year, orders placed in October. The \`WHERE\` clause keeps only the rows for which a condition is true.

## Comparison operators

\`\`\`sql
SELECT name, price
FROM products
WHERE price < 10;
\`\`\`

The database checks the condition for each row and keeps the rows where it is true. Here that is the lined notebook (9.0), the pencil case (8.5) and the washi tape (4.0).

| Operator | Meaning | Example |
|---|---|---|
| \`=\` | equal to | \`category = 'Pens'\` |
| \`<>\` or \`!=\` | not equal to | \`status <> 'cancelled'\` |
| \`<\`, \`>\` | less than, greater than | \`stock > 0\` |
| \`<=\`, \`>=\` | at most, at least | \`year >= 3\` |

Notice that SQL uses a single \`=\` for comparison, not \`==\` as many programming languages do. In SQLite, \`=\` on text is **case-sensitive** by default, so \`city = 'leeds'\` does not match \`'Leeds'\`.

## Ranges and lists

\`BETWEEN\` tests a range, and it **includes both ends**:

\`\`\`sql
SELECT name, year
FROM students
WHERE year BETWEEN 2 AND 3;
\`\`\`

This returns students in year 2 *and* year 3. \`IN\` tests membership of a list, which is shorter and clearer than a chain of \`OR\`s:

\`\`\`sql
SELECT name, city
FROM students
WHERE city IN ('Leeds', 'Dublin', 'Brno');
\`\`\`

Dates stored as ISO text, such as \`'2025-10-02'\`, compare correctly as text, because the year comes first, then the month, then the day. That is why the shop can ask for October orders like this:

\`\`\`sql
SELECT id, ordered_on
FROM orders
WHERE ordered_on BETWEEN '2025-10-01' AND '2025-10-31';
\`\`\`

## Combining conditions

\`AND\` requires both conditions to be true. \`OR\` requires at least one. \`NOT\` reverses a condition.

\`\`\`sql
SELECT name, price, stock
FROM products
WHERE category = 'Notebooks' AND stock > 0;
\`\`\`

This returns only the dot-grid notebook, because the lined notebook has a stock of 0.

## The precedence trap

Here is the misconception that catches almost everyone. The shop wants cheap gifts: products in the Pens **or** Accessories categories that cost **less than 20**. The obvious query is wrong:

\`\`\`sql
SELECT name, price
FROM products
WHERE category = 'Pens' OR category = 'Accessories' AND price < 20;
\`\`\`

It returns the fountain pen at 42.0. Why? \`AND\` binds more tightly than \`OR\`, just as multiplication binds more tightly than addition in arithmetic. The database reads the condition as:

\`\`\`sql
category = 'Pens' OR (category = 'Accessories' AND price < 20)
\`\`\`

So *every* pen qualifies, whatever its price. The price limit only applies to accessories. The fix is to say what you mean with parentheses:

\`\`\`sql
WHERE (category = 'Pens' OR category = 'Accessories') AND price < 20
\`\`\`

Or, more readably, \`WHERE category IN ('Pens', 'Accessories') AND price < 20\`.

:::tip A habit worth keeping
Whenever a condition mixes AND and OR, add parentheses, even if you believe the default precedence already does what you want. The next reader, including you in six months, will not have to work it out.
:::

## Checking your filter

A query that runs is not necessarily a query that is right. Two quick checks catch most filter mistakes:

1. **Look for a row that should not be there.** If the fountain pen at 42 appears in a list of items under 20, the filter is wrong.
2. **Count the rows** you expect before running the query, using what you know about the data, then compare.

Standard SQL and PostgreSQL reject a \`SELECT\` alias in \`WHERE\`, because \`WHERE\` is evaluated first. SQLite accepts it as a non-standard extension, so \`WHERE price_with_tax < 20\` happens to work here, but the same query fails in PostgreSQL and other databases. Repeat the expression instead: \`WHERE price * 1.2 < 20\`. It works everywhere.`,
          keyTerms: [
            { term: "Predicate", definition: "A condition that is true or false for each row, such as price < 10." },
            { term: "Operator precedence", definition: "The rule deciding which operator is applied first; in SQL, AND is applied before OR." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Fix the reorder filter",
            prompt: `The shop wants a reorder list: products in the **Notebooks** or **Accessories** category with **fewer than 40 in stock**.

The starter query runs, but it returns an item that breaks the stock limit. Fix it so it returns the \`name\` and \`stock\` of exactly the right products.`,
            starter: "SELECT name, stock\nFROM products\nWHERE category = 'Notebooks' OR category = 'Accessories' AND stock < 40;",
            solution: "SELECT name, stock FROM products WHERE (category = 'Notebooks' OR category = 'Accessories') AND stock < 40;",
            hints: [
              "Run the starter and find the row that should not be there. Why did it qualify?",
              "AND is applied before OR. Which conditions should be grouped together?",
              "Wrap the two category tests in parentheses, or use category IN ('Notebooks', 'Accessories').",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which rows does WHERE year BETWEEN 2 AND 3 keep?",
              options: ["Rows where year is 2 or 3", "Only rows where year is 2.5", "Rows where year is 2 but not 3", "Rows where year is greater than 2 and less than 3"],
              answer: 0,
              feedback: [
                "Correct: BETWEEN includes both of its end values.",
                "BETWEEN tests a range including the ends, not a midpoint.",
                "Both ends are included, so year 3 is kept too.",
                "That describes a strict range. BETWEEN is inclusive, equivalent to year >= 2 AND year <= 3.",
              ],
              explain: "BETWEEN a AND b means value >= a AND value <= b.",
            },
            {
              type: "code",
              language: "sql",
              prompt: "Complete the condition so it keeps orders that are not cancelled.",
              code: "SELECT id, status\nFROM orders\nWHERE status ____ 'cancelled';",
              accept: ["<>", "!="],
              explain: "<> is the standard SQL not-equal operator; SQLite, PostgreSQL and MySQL also accept !=.",
            },
          ],
          takeaways: [
            "WHERE keeps only the rows for which the condition is true.",
            "BETWEEN includes both ends; IN tests membership of a list.",
            "AND binds more tightly than OR, so use parentheses whenever you mix them.",
            "Check a filter by looking for rows that should not be there and by predicting the row count.",
          ],
          resources: [{ title: "SQLite expressions and operators", url: "https://www.sqlite.org/lang_expr.html", note: "Operator precedence, BETWEEN, IN and more" }],
        },
        {
          id: "sorting-and-patterns",
          title: "Sorting, limiting, DISTINCT and LIKE",
          objectives: [
            "Sort results with ORDER BY on one or more columns",
            "Use LIMIT and OFFSET, and explain why LIMIT needs ORDER BY",
            "Remove duplicate rows with DISTINCT and match text with LIKE",
          ],
          body: `Filtering decides *which* rows you get. This lesson covers *how* you get them: in what order, how many, without duplicates, and matched by pattern.

## ORDER BY

You learned that tables have no built-in order. If the order of results matters, you must ask for it:

\`\`\`sql
SELECT name, price
FROM products
ORDER BY price DESC;
\`\`\`

\`ASC\` (ascending, the default) sorts smallest first; \`DESC\` sorts largest first. You can sort by several columns. The second column only breaks ties in the first:

\`\`\`sql
SELECT name, year
FROM students
ORDER BY year DESC, name;
\`\`\`

This lists year 4 students first, and within each year, sorts names alphabetically.

A frequent misconception is "my query already comes back in id order, so I don't need ORDER BY". It may do so today, on a small table, by coincidence of how the data is stored. After rows are deleted, an index is added or the database version changes, the order can change without warning. If your program depends on an order, write \`ORDER BY\`.

:::note Where do NULLs go?
SQLite and MySQL treat NULL as smaller than any value, so NULLs come first in ascending order. PostgreSQL puts them last. SQLite (since 3.30) and PostgreSQL let you choose explicitly with \`NULLS FIRST\` or \`NULLS LAST\`.
:::

## LIMIT and OFFSET

\`LIMIT\` caps the number of rows returned. Combined with \`ORDER BY\`, it answers "top N" questions:

\`\`\`sql
SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 3;
\`\`\`

This returns the three most expensive products. Without \`ORDER BY\`, \`LIMIT 3\` returns *some* three rows, chosen by however the database happened to read them. That is almost never what you want.

\`OFFSET\` skips rows first, which is how simple pagination works: \`LIMIT 10 OFFSET 20\` gives the third page of ten. PostgreSQL and MySQL also support \`LIMIT\`. The SQL standard spells it \`FETCH FIRST 3 ROWS ONLY\`, and SQL Server uses \`TOP\`.

## DISTINCT

\`DISTINCT\` removes duplicate rows from the result:

\`\`\`sql
SELECT DISTINCT category
FROM products;
\`\`\`

Seven products, four categories: Notebooks, Pens, Desk and Accessories.

The misconception to avoid is that \`DISTINCT\` applies to the first column only. It applies to the **whole row**. \`SELECT DISTINCT category, name FROM products\` returns all seven rows, because every category-and-name combination is already unique.

## Matching text with LIKE

\`LIKE\` compares text against a pattern with two wildcards:

- \`%\` matches any sequence of characters, including none;
- \`_\` matches exactly one character.

\`\`\`sql
SELECT name
FROM products
WHERE name LIKE '%notebook%';
\`\`\`

This finds both notebooks. \`'Lined%'\` would match names *starting* with "Lined", and \`'%a'\` names ending in "a".

Dialects differ here. In SQLite, \`LIKE\` ignores case for plain English letters, so \`'%NOTEBOOK%'\` matches too. In PostgreSQL, \`LIKE\` is case-sensitive, and you use \`ILIKE\` for a case-insensitive match. MySQL's behaviour depends on the column's collation, the rule set for comparing text, and its common defaults are case-insensitive.

## Putting it together

Clauses always appear in this written order, and each one is optional except \`SELECT\` and \`FROM\`:

\`\`\`sql
SELECT DISTINCT category
FROM products
WHERE stock > 0
ORDER BY category
LIMIT 10;
\`\`\`

When a result looks wrong, read it back clause by clause: which rows did \`FROM\` and \`WHERE\` produce, which columns did \`SELECT\` keep, and how were they sorted and cut by \`ORDER BY\` and \`LIMIT\`?`,
          keyTerms: [
            { term: "ORDER BY", definition: "The clause that sorts a result; without it, row order is not guaranteed." },
            { term: "LIMIT", definition: "Caps how many rows a query returns; meaningful for top-N questions only with ORDER BY." },
            { term: "Wildcard", definition: "In LIKE patterns, % matches any run of characters and _ matches exactly one." },
            { term: "Collation", definition: "The rules a database uses to compare and sort text, including whether case matters." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Cheapest items you can ship today",
            prompt: `The shop wants to feature its three **cheapest** products that are **in stock** (stock greater than 0).

Return the \`name\` and \`price\` of those three products, **cheapest first**. Row order is checked.`,
            starter: "SELECT name, price\nFROM products\nLIMIT 3;",
            solution: "SELECT name, price FROM products WHERE stock > 0 ORDER BY price ASC LIMIT 3;",
            orderMatters: true,
            hints: [
              "LIMIT without ORDER BY returns an arbitrary three rows.",
              "One product has a stock of 0. Filter it out with WHERE before sorting.",
              "Sort by price ascending, then limit to three rows.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "How many rows does SELECT DISTINCT category, name FROM products; return, given 7 products in 4 categories, each with a different name?",
              options: ["7", "4", "1", "11"],
              answer: 0,
              feedback: [
                "Correct: DISTINCT applies to the whole row, and every category-name pair is already unique.",
                "That would be SELECT DISTINCT category alone. Adding name makes every row unique.",
                "DISTINCT removes duplicate rows; it does not collapse everything into one row.",
                "DISTINCT never adds rows. It can only remove duplicates.",
              ],
              explain: "DISTINCT compares entire rows, not just the first column.",
            },
            {
              type: "fill",
              prompt: "In a LIKE pattern, the wildcard that matches exactly one character is ____.",
              accept: ["_", "underscore", "an underscore"],
              explain: "_ matches exactly one character; % matches any number of characters, including none.",
            },
          ],
          takeaways: [
            "Only ORDER BY guarantees an order; never rely on the order rows happen to come back in.",
            "LIMIT answers top-N questions only when combined with ORDER BY.",
            "DISTINCT removes duplicate whole rows, not duplicate values in one column.",
            "LIKE uses % and _; its case sensitivity differs between SQLite, PostgreSQL and MySQL.",
          ],
        },
        {
          id: "null-values",
          title: "NULL: the value that isn't there",
          objectives: [
            "Explain what NULL means and how it differs from 0 and empty text",
            "Use IS NULL and IS NOT NULL instead of = NULL",
            "Predict how NULL affects comparisons, arithmetic and NOT IN",
          ],
          body: `Some values are simply not known yet. A student who has just enrolled has no grade. A customer may not have told you their city. SQL represents a missing value with **NULL**. NULL causes more wrong query results than any other feature of SQL, so it deserves a lesson of its own.

## NULL is not zero and not empty

NULL means "unknown" or "not applicable". It is different from:

- \`0\`, which is a known number;
- \`''\` (empty text), which is a known, empty piece of text.

In the school database, enrollment 12 (Hana in Design Basics) has \`grade\` NULL: the grade has not been recorded. That is very different from a grade of 0, which would mean Hana scored nothing. Treating NULL as 0 would wreck an average.

:::note Dialect note
Oracle Database treats an empty string as NULL. SQLite, PostgreSQL and MySQL keep them distinct.
:::

## Comparisons with NULL are unknown

Here is the core idea. SQL uses **three-valued logic**: a condition can be true, false or **unknown**. Any ordinary comparison involving NULL is unknown, because the database cannot know the answer. Is an unknown grade equal to 80? Unknown. Is it different from 80? Also unknown.

\`WHERE\` keeps only rows where the condition is **true**. Rows where it is false *or unknown* are dropped. That produces the most common NULL bug:

\`\`\`sql
SELECT id, grade
FROM enrollments
WHERE grade = NULL;   -- returns no rows, ever
\`\`\`

Even \`NULL = NULL\` is unknown: two unknown values are not known to be equal. To test for a missing value, use the special operators \`IS NULL\` and \`IS NOT NULL\`:

\`\`\`sql
SELECT id, student_id, course_id
FROM enrollments
WHERE grade IS NULL;
\`\`\`

This returns the five enrollments without a grade.

## The silent disappearance

The subtler trap is a NULL that removes rows you expected to keep. Ten students, one of whom lives in Leeds. How many students do *not* live in Leeds?

\`\`\`sql
SELECT name
FROM students
WHERE city <> 'Leeds';
\`\`\`

Many people expect nine rows. The query returns eight. Farah's city is NULL, so \`NULL <> 'Leeds'\` is unknown, and her row is dropped. If "not in Leeds" should include people whose city is unknown, say so explicitly:

\`\`\`sql
WHERE city <> 'Leeds' OR city IS NULL
\`\`\`

\`NOT IN\` has the same problem in a stronger form. If the list contains a NULL, \`x NOT IN (2, NULL)\` can never be true, so the query returns no rows at all. Be careful with \`NOT IN\` over a column that may contain NULLs.

## NULL spreads through expressions

Arithmetic and text operations involving NULL produce NULL:

\`\`\`sql
SELECT NULL + 1,          -- NULL
       'Ref-' || NULL;    -- NULL
\`\`\`

When you need a fallback value for display, use \`COALESCE\`, which returns its first non-NULL argument:

\`\`\`sql
SELECT name, COALESCE(city, 'Unknown') AS city
FROM students;
\`\`\`

SQLite and MySQL also have \`IFNULL(a, b)\`, which does the same for two arguments. \`COALESCE\` is standard SQL and works everywhere.

## When should a column allow NULL?

Allow NULL only where "unknown" is a real possibility, such as a grade not yet given or an optional city. For values that must always exist, such as a student's name, declare the column \`NOT NULL\` so the database refuses missing values. You will practise that when you meet constraints.

:::key Rule of thumb
Whenever a column can be NULL, ask of every condition that uses it: "what happens to rows where this is NULL?" If you cannot answer straight away, test it.
:::`,
          keyTerms: [
            { term: "Three-valued logic", definition: "SQL's logic in which a condition can be true, false or unknown; WHERE keeps only true." },
            { term: "IS NULL", definition: "The operator that tests whether a value is missing; = NULL never matches." },
            { term: "COALESCE", definition: "A function that returns the first of its arguments that is not NULL." },
          ],
          exercise: {
            type: "predict",
            title: "How many grades are not 90?",
            language: "sql",
            code: "SELECT id\nFROM enrollments\nWHERE grade <> 90;",
            prompt: "The enrollments table has 18 rows. Exactly five have a NULL grade, and exactly one has a grade of 90. How many rows does this query return? Answer with a number.",
            accept: ["12", "12 rows", "twelve"],
            explain:
              "Seventeen rows are not recorded as 90, but five of them have a NULL grade. NULL <> 90 is unknown, not true, so WHERE drops those rows too, leaving 12. Add OR grade IS NULL to keep them.",
          },
          check: [
            {
              type: "debug",
              language: "sql",
              prompt: "This query should list enrollments that have not been graded yet, but it returns no rows. Click the faulty line.",
              code: "SELECT id, student_id, course_id\nFROM enrollments\nWHERE grade = NULL;",
              answerLine: 3,
              fix: "WHERE grade IS NULL;",
              explain: "Any comparison with NULL using = is unknown, so no row ever passes. IS NULL is the operator that tests for missing values.",
            },
            {
              type: "single",
              prompt: "What does SELECT 10 + NULL; return?",
              options: ["NULL", "10", "0", "An error"],
              answer: 0,
              feedback: [
                "Correct: arithmetic with an unknown value produces an unknown result.",
                "NULL is not treated as zero in arithmetic.",
                "The result is not zero. Unknown plus 10 is still unknown.",
                "It is valid SQL; it simply returns NULL.",
              ],
              explain: "NULL propagates through expressions. Use COALESCE to substitute a value when you need one.",
            },
          ],
          takeaways: [
            "NULL means unknown or missing: it is not 0 and not empty text.",
            "Comparisons with NULL are unknown, and WHERE drops unknown rows, so = NULL never matches.",
            "Use IS NULL and IS NOT NULL, and watch for rows silently dropped by <> and NOT IN.",
            "COALESCE supplies a fallback value for display.",
          ],
          resources: [{ title: "NULL Handling in SQLite", url: "https://www.sqlite.org/nulls.html", note: "How SQLite and other engines treat NULL" }],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A colleague writes: SELECT name FROM products WHERE category = 'Notebooks' OR category = 'Pens' AND stock > 0; to list in-stock notebooks and pens. The result includes the lined notebook, which has a stock of 0.",
            prompt: "Why does the lined notebook appear?",
            options: [
              "AND is evaluated before OR, so the stock test only applies to pens",
              "OR is evaluated before AND, so the stock test is ignored",
              "SQLite cannot compare stock with 0",
              "The lined notebook's stock is NULL, and NULL > 0 counts as true in SQLite",
            ],
            answer: 0,
            feedback: [
              "Correct: the condition is read as category = 'Notebooks' OR (category = 'Pens' AND stock > 0).",
              "It is the other way round: AND binds more tightly than OR.",
              "Comparing integers works fine. The grouping of conditions is the problem.",
              "The stock is 0, a known value. And NULL > 0 is unknown, which WHERE treats like false.",
            ],
            explain: "AND has higher precedence than OR. Use parentheses: (category = 'Notebooks' OR category = 'Pens') AND stock > 0.",
          },
          {
            type: "single",
            prompt: "Which query reliably returns the two most recent orders?",
            options: [
              "SELECT id, ordered_on FROM orders ORDER BY ordered_on DESC LIMIT 2;",
              "SELECT id, ordered_on FROM orders LIMIT 2;",
              "SELECT TOP 2 id, ordered_on FROM orders ORDER BY ordered_on DESC;",
              "SELECT DISTINCT id, ordered_on FROM orders LIMIT 2;",
            ],
            answer: 0,
            feedback: [
              "Correct: sort newest first, then keep two rows.",
              "Without ORDER BY, which two rows you get is not defined.",
              "TOP is SQL Server syntax. SQLite does not support it; it uses ORDER BY followed by LIMIT.",
              "DISTINCT does not sort, so the two rows are still arbitrary.",
            ],
            explain: "Top-N queries need ORDER BY to define 'top', followed by LIMIT.",
          },
          {
            type: "multi",
            prompt: "Which conditions find students whose city is missing or is not Leeds? Select all that apply.",
            options: [
              "city <> 'Leeds' OR city IS NULL",
              "city <> 'Leeds'",
              "COALESCE(city, '') <> 'Leeds'",
              "city != 'Leeds' AND city = NULL",
            ],
            answers: [0, 2],
            feedback: [
              "Correct: the IS NULL test explicitly keeps the unknown cities.",
              "This drops rows with a NULL city, because NULL <> 'Leeds' is unknown.",
              "Correct: COALESCE turns NULL into empty text, which is not 'Leeds', so those rows are kept.",
              "= NULL is never true, so this returns no rows at all.",
            ],
            explain: "Rows with NULL must be handled explicitly, either with IS NULL or by replacing NULL with COALESCE.",
          },
          {
            type: "fill",
            prompt: "You want WHERE name LIKE to match every product name that starts with 'Desk'. Which single wildcard character goes straight after Desk inside the quotes?",
            accept: ["%"],
            explain: "% matches any sequence of characters, so 'Desk%' matches anything beginning with Desk.",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This query should list students in years 3 and 4 with names in alphabetical order. Click the line with the bug.",
            code: "SELECT name, year\nFROM students\nWHERE year > 3\nORDER BY name;",
            answerLine: 3,
            fix: "WHERE year >= 3",
            explain: "year > 3 excludes year 3. Use year >= 3, or year BETWEEN 3 AND 4.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why WHERE grade = NULL returns no rows, and what to write instead.",
            modelAnswer:
              "NULL means unknown, and any comparison with an unknown value is itself unknown rather than true. WHERE keeps only rows where the condition is true, so every row is dropped. Use WHERE grade IS NULL, which is designed to test for missing values.",
            keyPoints: [
              "Comparisons with NULL evaluate to unknown, not true",
              "WHERE keeps only rows where the condition is true",
              "IS NULL is the correct test",
            ],
          },
        ],
      },
    },
    {
      id: "summarising-and-joining",
      title: "Summarising and combining tables",
      summary: "Turn many rows into summaries with aggregate functions and GROUP BY, then combine related tables with inner and left joins without double counting, and nest queries with subqueries, NOT EXISTS, WITH and CASE.",
      lessons: [
        {
          id: "aggregate-functions",
          title: "Aggregate functions: counting and summarising",
          objectives: [
            "Use COUNT, SUM, AVG, MIN and MAX to summarise a table",
            "Explain the difference between COUNT(*), COUNT(column) and COUNT(DISTINCT column)",
            "Predict how aggregate functions treat NULL values",
          ],
          body: `So far every query has returned one result row per table row. Many real questions want a single answer instead: how many orders are there, what is the average grade, what is the most expensive product? **Aggregate functions** take many rows and combine them into one value.

## The five core aggregates

| Function | Returns |
|---|---|
| \`COUNT(...)\` | how many rows or values |
| \`SUM(col)\` | the total of the values |
| \`AVG(col)\` | the mean of the values |
| \`MIN(col)\` | the smallest value |
| \`MAX(col)\` | the largest value |

\`\`\`sql
SELECT COUNT(*)   AS products,
       MIN(price) AS cheapest,
       MAX(price) AS dearest,
       AVG(price) AS average_price
FROM products;
\`\`\`

This returns **one row**: 7 products, cheapest 4.0, dearest 42.0, and an average of 18.0. \`WHERE\` still works, and it filters rows *before* they are aggregated:

\`\`\`sql
SELECT SUM(stock) AS pens_in_stock
FROM products
WHERE category = 'Pens';
\`\`\`

The fineliner sets (25) and fountain pens (6) give 31.

## COUNT(*) versus COUNT(column)

This difference is the source of many wrong reports, so read it carefully.

- \`COUNT(*)\` counts **rows**, whatever they contain.
- \`COUNT(grade)\` counts rows where \`grade\` is **not NULL**.
- \`COUNT(DISTINCT student_id)\` counts the **different** non-NULL values.

The school's \`enrollments\` table has 18 rows, and 5 of them have no grade yet:

\`\`\`sql
SELECT COUNT(*)                   AS enrollments,       -- 18
       COUNT(grade)               AS graded,            -- 13
       COUNT(DISTINCT student_id) AS students_enrolled  -- 9
FROM enrollments;
\`\`\`

The misconception is that \`COUNT(grade)\` means "count the rows in the grade column". It means "count the grades that exist". Choose deliberately. "How many enrollments?" is \`COUNT(*)\`. "How many have been graded?" is \`COUNT(grade)\`.

## Aggregates skip NULL

All of these functions except \`COUNT(*)\` **ignore NULL values**. That is usually what you want. The average grade is computed over the 13 recorded grades:

\`\`\`sql
SELECT AVG(grade) FROM enrollments;   -- about 81.77
\`\`\`

The sum of the recorded grades is 1063, and 1063 / 13 is about 81.77. If the five missing grades were treated as zeros, the "average" would drop to about 59, a badly misleading number. When missing values really should count as zero, say so explicitly with \`AVG(COALESCE(grade, 0))\`, and be ready to justify it.

Two edge cases to know:

- \`COUNT\` of no rows is \`0\`.
- \`SUM\`, \`AVG\`, \`MIN\` and \`MAX\` of no rows, or of only NULLs, return **NULL**, not 0. The 2026 spring enrollments have no grades yet, so \`SUM(grade)\` for that term is NULL. SQLite also offers \`TOTAL()\`, which returns 0.0 in that case, but it is not standard SQL.

## Rounding

Averages rarely come out as tidy numbers. \`ROUND(value, digits)\` rounds for display:

\`\`\`sql
SELECT ROUND(AVG(grade), 1) AS average_grade
FROM enrollments;   -- 81.8
\`\`\`

\`AVG\` always returns a decimal number in SQLite, even over integers. Be careful with your own division, though: \`SUM(grade) / COUNT(grade)\` is integer division in SQLite and PostgreSQL, and gives 81, not 81.77.

## Mixing aggregates with ordinary columns

An aggregate query without \`GROUP BY\` returns one row, so what should this mean?

\`\`\`sql
SELECT name, MAX(price) FROM products;
\`\`\`

There are seven names but only one result row. Standard SQL, and PostgreSQL, reject the query because \`name\` is neither aggregated nor grouped. SQLite accepts it as a "bare column" extension and, with \`MAX\`, takes the name from the row holding the maximum. SQLite does the same with \`MIN\`, taking the row that holds the minimum. That is convenient, but it does not port to other databases, and with aggregates other than \`MIN\` and \`MAX\` the chosen row is arbitrary. To find the most expensive product portably, sort instead: \`ORDER BY price DESC LIMIT 1\`. The next lesson shows how to get one summary row per *group*.`,
          keyTerms: [
            { term: "Aggregate function", definition: "A function such as COUNT, SUM, AVG, MIN or MAX that combines many rows into one value." },
            { term: "COUNT(*)", definition: "Counts rows, including rows that contain NULLs." },
            { term: "COUNT(column)", definition: "Counts the non-NULL values in a column." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Summarise the enrollments",
            prompt: `The registrar wants a one-row summary of the \`enrollments\` table with three columns, in this order:

1. the total number of enrollments;
2. the number of enrollments that have a grade;
3. the average grade, rounded to **1** decimal place.`,
            starter: "SELECT COUNT(*)\nFROM enrollments;",
            solution: "SELECT COUNT(*), COUNT(grade), ROUND(AVG(grade), 1) FROM enrollments;",
            hints: [
              "COUNT(*) counts rows. Which form of COUNT skips missing grades?",
              "AVG already ignores NULL grades, so you don't need a WHERE clause.",
              "Wrap the average in ROUND(..., 1).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A table of 10 support tickets has a closed_on column. Four tickets are still open, so their closed_on is NULL.",
              prompt: "What do COUNT(*) and COUNT(closed_on) return?",
              options: ["10 and 6", "10 and 10", "6 and 6", "10 and 4"],
              answer: 0,
              feedback: [
                "Correct: COUNT(*) counts all rows; COUNT(closed_on) counts only the six non-NULL dates.",
                "COUNT(column) skips NULLs, so it cannot be 10 here.",
                "COUNT(*) counts every row, including open tickets.",
                "COUNT(closed_on) counts the values that exist, the closed tickets, not the missing ones.",
              ],
              explain: "COUNT(*) counts rows; COUNT(column) counts non-NULL values in that column.",
            },
            {
              type: "single",
              prompt: "Grades of 80, NULL and 60 are stored for one course. What does AVG(grade) return?",
              options: ["70", "46.67", "NULL", "140"],
              answer: 0,
              feedback: [
                "Correct: AVG ignores the NULL and averages 80 and 60.",
                "That would treat NULL as 0, which AVG does not do.",
                "AVG only returns NULL when there are no non-NULL values at all.",
                "140 is the SUM of the known grades, not the average.",
              ],
              explain: "Aggregates other than COUNT(*) skip NULLs, so the average is (80 + 60) / 2.",
            },
          ],
          takeaways: [
            "Aggregate functions collapse many rows into one value; WHERE filters rows before they are aggregated.",
            "COUNT(*) counts rows, COUNT(col) counts non-NULL values, and COUNT(DISTINCT col) counts different values.",
            "Aggregates skip NULLs; SUM and AVG over no values return NULL, not 0.",
            "Use ROUND for display, and watch for integer division in hand-made averages.",
          ],
          resources: [{ title: "SQLite aggregate functions", url: "https://www.sqlite.org/lang_aggfunc.html", note: "Reference for COUNT, SUM, AVG, MIN, MAX, TOTAL and others" }],
        },
        {
          id: "group-by-having",
          title: "Grouping with GROUP BY and HAVING",
          objectives: [
            "Produce one summary row per group with GROUP BY",
            "Filter groups with HAVING and rows with WHERE",
            "Explain why aggregates cannot appear in WHERE",
          ],
          body: `The previous lesson summarised a whole table into one row. Usually you want a summary *per something*: orders per customer, average grade per course, stock per category. \`GROUP BY\` splits the rows into groups and produces one result row for each group.

## One row per group

\`\`\`sql
SELECT category, COUNT(*) AS products, SUM(stock) AS units
FROM products
GROUP BY category;
\`\`\`

| category | products | units |
|---|---|---|
| Accessories | 2 | 130 |
| Desk | 1 | 12 |
| Notebooks | 2 | 40 |
| Pens | 2 | 31 |

Picture the database sorting the seven product rows into four piles by category, then running the aggregates once on each pile.

The rule that keeps this meaningful: every column in the \`SELECT\` list must either be **in the GROUP BY** or **inside an aggregate**. \`category\` has one value per group, so it can be shown. \`name\` has several values per group, so \`SELECT category, name, COUNT(*) ... GROUP BY category\` is rejected by PostgreSQL. SQLite accepts it but shows a name from an arbitrary row of each group, which is rarely what you meant.

You can group by several columns. \`GROUP BY customer_id, status\` produces one row per combination of customer and status.

## WHERE filters rows, HAVING filters groups

Recall the logical order of a query: \`FROM\`, \`WHERE\`, \`GROUP BY\`, \`HAVING\`, \`SELECT\`, \`ORDER BY\`. Two different filters sit on either side of the grouping step:

- \`WHERE\` runs **before** grouping. It decides which *rows* go into the piles.
- \`HAVING\` runs **after** grouping. It decides which *groups* appear in the result, and it can use aggregates.

A worked example. The shop wants customers who have placed **at least two orders that were not cancelled**. Look at Priya (customer 3): she has two orders, but one of them (order 4) was cancelled.

\`\`\`sql
SELECT customer_id, COUNT(*) AS orders
FROM orders
WHERE status <> 'cancelled'
GROUP BY customer_id
HAVING COUNT(*) >= 2;
\`\`\`

Step by step:

1. \`WHERE\` removes the cancelled order 4 before any counting.
2. \`GROUP BY\` makes one pile per customer from the remaining seven orders.
3. \`HAVING\` keeps only piles with at least two orders.

The result is customers 1 and 2, with two orders each. Priya is correctly excluded, because only one of her orders counts. If you moved the status test into \`HAVING\`, the query would not mean the same thing, and if you left it out entirely, Priya would wrongly appear with two orders.

## Why aggregates cannot go in WHERE

A common misconception is that \`HAVING\` is just an old-fashioned spelling of \`WHERE\`. Try this:

\`\`\`sql
SELECT customer_id
FROM orders
WHERE COUNT(*) >= 2
GROUP BY customer_id;
\`\`\`

SQLite stops with *misuse of aggregate: COUNT()*. When \`WHERE\` runs, the groups do not exist yet, so there is nothing to count. Conditions on aggregates belong in \`HAVING\`. Conditions on individual rows belong in \`WHERE\`, where they also make the query faster, because fewer rows need grouping.

| Question | Clause |
|---|---|
| Only delivered orders | \`WHERE status = 'delivered'\` |
| Only customers with 3 or more orders | \`HAVING COUNT(*) >= 3\` |
| Only courses whose average grade is at least 85 | \`HAVING AVG(grade) >= 85\` |
| Only grades from autumn 2025 | \`WHERE term = '2025-autumn'\` |

## Sorting groups

\`ORDER BY\` comes after grouping, so it can sort by an aggregate, and in SQLite, PostgreSQL and MySQL it can use a \`SELECT\` alias:

\`\`\`sql
SELECT department, SUM(credits) AS total_credits
FROM courses
GROUP BY department
ORDER BY total_credits DESC;
\`\`\`

Computer Science (11 credits) comes first, then Mathematics (6) and Design (2).

:::tip Read a grouped query aloud
"For each *group-by column*, show *aggregates*, using only rows where *WHERE condition*, keeping only groups where *HAVING condition*." If the sentence sounds wrong, the query probably is.
:::`,
          keyTerms: [
            { term: "GROUP BY", definition: "Splits rows into groups that share values, producing one result row per group." },
            { term: "HAVING", definition: "Filters groups after GROUP BY; it can use aggregate functions." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Well-stocked budget categories",
            prompt: `Find the categories that hold **more than 30 units** of stock, counting **only products priced under 20**.

Return two columns: \`category\` and the total \`stock\` of its products under 20. One category passes 30 only if its expensive product is included; it must not appear.`,
            starter: "SELECT category, SUM(stock)\nFROM products\nGROUP BY category;",
            solution: "SELECT category, SUM(stock) FROM products WHERE price < 20 GROUP BY category HAVING SUM(stock) > 30;",
            hints: [
              "Expensive products should be removed before adding up. Which clause runs before GROUP BY?",
              "Filtering on SUM(stock) has to happen after grouping.",
              "Add WHERE price < 20 and HAVING SUM(stock) > 30.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which clause should hold the condition AVG(grade) >= 85 in a query grouped by course_id?",
              options: ["HAVING", "WHERE", "ORDER BY", "GROUP BY"],
              answer: 0,
              feedback: [
                "Correct: the condition uses an aggregate, so it filters groups after grouping.",
                "WHERE runs before groups exist, so it cannot use AVG.",
                "ORDER BY sorts; it does not filter.",
                "GROUP BY defines the groups; it does not filter them.",
              ],
              explain: "Conditions on aggregates go in HAVING; conditions on individual rows go in WHERE.",
            },
            {
              type: "order",
              prompt: "Order these steps the way the database logically processes a grouped query.",
              items: [
                "Read rows from the table in FROM",
                "Discard rows that fail the WHERE condition",
                "Form groups with GROUP BY",
                "Discard groups that fail the HAVING condition",
                "Compute the SELECT columns",
                "Sort with ORDER BY",
              ],
              explain: "Rows are filtered, then grouped, then groups are filtered, then output columns are computed and sorted.",
            },
          ],
          takeaways: [
            "GROUP BY produces one result row per group; every selected column must be grouped or aggregated.",
            "WHERE filters rows before grouping; HAVING filters groups after.",
            "Aggregates cannot appear in WHERE, because groups do not exist yet when WHERE runs.",
            "Put row-level conditions in WHERE: it is clearer and reduces the work of grouping.",
          ],
        },
        {
          id: "inner-joins",
          title: "Combining tables with INNER JOIN",
          objectives: [
            "Explain why related data is split across tables and recombined with joins",
            "Write INNER JOINs across two and three tables with correct ON conditions",
            "Use table aliases and qualified column names to avoid ambiguity",
          ],
          body: `In the relational model, each fact lives in one table. An enrollment row stores \`student_id\` and \`course_id\`, not the student's name or the course title. That avoids duplicated facts, but it means most interesting questions need data from more than one table. A **join** puts it back together.

## How a join works

\`\`\`sql
SELECT students.name, enrollments.term, enrollments.grade
FROM students
JOIN enrollments ON enrollments.student_id = students.id;
\`\`\`

A useful mental model: the database considers every pairing of a \`students\` row with an \`enrollments\` row, and keeps the pairs where the \`ON\` condition is true. Each enrollment matches exactly one student, the one whose \`id\` equals its \`student_id\`. The result has one row per enrollment, with the student's name alongside. Real databases use much faster methods, but the result is the same as this model.

Here is the pairing for three students. Amara has three enrollments, Ben has two and Farah has none:

| students.name | enrollments.id | term | grade |
|---|---|---|---|
| Amara Okafor | 1 | 2025-autumn | 88 |
| Amara Okafor | 2 | 2025-autumn | 74 |
| Amara Okafor | 16 | 2026-spring | NULL |
| Ben Carter | 3 | 2025-autumn | 65 |
| Ben Carter | 17 | 2026-spring | NULL |

Amara's one row in \`students\` becomes three rows in the result, one per matching enrollment, and Farah has no row. The grade NULLs are stored values (spring grades are not in yet), not gaps made by the join.

\`JOIN\` on its own means \`INNER JOIN\`. "Inner" means only rows with a match on **both** sides appear. Farah has no enrollments, so she does not appear in this result at all. The next lesson deals with that.

## The ON condition is yours to write

A misconception worth correcting early: declaring a foreign key does not make joins happen automatically, and the database does not guess how tables relate. The \`ON\` condition is the whole meaning of the join. If you write the wrong one, you get a wrong answer with no error:

\`\`\`sql
-- Wrong: compares a student id with a course id
JOIN courses ON enrollments.student_id = courses.id
\`\`\`

This runs and returns plausible-looking rows that are nonsense. Always join a foreign key to the primary key it references: \`enrollments.course_id = courses.id\`.

If you leave out \`ON\` entirely, SQLite and MySQL quietly produce a **cross join**, every row paired with every row. Ten students times eighteen enrollments gives 180 rows. PostgreSQL rejects a plain \`JOIN\` without \`ON\`. A row count that suddenly multiplies is the classic sign of a missing or wrong join condition.

## Aliases and ambiguous columns

\`students\` and \`enrollments\` both have an \`id\` column, so \`SELECT id\` after joining them fails with *ambiguous column name: id*. Qualify columns with their table name, or give tables short **aliases**:

\`\`\`sql
SELECT s.name, e.term, e.grade
FROM students AS s
JOIN enrollments AS e ON e.student_id = s.id;
\`\`\`

The \`AS\` is optional for table aliases: \`FROM students s\` works too. Short, consistent aliases make long queries far easier to read.

## Joining three tables

\`enrollments\` connects students to courses, so answering "who is taking Databases?" needs all three tables. Joins chain: each new \`JOIN\` adds a table to the rows built so far.

\`\`\`sql
SELECT s.name, e.term
FROM enrollments AS e
JOIN students AS s ON s.id = e.student_id
JOIN courses  AS c ON c.id = e.course_id
WHERE c.code = 'CS310';
\`\`\`

Work through it in order. Start with every enrollment, attach its student, attach its course, then keep the rows whose course code is CS310. The result is Chen, Dara and Isaac in autumn 2025, and Gabriel in spring 2026.

Notice that the filter uses \`c.code = 'CS310'\`, a readable code, rather than \`e.course_id = 6\`. Both work today, but the code expresses what you mean, and the id is an internal detail.

## Joins with aggregates

Joins combine naturally with \`GROUP BY\`. Average grade per course title:

\`\`\`sql
SELECT c.title, ROUND(AVG(e.grade), 1) AS average_grade
FROM courses AS c
JOIN enrollments AS e ON e.course_id = c.id
GROUP BY c.id, c.title;
\`\`\`

Grouping by \`c.id\` as well as \`c.title\` is a good habit: two courses could share a title, but never an id.

:::tip Check a join
Before trusting a join, predict how many rows it should return. Joining enrollments to their student and course should give exactly one row per enrollment, 18 here. More rows means a join condition is wrong; fewer means some rows found no match.
:::`,
          keyTerms: [
            { term: "INNER JOIN", definition: "A join that returns only row pairs that satisfy the ON condition, so unmatched rows are dropped." },
            { term: "Join condition", definition: "The ON expression that says which rows pair up, usually a foreign key equal to a primary key." },
            { term: "Cross join", definition: "Every row of one table paired with every row of another; usually the result of a missing join condition." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Who is taking Calculus?",
            prompt: `List everyone enrolled in the course with code **MA101**, in any term.

Return two columns: the student's \`name\` and the enrollment's \`term\`. Filter by the course **code**, not by its id.`,
            starter: "SELECT s.name, e.term\nFROM enrollments AS e\nJOIN students AS s ON s.id = e.student_id;",
            solution: "SELECT s.name, e.term FROM enrollments AS e JOIN students AS s ON s.id = e.student_id JOIN courses AS c ON c.id = e.course_id WHERE c.code = 'MA101';",
            hints: [
              "The course code lives in the courses table, so you need a third table.",
              "Join courses on c.id = e.course_id.",
              "Then filter with WHERE c.code = 'MA101'.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A query joining students to enrollments suddenly returns 180 rows. The school has 10 students and 18 enrollments.",
              prompt: "What is the most likely cause?",
              options: [
                "The join condition is missing, so every student was paired with every enrollment",
                "Some students are enrolled in many courses",
                "The enrollments table contains NULL grades",
                "INNER JOIN always multiplies the row counts of both tables",
              ],
              answer: 0,
              feedback: [
                "Correct: 10 × 18 = 180, the signature of a cross join.",
                "Students with several enrollments explain up to 18 rows, not 180.",
                "NULL grades do not change how many rows a join produces.",
                "An inner join with a correct condition returns only matching pairs, here 18 rows.",
              ],
              explain: "A result size equal to the product of the table sizes means rows were paired without a condition.",
            },
            {
              type: "code",
              language: "sql",
              prompt: "Complete the join condition so each enrollment is paired with its course.",
              code: "SELECT c.title, e.grade\nFROM enrollments AS e\nJOIN courses AS c ON ____;",
              accept: ["c.id = e.course_id", "e.course_id = c.id"],
              explain: "Join the foreign key enrollments.course_id to the primary key courses.id it references. Once a table has an alias, refer to it by the alias: here c.id and e.course_id, because courses.id would fail with \"no such column\".",
            },
          ],
          takeaways: [
            "Joins recombine data that the relational model stores in separate tables.",
            "INNER JOIN keeps only rows with a match on both sides.",
            "You write the ON condition: join each foreign key to the primary key it references.",
            "Predict the row count; an unexpected multiplication signals a missing or wrong condition.",
          ],
        },
        {
          id: "left-joins",
          title: "LEFT JOIN, missing matches and duplicated rows",
          objectives: [
            "Use LEFT JOIN to keep rows that have no match, and find unmatched rows",
            "Place filters correctly in ON or WHERE when using outer joins",
            "Recognise and fix double counting caused by one-to-many joins",
          ],
          body: `An inner join drops rows that have no partner. Often that is exactly the information you need: the customer who never ordered, the course nobody has taken, the student with no enrollments. A **LEFT JOIN** keeps them.

## Keeping unmatched rows

\`\`\`sql
SELECT s.name, e.course_id
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id;
\`\`\`

\`LEFT JOIN\` returns every row from the **left** table (the one written first, \`students\`). Where a student has matching enrollments, you get one row per match, as with an inner join. Where a student has none, you still get one row, and every column from the right table is **NULL**. Farah appears once, with \`course_id\` NULL.

Select \`e.id\`, \`e.term\` and \`e.grade\` as well, and the same three students as in the previous lesson look like this. The left join adds one row for Farah:

| students.name | enrollments.id | term | grade |
|---|---|---|---|
| Amara Okafor | 1 | 2025-autumn | 88 |
| Amara Okafor | 2 | 2025-autumn | 74 |
| Amara Okafor | 16 | 2026-spring | NULL |
| Ben Carter | 3 | 2025-autumn | 65 |
| Ben Carter | 17 | 2026-spring | NULL |
| Farah Haddad | NULL | NULL | NULL |

In Farah's row every enrollments column is NULL, including \`enrollments.id\`, which is never NULL in a stored enrollment. That is how you tell a row the join filled in from a real one.

## Finding rows with no match

That NULL is useful. To find customers who have never placed an order, keep the rows where the right side found nothing:

\`\`\`sql
SELECT c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL;
\`\`\`

The result is Sven Lund. This pattern is often called an **anti-join**. Test a column that can never be NULL in a real match, such as the primary key \`o.id\`.

## Counting with LEFT JOIN

Here is where \`COUNT(*)\` versus \`COUNT(column)\` really matters. How many enrollments does each student have, including students with none?

\`\`\`sql
SELECT s.name, COUNT(e.id) AS enrollments
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
GROUP BY s.id, s.name;
\`\`\`

Farah gets 0. If you wrote \`COUNT(*)\` instead, Farah would get **1**, because her group still contains one row: the row of NULLs that \`LEFT JOIN\` created for her. \`COUNT(e.id)\` counts only real enrollments.

## The filter-placement trap

Suppose you want every student with their **autumn 2025** enrollments, still including students with none. This looks right but is not:

\`\`\`sql
SELECT s.name, e.course_id
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
WHERE e.term = '2025-autumn';
\`\`\`

Farah's row has \`e.term\` NULL, and \`NULL = '2025-autumn'\` is unknown, so \`WHERE\` drops her. A condition on the right-hand table in \`WHERE\` quietly turns the left join back into an inner join. Put it in the \`ON\` clause instead, so it decides which enrollments match, not which students survive:

\`\`\`sql
LEFT JOIN enrollments AS e
  ON e.student_id = s.id AND e.term = '2025-autumn'
\`\`\`

## Duplicated rows from one-to-many joins

Joins do not only lose rows; they also multiply them. Each customer has many orders, and each order has many items. This query tries to count orders per customer:

\`\`\`sql
SELECT c.name, COUNT(*) AS orders
FROM customers AS c
JOIN orders AS o       ON o.customer_id = c.id
JOIN order_items AS oi ON oi.order_id = o.id
GROUP BY c.id, c.name;
\`\`\`

It reports 4 orders for Nadia, who has placed only 2. Joining to \`order_items\` produced one row **per item**, and her two orders contain four items between them. The count is of items, not orders. The same multiplication inflates \`SUM\`s: any per-order value summed after this join would be added once per item.

The fix depends on the question:

- Count distinct orders: \`COUNT(DISTINCT o.id)\`.
- Or leave out the table you do not need. Counting orders needs no items at all.

:::key Know the grain
Before you aggregate a joined result, say what **one row** represents: "one row per enrollment", "one row per order item". That is the result's *grain*. If the grain is finer than the thing you are counting, you will double count.
:::

## Other outer joins

\`RIGHT JOIN\` keeps every row of the right table, and \`FULL OUTER JOIN\` keeps unmatched rows from both sides. SQLite supports both since version 3.39, and PostgreSQL supports both. MySQL supports \`RIGHT JOIN\` but not \`FULL OUTER JOIN\`. In practice, most people write every outer join as a \`LEFT JOIN\` by putting the table they want to keep first.`,
          keyTerms: [
            { term: "LEFT JOIN", definition: "Returns every row of the left table, with NULLs for right-table columns where no match exists." },
            { term: "Anti-join", definition: "A query that finds rows with no match in another table, often LEFT JOIN plus WHERE right.id IS NULL." },
            { term: "Grain", definition: "What one row of a result represents, such as one order or one order item." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Spring enrollments per student, including none",
            prompt: `Produce a list of **every** student and how many enrollments they have in the \`2026-spring\` term. Students with none that term must appear with **0**.

Return two columns: the student's \`name\` and their spring enrollment count.`,
            starter: "SELECT s.name, COUNT(*)\nFROM students AS s\nJOIN enrollments AS e ON e.student_id = s.id\nWHERE e.term = '2026-spring'\nGROUP BY s.id, s.name;",
            solution: "SELECT s.name, COUNT(e.id) FROM students AS s LEFT JOIN enrollments AS e ON e.student_id = s.id AND e.term = '2026-spring' GROUP BY s.id, s.name;",
            hints: [
              "Most students have no spring enrollment, and the starter drops them all.",
              "Switch to LEFT JOIN, and move the term test from WHERE into ON.",
              "COUNT(*) would count a row of NULLs as 1. Count a column from the enrollments table instead.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a LEFT JOIN from customers to orders, what does a customer with no orders look like in the result?",
              options: [
                "One row, with every orders column NULL",
                "No row, because the customer has nothing to join to",
                "One row per order in the table, each paired with the customer",
                "One row with every orders column set to 0",
              ],
              answer: 0,
              feedback: [
                "Correct: LEFT JOIN keeps the left row and fills the right side with NULL.",
                "That is what an INNER JOIN does with unmatched rows. A LEFT JOIN keeps them.",
                "Unmatched rows are not paired with every order; that would be a cross join.",
                "Missing values are NULL, not 0.",
              ],
              explain: "Unmatched left rows appear once, with NULL in every right-table column.",
            },
            {
              type: "scenario",
              scenario: "A report joins customers, orders and order_items, then uses SUM to total a column stored on orders. The totals are higher than the accounts team expects.",
              prompt: "What is the most likely explanation?",
              options: [
                "Each order appears once per item, so it is counted repeatedly",
                "SUM ignores NULL values",
                "Joining three tables converts decimal amounts to integers, rounding up",
                "The orders table has no primary key, so the join matches extra rows",
              ],
              answer: 0,
              feedback: [
                "Correct: joining to order_items changes the grain to one row per item, which repeats each order's values.",
                "Ignoring NULLs would make totals smaller, not larger.",
                "Joins do not change numeric values or their types.",
                "orders does have a primary key, and a key would not stop the one-to-many repetition anyway.",
              ],
              explain: "One-to-many joins repeat the 'one' side. Aggregate at the right grain, or leave out tables you do not need.",
            },
          ],
          takeaways: [
            "LEFT JOIN keeps every left row; unmatched rows get NULL in the right table's columns.",
            "LEFT JOIN plus WHERE right.id IS NULL finds rows with no match.",
            "Use COUNT(right.column), not COUNT(*), when counting matches after a LEFT JOIN.",
            "Conditions on the right table belong in ON; in WHERE they turn the join back into an inner join.",
            "One-to-many joins repeat rows: know the grain before you COUNT or SUM.",
          ],
          resources: [{ title: "SQLite SELECT: joins", url: "https://www.sqlite.org/lang_select.html", note: "Join operators supported by SQLite" }],
        },
        {
          id: "subqueries-and-case",
          title: "Subqueries, NOT EXISTS, CTEs and CASE",
          objectives: [
            "Use a scalar subquery and an IN subquery inside WHERE",
            "Find rows with no match using NOT EXISTS, and explain why NOT IN fails when the list holds a NULL",
            "Name an intermediate result with WITH, and label values with CASE",
          ],
          body: `Joins combine tables side by side. Sometimes you need something different: the answer to one query used inside another. A **subquery** is a \`SELECT\` in brackets placed where a value or a list would go. This lesson uses the school dataset.

## A subquery that returns one value

Which enrollments have a grade above the average? You could run two queries and copy the number across, but a **scalar subquery** does it in one:

\`\`\`sql
SELECT student_id, grade
FROM enrollments
WHERE grade > (SELECT AVG(grade) FROM enrollments);
\`\`\`

The inner query returns a single value, about 81.8, and the outer query compares each row with it. Seven enrollments qualify. Notice that this is how you filter on an aggregate of the *whole table* inside \`WHERE\`: the aggregate lives in its own query.

## A subquery that returns a list

\`IN\` accepts a subquery that returns one column. Who is taking Databases (course 6)?

\`\`\`sql
SELECT name
FROM students
WHERE id IN (SELECT student_id FROM enrollments WHERE course_id = 6);
\`\`\`

This returns Chen Wei, Dara Murphy, Gabriel Silva and Isaac Mensah. Each student appears once, even if they had enrolled twice, because \`IN\` only asks whether the id is in the list.

## NOT EXISTS, the safe way to find "no match"

Lesson 2.3 warned that \`NOT IN\` returns nothing when its list contains a NULL. With a subquery that is easy to trigger by accident. Farah's city is NULL, and she is a Year 1 student, so this query returns **no rows at all**:

\`\`\`sql
SELECT name
FROM students
WHERE city NOT IN (SELECT city FROM students WHERE year = 1);
\`\`\`

For each student, \`city NOT IN ('Leeds', NULL, 'Brno')\` is either false or unknown, never true.

\`NOT EXISTS\` asks a different question: "is there no matching row?" It never compares with the NULL directly, so it does not have this trap. Here it finds the student with no enrollments:

\`\`\`sql
SELECT s.name
FROM students AS s
WHERE NOT EXISTS (
  SELECT 1 FROM enrollments AS e WHERE e.student_id = s.id
);
\`\`\`

The inner query mentions \`s.id\` from the outer query, so it is a **correlated subquery**: conceptually it runs once for each student. The result is Farah Haddad, the same answer as the \`LEFT JOIN ... WHERE e.id IS NULL\` anti-join from the previous lesson. Use whichever reads more clearly, but prefer \`NOT EXISTS\` to \`NOT IN\` whenever the column might contain NULL.

## Naming a step with WITH

A **common table expression** (CTE) gives a subquery a name, so a long query reads top to bottom:

\`\`\`sql
WITH per_student AS (
  SELECT student_id, AVG(grade) AS avg_grade
  FROM enrollments
  GROUP BY student_id
)
SELECT s.name, p.avg_grade
FROM per_student AS p
JOIN students AS s ON s.id = p.student_id
WHERE p.avg_grade >= 85;
\`\`\`

\`per_student\` exists only for this statement. The result lists Chen Wei (87.5), Dara Murphy (87) and Isaac Mensah (93). SQLite, PostgreSQL and MySQL 8 all support \`WITH\`.

## Labelling values with CASE

\`CASE\` turns values into categories inside a query:

\`\`\`sql
SELECT id, grade,
  CASE
    WHEN grade IS NULL THEN 'pending'
    WHEN grade >= 85 THEN 'high'
    WHEN grade >= 60 THEN 'pass'
    ELSE 'below pass'
  END AS band
FROM enrollments;
\`\`\`

The database checks the \`WHEN\` branches in order and uses the first one that is true, so the order matters: put \`grade >= 85\` after \`grade >= 60\` and no row would ever be labelled high. Handle NULL first, because \`NULL >= 60\` is unknown and would otherwise fall through to \`ELSE\`. A \`CASE\` without \`ELSE\` returns NULL when nothing matches.`,
          keyTerms: [
            { term: "Subquery", definition: "A SELECT in brackets used inside another statement, where a value, a list or a table would go." },
            { term: "Correlated subquery", definition: "A subquery that refers to a column of the outer query, so it is evaluated for each outer row." },
            { term: "NOT EXISTS", definition: "A condition that is true when its subquery returns no rows; the NULL-safe way to find rows with no match." },
            { term: "Common table expression (CTE)", definition: "A named subquery introduced with WITH and used by the statement that follows it." },
            { term: "CASE", definition: "An expression that returns the result of the first WHEN condition that is true, or the ELSE value." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Courses nobody takes in spring",
            prompt: `The timetable team wants every course that has **no** enrollment in the \`2026-spring\` term.

Return two columns, the course \`code\` and \`title\`. Use \`NOT EXISTS\` with a subquery that looks for a spring enrollment of the same course.`,
            starter: "SELECT c.code, c.title\nFROM courses AS c\nWHERE NOT EXISTS (\n  -- look for a 2026-spring enrollment of course c\n);",
            solution: "SELECT c.code, c.title FROM courses AS c WHERE NOT EXISTS (SELECT 1 FROM enrollments AS e WHERE e.course_id = c.id AND e.term = '2026-spring');",
            hints: [
              "Inside the brackets, write SELECT 1 FROM enrollments AS e WHERE ... so it returns a row when a match exists.",
              "The subquery needs two conditions: the enrollment is for course c (e.course_id = c.id) and it is in the 2026-spring term.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "SELECT name FROM students WHERE city NOT IN (SELECT city FROM students WHERE year = 1); returns no rows. Why?",
              options: [
                "A Year 1 student has no city, so each NOT IN test is unknown or false",
                "NOT IN cannot be used with a subquery, only with a written list",
                "Each student lives in the same city as some Year 1 student",
                "The subquery runs once per row and gives up on larger tables",
              ],
              answer: 0,
              feedback: [
                "Correct: Farah's NULL city is in the list, so city NOT IN (...) is never true. Use NOT EXISTS instead.",
                "NOT IN accepts a one-column subquery. The problem is the NULL inside the list it returns.",
                "Most students live in cities no Year 1 student lives in, so they should appear. The NULL hides them.",
                "This subquery does not refer to the outer query, so it runs once, and size has nothing to do with the empty result.",
              ],
              explain: "If a NOT IN list contains NULL, the condition can only be false or unknown. NOT EXISTS avoids the trap.",
            },
            {
              type: "multi",
              prompt: "Each option completes SELECT s.name FROM students AS s ... Which ones list exactly the students with no enrollments? Select all that apply.",
              options: [
                "WHERE NOT EXISTS (SELECT 1 FROM enrollments AS e WHERE e.student_id = s.id)",
                "LEFT JOIN enrollments AS e ON e.student_id = s.id WHERE e.id IS NULL",
                "WHERE NOT EXISTS (SELECT 1 FROM enrollments)",
                "JOIN enrollments AS e ON e.student_id = s.id WHERE e.id IS NULL",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: the correlated subquery looks for this student's enrollments, and NOT EXISTS keeps students with none.",
                "Correct: the LEFT JOIN anti-join keeps unmatched students with NULLs, then WHERE keeps only those.",
                "This subquery is not linked to s, so it asks whether the whole table is empty. It is not, so no rows come back.",
                "An inner join keeps only matched pairs, so e.id is never NULL and no rows come back.",
              ],
              explain: "Both NOT EXISTS with a correlated subquery and a LEFT JOIN with WHERE ... IS NULL find rows without a match. The subquery must be linked to the outer row.",
            },
          ],
          takeaways: [
            "A scalar subquery supplies one value, such as an overall average, to the outer query.",
            "IN (subquery) tests membership in a one-column list.",
            "Prefer NOT EXISTS to NOT IN when the column might contain NULL; NOT IN returns nothing if the list holds a NULL.",
            "WITH names an intermediate result so long queries read top to bottom.",
            "CASE returns the first WHEN that is true, so order the branches carefully and handle NULL first.",
          ],
          resources: [
            { title: "SQLite: the WITH clause", url: "https://www.sqlite.org/lang_with.html", note: "Common table expressions in SQLite" },
            { title: "SQLite: SQL expressions", url: "https://www.sqlite.org/lang_expr.html", note: "Subqueries, EXISTS, IN and CASE" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "The enrollments table has 18 rows, 5 of which have a NULL grade. What does SELECT COUNT(grade) FROM enrollments; return?",
            options: ["13", "18", "5", "NULL"],
            answer: 0,
            feedback: [
              "Correct: COUNT(column) counts the non-NULL values.",
              "That is COUNT(*), which counts rows.",
              "That is the number of missing grades, not the number counted.",
              "COUNT never returns NULL; with no values it returns 0.",
            ],
            explain: "COUNT(grade) counts rows where grade is not NULL: 18 - 5 = 13.",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This query should list courses whose average grade is at least 85. Click the line that causes an error.",
            code: "SELECT course_id, AVG(grade) AS average\nFROM enrollments\nWHERE AVG(grade) >= 85\nGROUP BY course_id;",
            answerLine: 3,
            fix: "Delete this line, and end the query with GROUP BY course_id HAVING AVG(grade) >= 85;",
            explain: "Aggregates cannot be used in WHERE, which runs before grouping. Move the condition into HAVING after GROUP BY.",
          },
          {
            type: "scenario",
            scenario: "You need the number of enrollments for every course, including any course with no enrollments at all.",
            prompt: "Which query is correct?",
            options: [
              "SELECT c.code, COUNT(e.id) FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.id, c.code;",
              "SELECT c.code, COUNT(*) FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id GROUP BY c.id, c.code;",
              "SELECT c.code, COUNT(e.id) FROM courses c JOIN enrollments e ON e.course_id = c.id GROUP BY c.id, c.code;",
              "SELECT c.code, COUNT(e.id) FROM courses c LEFT JOIN enrollments e ON e.student_id = c.id GROUP BY c.id, c.code;",
            ],
            answer: 0,
            feedback: [
              "Correct: LEFT JOIN keeps every course, and COUNT(e.id) counts only real enrollments.",
              "COUNT(*) would report 1 for a course with no enrollments, counting its row of NULLs.",
              "An inner join drops courses with no enrollments entirely.",
              "The join condition compares a student id with a course id, which is meaningless.",
            ],
            explain: "Keep all courses with LEFT JOIN, join on the correct key, and count a right-table column.",
          },
          {
            type: "multi",
            prompt: "Which changes stop a customers-orders-order_items join from overcounting orders per customer? Select all that apply.",
            options: [
              "Use COUNT(DISTINCT o.id) instead of COUNT(*)",
              "Remove the join to order_items, which the question does not need",
              "Add ORDER BY c.name",
              "Change JOIN to LEFT JOIN",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: counting distinct order ids ignores the repeats created by items.",
              "Correct: without order_items, the grain is one row per order.",
              "Sorting does not change any counts.",
              "LEFT JOIN changes which rows are kept, not the duplication from items.",
            ],
            explain: "Either count at the right grain with DISTINCT or avoid joining tables that multiply rows.",
          },
          {
            type: "scenario",
            scenario: "A query labels grades with CASE WHEN grade >= 60 THEN 'pass' WHEN grade >= 85 THEN 'high' ELSE 'below pass' END. One enrollment has a grade of 93.",
            prompt: "Which label does that enrollment get?",
            options: ["pass", "high", "below pass", "NULL"],
            answer: 0,
            feedback: [
              "Correct: CASE stops at the first true branch, and 93 >= 60 is true.",
              "The 85 branch is true as well, but it is never reached because an earlier branch already matched. Put the stricter test first.",
              "ELSE applies when no WHEN branch is true, and here the first one is.",
              "CASE returns NULL when nothing matches and there is no ELSE. Here a branch matches.",
            ],
            explain: "CASE returns the result of the first true WHEN, so order branches from the strictest test to the loosest.",
          },
          {
            type: "code",
            language: "sql",
            prompt: "Complete the query so it lists customers who have never placed an order.",
            code: "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id ____;",
            accept: ["IS NULL", "is null"],
            explain: "Customers with no orders get NULL in every orders column after a LEFT JOIN, so test o.id IS NULL.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why putting a condition on the right-hand table in WHERE can make a LEFT JOIN behave like an INNER JOIN.",
            modelAnswer:
              "Left rows with no match have NULL in every right-table column. A WHERE condition such as e.term = '2025-autumn' is unknown for those NULLs, so WHERE removes those rows, which are exactly the rows the LEFT JOIN was meant to keep. Moving the condition into the ON clause filters which right rows match without discarding left rows.",
            keyPoints: [
              "Unmatched rows have NULLs in the right-table columns",
              "Comparisons with NULL are not true, so WHERE removes those rows",
              "Putting the condition in ON preserves the unmatched left rows",
            ],
          },
        ],
      },
    },
    {
      id: "changing-and-designing",
      title: "Changing data and designing schemas",
      summary: "Insert, update and delete rows without collateral damage, declare constraints the database enforces, and design tables that store each fact once.",
      lessons: [
        {
          id: "modifying-data",
          title: "INSERT, UPDATE and DELETE",
          objectives: [
            "Add rows with INSERT, naming the target columns",
            "Change and remove rows with UPDATE and DELETE scoped by WHERE",
            "Follow a safe routine that prevents the missing-WHERE disaster",
          ],
          body: `Reading data cannot damage it. Changing data can, and SQL will not ask "are you sure?". This lesson covers the three statements that modify rows, and the habits that keep them safe.

## INSERT adds rows

\`\`\`sql
INSERT INTO customers (id, name, country, joined)
VALUES (7, 'Tomás Rivera', 'Spain', '2025-11-02');
\`\`\`

Always **list the columns** you are filling. \`INSERT INTO customers VALUES (...)\` without a column list depends on the table's exact column order, and breaks or silently misplaces values when a column is added later.

You can insert several rows in one statement:

\`\`\`sql
INSERT INTO products (name, category, price, stock)
VALUES ('Sticky notes', 'Accessories', 3.5, 200),
       ('A5 planner',   'Notebooks',  18.0,  15);
\`\`\`

Here \`id\` is left out. Because it is declared \`INTEGER PRIMARY KEY\`, SQLite assigns the next available number automatically. Any column you leave out gets its \`DEFAULT\` value, or NULL if it has none.

## UPDATE changes existing rows

\`\`\`sql
UPDATE products
SET stock = 50
WHERE id = 2;
\`\`\`

\`SET\` gives new values; \`WHERE\` chooses which rows change. You can set several columns, and new values can be computed from old ones:

\`\`\`sql
UPDATE products
SET price = price * 1.1,
    stock = stock + 10
WHERE category = 'Notebooks';
\`\`\`

## DELETE removes rows

\`\`\`sql
DELETE FROM customers
WHERE id = 7;
\`\`\`

\`DELETE\` removes whole rows. A common misconception is that it can clear a single value; to blank one column, use \`UPDATE ... SET city = NULL\`.

## The missing-WHERE disaster

\`WHERE\` is optional in \`UPDATE\` and \`DELETE\`. Without it, the statement applies to **every row**:

\`\`\`sql
UPDATE products SET price = 0;      -- every product is now free
DELETE FROM orders;                 -- every order is gone (or, with foreign keys on, refused because order_items depend on them)
\`\`\`

Both are valid SQL, both run instantly, and neither can be undone unless you are inside a transaction you have not yet committed. The same damage happens with a WHERE that is too broad, such as \`WHERE category = 'Pens' OR price > 0\`, or one that accidentally compares a column with itself.

## A safe routine

Professionals follow a routine like this for any change to important data:

1. **Write the SELECT first.** Use the exact \`WHERE\` you intend to use, for example \`SELECT id, name, price FROM products WHERE category = 'Pens';\`, and look at the rows it returns.
2. **Check the count.** Two rows here. If you expected two, continue. If it says 2,000, stop.
3. **Turn it into the change inside a transaction**, keeping the \`WHERE\` identical: run \`BEGIN;\`, then \`UPDATE products SET price = price * 1.1 WHERE category = 'Pens';\`. You will learn transactions properly in the final module; for now, know that until you commit, the change can still be undone.
4. **Check the reported number of changed rows** matches the count from step 2.
5. **Finish the transaction**: \`COMMIT;\` if the counts match, or \`ROLLBACK;\` if anything looks wrong.

Prefer precise conditions on keys (\`WHERE id = 7\`) over descriptive ones (\`WHERE name = 'Tomás Rivera'\`), which may match more rows than you think.

:::tip See what changed
SQLite (since 3.35) and PostgreSQL support a \`RETURNING\` clause that shows the rows a statement changed: \`UPDATE products SET stock = 0 WHERE id = 3 RETURNING id, name, stock;\`. MySQL does not support it.
:::

## Deleting rows that others depend on

What happens if you delete a customer who has orders? With foreign keys enforced, the database refuses with *FOREIGN KEY constraint failed*, because the orders would point at a customer who no longer exists. That refusal is a feature: it stops you creating **orphaned rows**. You either delete or reassign the dependent rows first, or the schema declares what should happen automatically, which you will see in the next lesson.

Many applications avoid deleting important records at all. Instead they mark them, for example \`UPDATE customers SET active = 0 WHERE id = 7\`, so history stays intact. This is called a **soft delete**. The shop already does something similar: cancelled orders keep their row with \`status = 'cancelled'\` rather than vanishing.`,
          keyTerms: [
            { term: "INSERT", definition: "Adds new rows to a table." },
            { term: "UPDATE", definition: "Changes values in existing rows chosen by WHERE." },
            { term: "DELETE", definition: "Removes whole rows chosen by WHERE." },
            { term: "Soft delete", definition: "Marking a row as inactive instead of removing it, to keep history." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Raise accessory prices, and only those",
            prompt: `Prices for the **Accessories** category are going up by **20%**. No other product should change.

The starter statement has a serious problem. Fix it. Your result is checked by reading every product's price afterwards.`,
            starter: "UPDATE products\nSET price = price * 1.2;",
            solution: "UPDATE products SET price = price * 1.2 WHERE category = 'Accessories';",
            verify: "SELECT id, price FROM products ORDER BY id;",
            hints: [
              "How many rows would the starter change? Try the equivalent SELECT first.",
              "Add a WHERE clause that matches only the Accessories category.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "What does DELETE FROM order_items; do?",
              options: [
                "Removes every row from order_items",
                "Removes the order_items table itself",
                "Does nothing, because there is no WHERE clause",
                "Asks for confirmation before deleting",
              ],
              answer: 0,
              feedback: [
                "Correct: without WHERE, DELETE applies to every row. The empty table remains.",
                "Removing the table itself needs DROP TABLE.",
                "WHERE is optional, and leaving it out means all rows.",
                "SQL never asks for confirmation.",
              ],
              explain: "UPDATE and DELETE without WHERE affect every row in the table.",
            },
            {
              type: "order",
              prompt: "Put the safe routine for an important UPDATE in order.",
              items: [
                "Preview with a SELECT using the exact WHERE you plan to use",
                "Check the rows and the row count the preview returns",
                "Run the UPDATE with the identical WHERE inside a transaction",
                "Confirm the changed-row count matches the preview count",
                "COMMIT if the counts match, or ROLLBACK if they do not",
              ],
              explain: "Preview with SELECT and confirm the scope first. Then make the change inside a transaction, compare the changed-row count with the preview, and only then COMMIT; a surprise can still be rolled back.",
            },
          ],
          takeaways: [
            "Always name the columns in INSERT.",
            "UPDATE and DELETE without WHERE change every row, with no confirmation and no undo outside a transaction.",
            "Preview a change with a SELECT using the identical WHERE, and compare row counts.",
            "Foreign keys stop deletes that would leave orphaned rows; soft deletes keep history.",
          ],
          resources: [
            { title: "SQLite UPDATE", url: "https://www.sqlite.org/lang_update.html", note: "Syntax of UPDATE, including RETURNING" },
            { title: "SQLite DELETE", url: "https://www.sqlite.org/lang_delete.html", note: "Syntax of DELETE" },
          ],
        },
        {
          id: "constraints",
          title: "Constraints: rules the database enforces",
          objectives: [
            "Declare NOT NULL, UNIQUE, CHECK, DEFAULT, PRIMARY KEY and FOREIGN KEY constraints",
            "Explain why constraints belong in the database as well as in application code",
            "Predict how constraints respond to invalid inserts and deletes",
          ],
          body: `Your application probably validates input: the sign-up form checks that an email looks like an email. So why should the database check anything?

Because the application is not the only thing that writes data, and it has bugs. A data import, an admin script, a second app, or a developer running SQL by hand can all bypass your form. A **constraint** is a rule declared in the schema that the database enforces on **every** insert and update, from every source. It is the last line of defence, and it cannot be forgotten.

## The main constraints

\`\`\`sql
CREATE TABLE students (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  year  INTEGER NOT NULL CHECK (year BETWEEN 1 AND 4),
  city  TEXT
);
\`\`\`

| Constraint | Rule | What a violation looks like in SQLite |
|---|---|---|
| \`NOT NULL\` | a value must be present | *NOT NULL constraint failed: students.name* |
| \`UNIQUE\` | no two rows share the value | *UNIQUE constraint failed: students.email* |
| \`CHECK (...)\` | a condition must hold | *CHECK constraint failed* |
| \`PRIMARY KEY\` | unique identifier for the row | *UNIQUE constraint failed: students.id* |
| \`REFERENCES\` | value must exist in another table | *FOREIGN KEY constraint failed* |

\`DEFAULT\` is not a rule but a helpful companion: it supplies a value when an insert leaves the column out, as in \`stock INTEGER NOT NULL DEFAULT 0\` in the shop's products table.

When a statement breaks a constraint, the **whole statement fails** and nothing it would have changed is kept. Inserting three rows where the third is invalid inserts none of them.

## CHECK expresses business rules

\`CHECK\` accepts any condition on the row's own columns:

\`\`\`sql
CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  ordered_on  TEXT NOT NULL,
  status      TEXT NOT NULL
              CHECK (status IN ('pending','shipped','delivered','cancelled'))
);
\`\`\`

A typo such as \`'shiped'\` is now impossible to store. Because SQLite's column types are flexible, a range check alone does not keep text out. SQLite treats any text as greater than any number, so \`CHECK (price >= 0)\` accepts \`'twelve'\`. To require a non-negative number, write \`CHECK (typeof(price) IN ('integer','real') AND price >= 0)\`, or declare the table \`STRICT\`. PostgreSQL rejects the text because of the column type.

A \`CHECK\` condition that evaluates to NULL counts as **passing**. \`CHECK (grade BETWEEN 0 AND 100)\` still allows a NULL grade. Add \`NOT NULL\` when a value is required.

## Foreign keys and what happens on delete

A foreign key guarantees that every \`enrollments.student_id\` matches a real student. It also raises a question: what should happen to enrollments if a student is deleted? You choose in the schema:

\`\`\`sql
student_id INTEGER NOT NULL
  REFERENCES students(id) ON DELETE CASCADE
\`\`\`

- No action specified (the default) or \`RESTRICT\`: the delete is refused while dependent rows exist.
- \`ON DELETE CASCADE\`: dependent rows are deleted too. Convenient, and dangerous, because one delete can remove a great deal.
- \`ON DELETE SET NULL\`: the reference is cleared, which requires the column to allow NULL.

Remember the SQLite dialect note: foreign keys are only enforced after \`PRAGMA foreign_keys = ON;\` on each connection. PostgreSQL and MySQL's InnoDB enforce them by default. If you use SQLite in an application, turn this on whenever you open the database.

## Common misconceptions

**"UNIQUE stops duplicate emails."** Mostly. By default text comparison is case-sensitive, so \`'Ben@example.edu'\` and \`'ben@example.edu'\` are different values to a plain UNIQUE constraint. In SQLite you can declare \`email TEXT UNIQUE COLLATE NOCASE\` to compare without case, or store emails in lower case consistently.

**"UNIQUE means only one NULL."** In SQLite and PostgreSQL, a UNIQUE column may hold many NULLs, because NULLs are not equal to each other.

**"Constraints make the app's validation unnecessary."** No: they complement it. The application gives friendly messages ("that email is already registered"); the database guarantees the rule even when the application is wrong.

## Adding constraints later

Constraints are easiest to add when you create a table. Adding them to a table full of existing, messy data means cleaning the data first, because a new constraint cannot hold if current rows already break it. SQLite's \`ALTER TABLE\` is limited. Since version 3.53.0 (2026) it can add and remove \`NOT NULL\` and \`CHECK\` constraints, but adding or removing a \`UNIQUE\`, primary key or foreign key still means creating a new table and copying the data across. Older versions, including the one in this course's lab, cannot change constraints on existing columns at all. PostgreSQL can add constraints in place with \`ALTER TABLE ... ADD CONSTRAINT\`. Designing constraints up front is far cheaper.`,
          keyTerms: [
            { term: "Constraint", definition: "A rule declared in the schema that the database enforces on every change." },
            { term: "CHECK", definition: "A constraint requiring a condition on the row's values to hold." },
            { term: "ON DELETE CASCADE", definition: "A foreign key option that deletes dependent rows when the referenced row is deleted." },
            { term: "Orphaned row", definition: "A row whose foreign key points to a row that no longer exists." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Create a reviews table with rules",
            prompt: `The shop wants customers to review products. Create a table named \`reviews\` with these columns, in this order:

- \`id\`: integer primary key
- \`product_id\`: integer, **required**, a **foreign key** referencing \`products(id)\`
- \`rating\`: integer, **required**, with a **CHECK** that it is between 1 and 5
- \`comment\`: text, optional

Then insert two reviews: product 4 rated 5 with the comment \`Writes beautifully\`, and product 7 rated 4 with no comment.

The checker reads the reviews back, then tries some invalid rows.`,
            starter: "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  product_id INTEGER,\n  rating INTEGER,\n  comment TEXT\n);\n\nINSERT INTO reviews (product_id, rating, comment)\nVALUES (4, 5, 'Writes beautifully'), (7, 4, NULL);",
            solution: "CREATE TABLE reviews (id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id), rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5), comment TEXT);\nINSERT INTO reviews (product_id, rating, comment) VALUES (4, 5, 'Writes beautifully'), (7, 4, NULL);",
            verify: "SELECT 1; INSERT OR IGNORE INTO reviews (product_id, rating) VALUES (1, 0), (1, 1), (1, 5), (1, 6), (2, NULL), (NULL, 3); SELECT r.product_id, r.rating, r.comment, (SELECT COUNT(*) FROM pragma_foreign_key_list('reviews') WHERE \"table\" = 'products') AS has_fk FROM (SELECT 1) LEFT JOIN reviews AS r ON 1 ORDER BY r.product_id, r.rating",
            hints: [
              "Constraints go after the column type, for example product_id INTEGER NOT NULL REFERENCES products(id).",
              "A range check looks like CHECK (rating BETWEEN 1 AND 5).",
              "Once your table is right, try inserting a rating of 6 and read the error.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "The students table declares email TEXT UNIQUE NOT NULL. A new student is inserted with the email 'BEN@example.edu'. A student with 'ben@example.edu' already exists.",
              prompt: "What happens in SQLite with the default collation?",
              options: [
                "It succeeds: the two texts differ in case",
                "It fails with a UNIQUE constraint error, as emails ignore case",
                "SQLite lowers the case of the new email, then the insert fails",
                "The insert succeeds but the email column is set to NULL",
              ],
              answer: 0,
              feedback: [
                "Correct: the default comparison is case-sensitive, so these are different values. Use COLLATE NOCASE or normalise case to prevent this.",
                "Text comparison is case-sensitive by default. The insert would fail only with a case-insensitive collation such as NOCASE.",
                "SQLite does not change the case of stored text.",
                "Constraints never silently replace values; they either pass or fail.",
              ],
              explain: "UNIQUE compares values with the column's collation, which is case-sensitive by default.",
            },
            {
              type: "multi",
              prompt: "Which inserts into students (id, name, email, year, city) would be rejected? Select all that apply.",
              options: [
                "(11, NULL, 'kofi@example.edu', 1, 'Kumasi')",
                "(12, 'Lena Fischer', 'lena@example.edu', 5, 'Graz')",
                "(13, 'Maya Ito', 'maya@example.edu', 2, NULL)",
                "(1, 'Noor Ali', 'noor@example.edu', 1, 'Doha')",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: name is NOT NULL.",
                "Correct: year must be between 1 and 4.",
                "This is valid: city may be NULL.",
                "Correct: id 1 already belongs to Amara Okafor, and the primary key must be unique.",
              ],
              explain: "Each rejected row breaks one declared rule: NOT NULL, CHECK or the primary key's uniqueness.",
            },
          ],
          takeaways: [
            "Constraints enforce rules for every writer, not just your application.",
            "NOT NULL, UNIQUE, CHECK, PRIMARY KEY and REFERENCES cover most data-quality rules; DEFAULT fills omitted values.",
            "A failing statement changes nothing; a CHECK that evaluates to NULL passes.",
            "Choose ON DELETE behaviour deliberately, and enable foreign keys in SQLite with PRAGMA foreign_keys = ON.",
          ],
          resources: [
            { title: "SQLite CREATE TABLE", url: "https://www.sqlite.org/lang_createtable.html", note: "Column and table constraints in SQLite" },
            { title: "PostgreSQL: Constraints", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", note: "How PostgreSQL defines and enforces constraints" },
          ],
        },
        {
          id: "schema-design",
          title: "Designing schemas: relationships and normalisation",
          objectives: [
            "Model one-to-many and many-to-many relationships with foreign keys and junction tables",
            "Recognise and fix the redundancy that normalisation removes, up to third normal form",
            "Distinguish harmful duplication from facts that only look duplicated",
          ],
          body: `Good queries depend on a good schema. This lesson shows how to turn a messy description of data into tables that store each fact once.

## Entities, attributes and relationships

Start by naming the **entities**, the things you store facts about: customers, orders, products. Their **attributes** become columns. Then ask how entities relate:

- **One-to-many.** One customer places many orders; each order belongs to one customer. Put a foreign key on the "many" side: \`orders.customer_id\`.
- **Many-to-many.** An order contains many products, and a product appears in many orders. Neither table can hold a single foreign key for this, so you add a **junction table** (also called a link or bridge table) with a foreign key to each side.
- **One-to-one.** Rare; usually extra optional details split into a second table sharing the same key.

Both course databases use junction tables. \`enrollments\` links students and courses, and \`order_items\` links orders and products. A junction table often carries facts about the relationship itself: the \`term\` and \`grade\` of an enrollment, or the \`quantity\` of a product in an order.

\`\`\`sql
SELECT p.name, oi.quantity
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id
WHERE oi.order_id = 3;
\`\`\`

Order 3 contains five rolls of washi tape and one pencil case: two rows in the junction table.

## Normalisation, intuitively

**Normalisation** is a set of steps that remove redundancy. Here is an orders spreadsheet as many shops start:

| order_id | customer | country | products | ordered_on |
|---|---|---|---|---|
| 1 | Nadia Rahman | Bangladesh | Dot-grid notebook x2, Fineliner set | 2025-09-01 |
| 3 | Nadia Rahman | Bangladesh | Washi tape x5, Pencil case | 2025-09-15 |

**First normal form (1NF): one value per cell, no repeating groups.** The products cell packs a list into one value, so you cannot ask "how many notebooks were sold?" without parsing text. Give each order line its own row with \`product\` and \`quantity\` columns.

**Second normal form (2NF): every non-key column depends on the whole key.** Order lines are identified by \`(order_id, product)\`. If that table also held \`product_price\`, that price would depend on the product alone, not on the order, and it would be repeated on every line that sells the product. Move product facts into a \`products\` table.

**Third normal form (3NF): non-key columns depend on nothing but the key.** In the orders table, \`country\` depends on the customer, not on the order. Store it once in \`customers\`, and keep only \`customer_id\` in orders. Then Nadia moving country is a one-row update, and the two orders cannot disagree.

A classic summary of 3NF is that every non-key column must depend on "the key, the whole key, and nothing but the key". The result is exactly the shop's design: \`customers\`, \`orders\`, \`products\` and \`order_items\`.

## A misconception: "never store the same value twice"

Normalisation removes repeated **facts**, not repeated **values**. Two customers both living in France is not redundancy; they are two separate facts.

Sometimes data that looks duplicated is a different fact. The shop's \`order_items\` table has no price column, so an order's total is computed from today's \`products.price\`. If the fountain pen's price rises, the total of every past order containing it changes too, and old invoices no longer match what customers paid. "The price at the time of purchase" is a fact about the order line, not about the product. A better design stores \`unit_price\` in \`order_items\` when the order is placed. Copying the value there is correct modelling, not a normalisation failure.

## When to bend the rules

Highly normalised schemas need joins to answer questions, and for most applications that is fine: databases are built for joins. Reporting systems sometimes **denormalise** deliberately, storing precomputed totals for speed. Do this only when you have measured a real performance problem, and know how the copies will be kept in step.

:::key Design checklist
Each table describes one kind of thing. Each row has a stable primary key. Each fact is stored once. Relationships use foreign keys, and many-to-many relationships use a junction table. Every column depends on the key, the whole key and nothing but the key.
:::`,
          keyTerms: [
            { term: "Entity", definition: "A kind of thing you store facts about, usually becoming a table." },
            { term: "Junction table", definition: "A table with foreign keys to two other tables, representing a many-to-many relationship." },
            { term: "Normal forms", definition: "Successive rules (1NF, 2NF, 3NF and beyond) for removing redundancy from a schema." },
            { term: "Denormalisation", definition: "Deliberately storing redundant data, usually for read performance, at the cost of keeping copies in step." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Design songs and playlists",
            prompt: `A music app needs to record which songs are on which playlists. A playlist holds several songs, and a song can be on several playlists. Design three tables:

- \`songs\`: \`id\` integer primary key, \`title\` text, required
- \`playlists\`: \`id\` integer primary key, \`name\` text, required
- \`playlist_songs\`: \`playlist_id\` and \`song_id\`, both required, each a **foreign key** to its table, with the **pair** as the primary key

Then insert song 1 \`Harbour Lights\`, song 2 \`Paper Boats\` and playlist 1 \`Evening Run\`, and put both songs on the playlist. The checker reads the links back, with the number of required columns and primary key columns in \`playlist_songs\`.`,
            starter: "CREATE TABLE songs (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);\n\nCREATE TABLE playlists (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL\n);\n\n-- create playlist_songs, then insert the rows\n",
            solution: "CREATE TABLE songs (id INTEGER PRIMARY KEY, title TEXT NOT NULL);\nCREATE TABLE playlists (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\nCREATE TABLE playlist_songs (playlist_id INTEGER NOT NULL REFERENCES playlists(id), song_id INTEGER NOT NULL REFERENCES songs(id), PRIMARY KEY (playlist_id, song_id));\nINSERT INTO songs (id, title) VALUES (1, 'Harbour Lights'), (2, 'Paper Boats');\nINSERT INTO playlists (id, name) VALUES (1, 'Evening Run');\nINSERT INTO playlist_songs (playlist_id, song_id) VALUES (1, 1), (1, 2);",
            verify: "SELECT p.name, s.title, (SELECT COUNT(DISTINCT \"table\") FROM pragma_foreign_key_list('playlist_songs') WHERE \"table\" IN ('playlists', 'songs')) AS linked_tables, (SELECT COUNT(*) FROM pragma_table_info('playlist_songs') WHERE \"notnull\" = 1) AS required_columns, (SELECT COUNT(*) FROM pragma_table_info('playlist_songs') WHERE pk > 0) AS key_columns, (SELECT COUNT(*) FROM playlist_songs) AS links FROM (SELECT 1) LEFT JOIN playlist_songs AS ps ON 1 LEFT JOIN playlists AS p ON p.id = ps.playlist_id LEFT JOIN songs AS s ON s.id = ps.song_id ORDER BY p.name, s.title",
            hints: [
              "playlist_songs holds one row for each pairing of a playlist with a song.",
              "A key over two columns goes after the column list: PRIMARY KEY (playlist_id, song_id). In SQLite the key doesn't make its columns required, so each one still needs NOT NULL.",
              "Each link column needs REFERENCES, for example playlist_id INTEGER NOT NULL REFERENCES playlists(id).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A library is designing tables for books and authors. A book can have several authors, and an author can write several books.",
              prompt: "How should this relationship be modelled?",
              options: [
                "A junction table book_authors with book_id and author_id foreign keys",
                "An author_id foreign key column in books",
                "A text column in books listing the authors separated by commas",
                "A book_id foreign key column in authors",
              ],
              answer: 0,
              feedback: [
                "Correct: a many-to-many relationship needs a junction table with a foreign key to each side.",
                "That allows only one author per book.",
                "That breaks first normal form: you cannot reliably query or join on a packed list.",
                "That allows each author only one book.",
              ],
              explain: "Many-to-many relationships are modelled with a junction table whose rows pair the two entities.",
            },
            {
              type: "single",
              prompt: "An orders table has columns id, customer_id, customer_email and ordered_on. Which column breaks third normal form?",
              options: ["customer_email", "customer_id", "ordered_on", "id"],
              answer: 0,
              feedback: [
                "Correct: the email depends on the customer, not on the order, so it belongs in customers.",
                "customer_id is the foreign key that links the order to its customer; it is needed.",
                "The order date is a fact about the order itself.",
                "id is the primary key.",
              ],
              explain: "In 3NF, non-key columns depend only on the key. A customer's email is a fact about the customer.",
            },
          ],
          takeaways: [
            "One-to-many relationships put a foreign key on the many side; many-to-many relationships need a junction table.",
            "1NF: one value per cell. 2NF: depend on the whole key. 3NF: depend on nothing but the key.",
            "Normalisation removes repeated facts, not repeated values.",
            "A value fixed at a moment in time, such as the price paid, is a separate fact and belongs with the event.",
          ],
          resources: [{ title: "Database normalization (Wikipedia)", url: "https://en.wikipedia.org/wiki/Database_normalization", note: "Normal forms explained with examples" }],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A developer means to mark order 5 as shipped and runs: UPDATE orders SET status = 'shipped'; The database reports 8 rows changed.",
            prompt: "What went wrong, and what habit would have caught it?",
            options: [
              "The WHERE clause is missing; a preview SELECT would have shown 8 rows, not 1",
              "The status value needs double quotes",
              "UPDATE reports the size of the table, so nothing went wrong",
              "The orders table needs an index on status",
            ],
            answer: 0,
            feedback: [
              "Correct: without WHERE id = 5, every order was changed. A preview SELECT reveals the scope before any damage.",
              "Single quotes are correct for text values.",
              "The count reports changed rows. 8 changed rows means every order was updated.",
              "Indexes affect speed, not which rows an UPDATE changes.",
            ],
            explain: "UPDATE without WHERE changes every row. Preview the WHERE with a SELECT and compare the row counts.",
          },
          {
            type: "debug",
            language: "sql",
            prompt: "This table should require every product to have a non-negative price. Click the line that fails to enforce that rule.",
            code: "CREATE TABLE products (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  price REAL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0\n) STRICT;",
            answerLine: 4,
            fix: "  price REAL NOT NULL CHECK (price >= 0),",
            explain: "STRICT stops text being stored in price. NOT NULL is still needed because a CHECK that evaluates to NULL passes, so a product could have no price at all.",
          },
          {
            type: "single",
            prompt: "Foreign keys are declared in a SQLite database, yet inserting an enrollment for student 999 succeeds. What is the most likely reason?",
            options: [
              "PRAGMA foreign_keys = ON was not run on that connection",
              "Student 999 exists in another database file attached to the connection",
              "Foreign keys are checked when rows are deleted, not when inserted",
              "The enrollment's grade was NULL, so SQLite skipped the foreign key check",
            ],
            answer: 0,
            feedback: [
              "Correct: SQLite only enforces foreign keys when the pragma is on for the current connection.",
              "Foreign keys are checked within one database, and only once the pragma turns checking on.",
              "Foreign keys are checked on inserts and updates too.",
              "A NULL in the foreign key column itself skips the check, but grade is not that column.",
            ],
            explain: "SQLite leaves foreign key enforcement off unless each connection runs PRAGMA foreign_keys = ON.",
          },
          {
            type: "multi",
            prompt: "Which of these are junction tables? Select all that apply.",
            options: [
              "enrollments (student_id, course_id, term, grade)",
              "order_items (order_id, product_id, quantity)",
              "students (id, name, email, year, city)",
              "orders (id, customer_id, ordered_on, status)",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: it links students and courses, with facts about each enrollment.",
              "Correct: it links orders and products, with the quantity of each line.",
              "students describes one entity and links to nothing.",
              "orders has one foreign key, the one side of a one-to-many relationship with customers. It is not a link between two entities.",
            ],
            explain: "A junction table holds foreign keys to two tables to represent a many-to-many relationship.",
          },
          {
            type: "fill",
            prompt: "A foreign key option that automatically deletes dependent rows when the referenced row is deleted is ON DELETE ____.",
            accept: ["CASCADE", "cascade"],
            explain: "ON DELETE CASCADE removes dependent rows; RESTRICT (or the default) refuses the delete, and SET NULL clears the reference.",
          },
          {
            type: "short",
            prompt: "The shop's order_items table has no price column, so order totals are calculated from products.price. Explain the problem this causes and how you would fix it.",
            modelAnswer:
              "If a product's price changes, the totals of all past orders containing it change too, so historical orders no longer show what customers actually paid. The price paid is a fact about the order line at the time of purchase. Add a unit_price column to order_items and fill it when the order is placed.",
            keyPoints: [
              "Changing a product price would alter historical order totals",
              "The price paid is a separate fact belonging to the order line",
              "Store unit_price in order_items at the time of ordering",
            ],
          },
        ],
      },
    },
    {
      id: "performance-and-safety",
      title: "Performance and safety",
      summary: "Speed up lookups with indexes, group changes into transactions that succeed or fail as one, and keep untrusted input out of your SQL.",
      lessons: [
        {
          id: "indexes",
          title: "Indexes: making lookups fast",
          objectives: [
            "Explain how an index lets the database avoid scanning a whole table",
            "Use EXPLAIN QUERY PLAN to see whether a query uses an index",
            "Decide when an index is worth its cost, and when it cannot help",
          ],
          body: `The course databases are tiny, so every query feels instant. Real tables hold millions of rows, and there the way the database *finds* rows matters enormously.

## Scans and indexes

Ask for one student's enrollments:

\`\`\`sql
SELECT course_id, grade
FROM enrollments
WHERE student_id = 3;
\`\`\`

Without help, the database must read **every row** of \`enrollments\` and test each one. This is a **full table scan**. With 18 rows it doesn't matter; with 50 million it does.

An **index** is a separate structure that keeps a column's values in sorted order, each with a pointer to its row, much like the index at the back of a book. SQLite, PostgreSQL and MySQL usually build indexes as **B-trees**, balanced trees that find any value in a handful of steps, even among millions of rows.

\`\`\`sql
CREATE INDEX idx_enrollments_student
ON enrollments (student_id);
\`\`\`

The query does not change at all. SQL is declarative, so you never tell a query to use an index; the database's **query planner** decides whether an index will help.

## Seeing the plan

\`EXPLAIN QUERY PLAN\` asks SQLite how it would run a query without running it. Before the index:

\`\`\`sql
EXPLAIN QUERY PLAN
SELECT course_id, grade FROM enrollments WHERE student_id = 3;
-- SCAN enrollments
\`\`\`

After creating the index:

\`\`\`sql
-- SEARCH enrollments USING INDEX idx_enrollments_student (student_id=?)
\`\`\`

**SCAN** means reading the whole table; **SEARCH** means jumping straight to matching rows. The exact wording varies between SQLite versions. PostgreSQL's equivalent is \`EXPLAIN\`, which reports plans such as "Seq Scan" and "Index Scan".

## Indexes you already have

You do not need to index primary keys. SQLite uses an \`INTEGER PRIMARY KEY\` as the row's own identifier, so lookups by \`id\` are already fast. Every \`UNIQUE\` constraint also creates an index automatically, because enforcing uniqueness requires finding existing values quickly. That is why \`WHERE email = 'ben@example.edu'\` on \`students\` is a SEARCH, not a SCAN.

Foreign key columns are **not** indexed automatically in SQLite or PostgreSQL (MySQL's InnoDB does create one). Columns such as \`enrollments.student_id\` and \`orders.customer_id\` appear in join conditions constantly, which makes them the most common candidates for a new index.

## The costs

The misconception to avoid is "indexes make everything faster, so index every column". Each index:

- **slows down writes**, because every \`INSERT\`, \`UPDATE\` and \`DELETE\` must update the index too;
- **uses storage**, sometimes as much as the table itself;
- **must be chosen by the planner** to be of any use, and many indexes are never chosen.

Add an index when you have a frequent, slow query that filters, joins or sorts on a column, and confirm with the query plan that it is used.

## When an index cannot help

- **Tiny tables.** Scanning a few hundred rows is already fast; the planner may ignore the index.
- **Unselective conditions.** If a condition matches most of the table, such as \`status <> 'cancelled'\`, reading the index and then most rows is no cheaper than a scan.
- **Leading wildcards.** \`LIKE '%notebook'\` cannot use an ordinary index, because the index is sorted by the *start* of the text. In SQLite even \`LIKE 'notebook%'\` needs an index declared \`COLLATE NOCASE\` by default, because \`LIKE\` ignores case.
- **Wrapped columns.** \`WHERE lower(email) = 'ben@example.edu'\` cannot use a plain index on \`email\`, because the index stores \`email\`, not \`lower(email)\`. SQLite and PostgreSQL support *expression indexes* for this case.

## Multi-column indexes

An index can cover several columns, as in \`CREATE INDEX idx_orders_customer_date ON orders (customer_id, ordered_on);\`. Order matters, like a phone book sorted by surname and then first name. This index helps queries filtering on \`customer_id\`, or on \`customer_id\` and \`ordered_on\` together, but not on \`ordered_on\` alone.

## Unique and partial indexes

\`CREATE UNIQUE INDEX\` builds an index that also refuses duplicate values, just like a \`UNIQUE\` constraint. Adding a \`WHERE\` clause makes it a **partial index**: it holds only the rows that match the condition. Together they can enforce rules that a plain constraint cannot, such as "a library copy can have at most one open loan":

\`\`\`sql
CREATE UNIQUE INDEX one_open_loan ON loans (copy_id) WHERE returned_on IS NULL;
\`\`\`

Only loans that have not been returned are in this index, so each \`copy_id\` can appear there once. A second open loan for the same copy fails with *UNIQUE constraint failed: loans.copy_id*, while any number of returned loans for that copy are still allowed. SQLite and PostgreSQL both support partial indexes.

:::tip Measure, don't guess
Find the slow query, read its plan, add one index, then read the plan again. An index that the plan doesn't use is pure cost.
:::`,
          keyTerms: [
            { term: "Full table scan", definition: "Reading every row of a table to find the ones that match." },
            { term: "B-tree", definition: "A balanced tree structure that keeps values sorted and finds any value in a few steps; the usual structure behind indexes." },
            { term: "Query planner", definition: "The part of the database that decides how to execute a query, including which indexes to use." },
            { term: "EXPLAIN QUERY PLAN", definition: "SQLite's command for showing how a query would be executed." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Index the order items by product",
            prompt: `The shop often asks which orders contain a given product. The primary key of \`order_items\` starts with \`order_id\`, so it does not help a search by product. Create an index named \`idx_order_items_product\` on the \`product_id\` column of \`order_items\`.

The checker confirms that the index is on the right table and starts with the right column. Afterwards, try \`EXPLAIN QUERY PLAN SELECT * FROM order_items WHERE product_id = 3;\` in the SQL lab to compare the plan with and without the index. Put the \`CREATE INDEX\` and the \`EXPLAIN QUERY PLAN\` in the same run, because each run starts from a fresh copy of the database.`,
            starter: "-- Create the index here\n",
            solution: "CREATE INDEX idx_order_items_product ON order_items (product_id);",
            verify: "SELECT name FROM pragma_index_info('idx_order_items_product') WHERE seqno = 0 AND name = 'product_id' AND (SELECT tbl_name FROM sqlite_master WHERE type = 'index' AND name = 'idx_order_items_product') = 'order_items'",
            hints: [
              "The syntax is CREATE INDEX index_name ON table_name (column_name);",
              "Use exactly the name idx_order_items_product so the checker can find it.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "For which queries can an ordinary index on products(name) help? Select all that apply.",
              options: [
                "WHERE name = 'Desk lamp'",
                "WHERE name IN ('Desk lamp', 'Washi tape')",
                "WHERE name LIKE '%lamp'",
                "WHERE lower(name) = 'desk lamp'",
              ],
              answers: [0, 1],
              feedback: [
                "Correct: an exact match is the ideal case for an index.",
                "Correct: each value in the list is an exact match the index can find directly.",
                "A leading wildcard means the start of the text is unknown, so the sorted index cannot be used.",
                "The index stores name, not lower(name). An expression index would be needed.",
              ],
              explain: "Indexes are sorted by the column's stored value, so they help exact matches on that value, not leading wildcards or conditions on a transformed column.",
            },
            {
              type: "single",
              prompt: "Why not add an index to every column of every table?",
              options: [
                "Each index slows writes and takes space, and many go unused",
                "SQLite allows one index per table in addition to the primary key",
                "Indexes change the results queries return",
                "Indexes can be created on key columns but not on other columns",
              ],
              answer: 0,
              feedback: [
                "Correct: indexes trade write speed and space for faster reads, so add them where reads need it.",
                "A table can have many indexes.",
                "Indexes never change results, only how fast they are found.",
                "Any column, or combination of columns, can be indexed and used by the planner.",
              ],
              explain: "Indexes have ongoing costs. Add them for frequent, slow queries and confirm they are used.",
            },
            {
              type: "single",
              prompt: "A library has CREATE UNIQUE INDEX one_open_loan ON loans (copy_id) WHERE returned_on IS NULL. Copy 7 has one returned loan and one open loan. Which new row does the index refuse?",
              options: [
                "A new loan of copy 7 with returned_on left NULL",
                "A loan of copy 7 recorded with a returned_on date",
                "A first open loan of copy 8, a different copy",
                "Any further loan of copy 7, whether returned or not",
              ],
              answer: 0,
              feedback: [
                "Correct: copy 7 already has an open loan in the index, so a second one would be a duplicate copy_id there.",
                "Returned loans have a returned_on date, so they are not in the partial index and are allowed.",
                "Copy 8 has no open loan yet, so its first open loan is not a duplicate.",
                "The WHERE clause limits the rule to open loans. Returned loans of copy 7 are still allowed.",
              ],
              explain: "A partial unique index enforces uniqueness only among the rows that match its WHERE clause: here, one open loan per copy.",
            },
          ],
          takeaways: [
            "Without an index, finding rows means scanning the whole table.",
            "An index keeps values sorted so the database can search instead of scan; the planner decides when to use it.",
            "Primary keys and UNIQUE columns are indexed automatically; foreign keys usually are not.",
            "Indexes slow writes and use storage, and cannot help leading wildcards, wrapped columns or unselective conditions.",
          ],
          resources: [
            { title: "SQLite query planner", url: "https://www.sqlite.org/queryplanner.html", note: "How SQLite uses indexes, with diagrams" },
            { title: "SQLite EXPLAIN QUERY PLAN", url: "https://www.sqlite.org/eqp.html", note: "Reading query plan output" },
          ],
        },
        {
          id: "transactions",
          title: "Transactions: all or nothing",
          objectives: [
            "Group statements into a transaction with BEGIN, COMMIT and ROLLBACK",
            "Explain autocommit and how transactions deliver atomicity and isolation",
            "Avoid lost updates by changing values in a single conditional statement",
          ],
          body: `Placing an order in the shop is not one change; it is three. A row in \`orders\`, rows in \`order_items\`, and reduced \`stock\` in \`products\`. If the program crashes after the first, the database holds an order with no items, or items with no stock taken. A **transaction** makes the three changes one unit: all of them happen, or none do.

## BEGIN, COMMIT and ROLLBACK

\`\`\`sql
BEGIN;

INSERT INTO orders (id, customer_id, ordered_on, status)
VALUES (9, 6, '2025-10-20', 'pending');

INSERT INTO order_items (order_id, product_id, quantity)
VALUES (9, 5, 1);

UPDATE products SET stock = stock - 1 WHERE id = 5;

COMMIT;
\`\`\`

- \`BEGIN\` starts a transaction.
- \`COMMIT\` makes every change since \`BEGIN\` permanent and visible to others.
- \`ROLLBACK\` instead discards every change since \`BEGIN\`, as if none had happened.

If a statement fails in between, for example on a constraint violation, or your own check finds a problem, the application issues \`ROLLBACK\`. A failed statement does not end the transaction by itself: if a script carries on to \`COMMIT\`, the statements that did succeed are committed. SQLite and MySQL behave this way; PostgreSQL instead marks the whole transaction as failed, and \`COMMIT\` then rolls it back. When you run scripts in the sqlite3 shell, start them with \`.bail on\` so an error stops the script before \`COMMIT\` (the capstone setup shows this). If the program or machine crashes before \`COMMIT\`, the database rolls the unfinished transaction back automatically the next time it opens. This is **atomicity**, the A in ACID, in action.

## Autocommit

When you have not written \`BEGIN\`, SQLite runs in **autocommit** mode: each statement is its own tiny transaction, committed as soon as it finishes. That is why a single \`UPDATE\` is all-or-nothing by itself. A multi-row \`INSERT\` of three rows either adds all three or none. What autocommit cannot do is tie *several* statements together. PostgreSQL and MySQL also autocommit by default.

A misconception worth clearing up: \`ROLLBACK\` is not an undo button for the past. Once a transaction is committed, it is durable, and the only way back is another change, or restoring a backup.

## Using a transaction as a safety net

Transactions are also useful for risky manual changes. Begin, make the change, check it, and only then decide:

\`\`\`sql
BEGIN;
UPDATE products SET price = price * 1.1 WHERE category = 'Pens';
SELECT name, price FROM products;   -- inspect the result
ROLLBACK;                           -- or COMMIT if it is right
\`\`\`

Within the transaction you see your own uncommitted changes; other connections do not.

## Isolation and the lost update

When many users work at once, isolation keeps their transactions from interfering. Consider two cashiers selling the last fountain pen. Each program does:

1. Read the stock: \`SELECT stock FROM products WHERE id = 4\` returns 1.
2. Compute 1 - 1 = 0 in application code.
3. Write it back: \`UPDATE products SET stock = 0 WHERE id = 4\`.

If both read before either writes, both see 1, both sell, and both write 0. One sale has vanished from the stock count: a **lost update**. The robust fix is to let the database do the check and the change in one statement:

\`\`\`sql
UPDATE products
SET stock = stock - 1
WHERE id = 4 AND stock >= 1;
\`\`\`

A single statement is atomic. If it reports **0 rows changed**, the pen was already gone and the application tells the customer. The same approach works in every database.

Databases differ in how strictly they isolate concurrent transactions. SQLite allows only one writer at a time, which makes its transactions fully isolated (serializable) but limits concurrent writing. PostgreSQL's default level, *Read Committed*, allows more concurrency, so a transaction can see changes that others commit while it runs. Stricter levels can be requested when needed. This is why lesson 1.1's isolation guarantee depends on the isolation level: at weaker levels, the read-then-write pattern above can still lose an update, so prefer the single-statement check.

## Keep transactions short

While a transaction holds write locks, others may have to wait. In SQLite, a plain \`BEGIN\` takes the write lock at the first write, and \`BEGIN IMMEDIATE\` takes it straight away, which avoids some conflicts when you know you will write. Either way, do the work, then commit. Never leave a transaction open while waiting for a person to click a button.

:::key Rule of thumb
If several changes only make sense together, put them in one transaction. If a change depends on a value you read, make the check part of the change.
:::`,
          keyTerms: [
            { term: "COMMIT", definition: "Makes all changes in the current transaction permanent and visible to others." },
            { term: "ROLLBACK", definition: "Discards all changes made since the transaction began." },
            { term: "Autocommit", definition: "The default mode in which each statement runs as its own transaction." },
            { term: "Lost update", definition: "A concurrency bug where two read-modify-write sequences overlap and one change is overwritten." },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "shop",
            title: "Place a two-line order atomically",
            prompt: `Rosa Delgado (customer 5) orders **two rolls of Washi tape** (product 7) and **one Pencil case** (product 6). Record the whole order in **one transaction**:

1. insert order \`9\` for customer \`5\`, dated \`'2025-10-21'\`, with status \`'pending'\`;
2. insert both order lines for order 9;
3. reduce the stock of each product by the quantity ordered;

then commit. The checker reads the order back with its items and the remaining stock. It reports a transaction left open, but it cannot see whether you wrote \`BEGIN\`, so check that yourself.`,
            starter: "BEGIN;\n\nINSERT INTO orders (id, customer_id, ordered_on, status)\nVALUES (9, 5, '2025-10-21', 'pending');\n\n-- add the order lines and the stock changes\n\nCOMMIT;",
            solution: "BEGIN;\nINSERT INTO orders (id, customer_id, ordered_on, status) VALUES (9, 5, '2025-10-21', 'pending');\nINSERT INTO order_items (order_id, product_id, quantity) VALUES (9, 7, 2), (9, 6, 1);\nUPDATE products SET stock = stock - 2 WHERE id = 7;\nUPDATE products SET stock = stock - 1 WHERE id = 6;\nCOMMIT;",
            verify: "SELECT 1; BEGIN; COMMIT; SELECT o.id, o.customer_id, o.status, oi.product_id, oi.quantity, p.stock FROM (SELECT 1) LEFT JOIN orders AS o ON o.id = 9 LEFT JOIN order_items AS oi ON oi.order_id = o.id LEFT JOIN products AS p ON p.id = oi.product_id ORDER BY oi.product_id",
            hints: [
              "Order lines go into order_items with columns order_id, product_id and quantity.",
              "Reduce stock relative to its current value, for example SET stock = stock - 2 with WHERE id = 7.",
              "All three changes must sit between BEGIN and COMMIT.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Inside a transaction, an INSERT into orders succeeds, then the INSERT into order_items fails a CHECK constraint. The application then runs ROLLBACK.",
              prompt: "What state is the database in afterwards?",
              options: [
                "As before BEGIN: the new order is gone too",
                "The order exists, but without any of its items",
                "The order and the item that failed the CHECK both exist",
                "The rollback has emptied the whole orders table",
              ],
              answer: 0,
              feedback: [
                "Correct: ROLLBACK discards every change made since BEGIN.",
                "That half-finished state is exactly what the transaction prevents.",
                "The failed statement made no change, and ROLLBACK removed the order.",
                "ROLLBACK only undoes this transaction's changes, not earlier committed data.",
              ],
              explain: "A rolled-back transaction leaves no trace: atomicity means all or nothing.",
            },
            {
              type: "single",
              prompt: "Which statement safely sells one unit of product 4 even if two cashiers try at the same moment?",
              options: [
                "UPDATE products SET stock = stock - 1 WHERE id = 4 AND stock >= 1;",
                "SELECT stock FROM products WHERE id = 4; then UPDATE products SET stock = 0 WHERE id = 4;",
                "UPDATE products SET stock = 0;",
                "DELETE FROM products WHERE id = 4 AND stock = 1;",
              ],
              answer: 0,
              feedback: [
                "Correct: the check and the change happen in one atomic statement; 0 rows changed means it was already sold out.",
                "A separate read and write can interleave with the other cashier, causing a lost update.",
                "This sets every product's stock to zero.",
                "Deleting the product destroys its record instead of updating stock.",
              ],
              explain: "Make the condition part of the UPDATE so the database checks and changes the value atomically.",
            },
          ],
          takeaways: [
            "BEGIN starts a transaction; COMMIT makes it permanent; ROLLBACK discards it.",
            "Autocommit makes each statement atomic on its own, but only a transaction ties several statements together.",
            "Committed changes are durable: ROLLBACK cannot reach into the past.",
            "Avoid lost updates by checking and changing a value in one conditional UPDATE, and keep transactions short.",
          ],
          resources: [{ title: "SQLite transactions", url: "https://www.sqlite.org/lang_transaction.html", note: "BEGIN, COMMIT, ROLLBACK and transaction types" }],
        },
        {
          id: "sql-injection",
          title: "SQL injection and parameterised queries",
          objectives: [
            "Explain how building SQL from user input lets that input change a query's meaning",
            "Write parameterised queries with placeholders in common database libraries",
            "Handle values that cannot be parameters, such as column names, with an allowlist",
          ],
          body: `Application code usually builds SQL to run against its database. The most damaging and most avoidable mistake it can make is pasting user input directly into the SQL text. The result is **SQL injection**, consistently listed among the most serious web application security risks. This lesson is about recognising the mistake and preventing it.

## How the problem arises

Here is a login lookup written in JavaScript by joining strings:

\`\`\`javascript
// VULNERABLE: user input becomes part of the SQL text
const sql = "SELECT id FROM users WHERE email = '" + email + "'";
const user = db.prepare(sql).get();
\`\`\`

For a normal email the SQL is what the developer intended. But the database receives only the final text, and cannot tell which characters came from the developer and which from the user. If a user types this into the email field:

\`\`\`
' OR '1'='1
\`\`\`

the text sent to the database becomes:

\`\`\`sql
SELECT id FROM users WHERE email = '' OR '1'='1'
\`\`\`

The input closed the string early and added a condition that is always true. The query now matches every user. The same flaw can expose other tables or modify data, depending on the database and the permissions involved. Input from forms, URLs, cookies, headers, files and other systems all counts as untrusted.

## The fix: parameterised queries

A **parameterised query** keeps the SQL and the data apart. You write the SQL with **placeholders**, and pass the values separately:

\`\`\`javascript
// SAFE: the value travels separately from the SQL text
const user = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
\`\`\`

The database parses the SQL first, with \`?\` standing for "a value goes here". The email is then supplied purely as data. Whatever characters it contains, it can only ever be compared with \`email\`; it is never read as SQL. The text \`' OR '1'='1\` is simply an email address that matches no one.

The symbols used for placeholders vary by library:

| Library | Marker | Example |
|---|---|---|
| SQLite in Python (\`sqlite3\`) | \`?\` | \`cur.execute("SELECT * FROM books WHERE title = ?", (title,))\` |
| SQLite in Node.js (\`node:sqlite\`, \`better-sqlite3\`) | \`?\` | \`db.prepare("... WHERE id = ?").get(id)\` |
| PostgreSQL in Node.js (\`pg\`) | \`$1\`, \`$2\` | \`client.query("... WHERE id = $1", [id])\` |
| PostgreSQL in Python (\`psycopg\`) | \`%s\` | \`cur.execute("... WHERE id = %s", (id,))\` |

Watch the last row: \`%s\` there is a marker handled by the driver, not Python string formatting. Passing the values as the second argument is what makes it safe. Writing \`"... %s" % id\` or an f-string rebuilds the vulnerable version.

## Misconceptions that lead to injection

**"I escape quotes, so I'm safe."** Hand-written escaping is easy to get subtly wrong across character encodings, dialects and contexts. Parameters remove the need for it.

**"The input is a number, so it's harmless."** Only if your code has actually turned it into a number. A query string such as \`?id=5\` arrives as text. Parameterise it anyway.

**"Validation is enough."** Validation, such as checking an email's format, is valuable as an *extra* layer, but it is not a substitute for parameters.

## Values that cannot be parameters

Placeholders stand for **values**, not for SQL structure. You cannot write \`ORDER BY ?\` to choose a sort column, or \`FROM ?\` for a table name. When users choose a column, map their choice through an **allowlist** of known-safe names:

\`\`\`javascript
const SORTABLE = ["name", "price"];
const column = SORTABLE.includes(request.sort) ? request.sort : "name";
const rows = db.prepare(\`SELECT name, price FROM products ORDER BY \${column}\`).all();
\`\`\`

Only the developer's own strings can ever reach the SQL text.

## Defence in depth

- Give the application's database account **least privilege**: a web app that only reads and writes orders should not be able to drop tables.
- ORMs (libraries that generate SQL for you) parameterise by default, but most offer a raw-SQL escape hatch. The same rules apply there.
- Don't show raw database errors to users; they reveal table and column names.

:::key The rule
Never build SQL by concatenating or formatting untrusted input. Pass values as parameters, and choose identifiers from an allowlist.
:::`,
          keyTerms: [
            { term: "SQL injection", definition: "A vulnerability where untrusted input pasted into SQL text changes the query's meaning." },
            { term: "Parameterised query", definition: "A query whose values are supplied separately from its SQL text through placeholders." },
            { term: "Placeholder", definition: "A marker such as ?, $1 or %s in SQL text where a parameter value will be supplied." },
            { term: "Least privilege", definition: "Giving an account only the permissions it needs, which limits the damage if it is misused." },
          ],
          exercise: {
            type: "classify",
            title: "Safe or vulnerable?",
            prompt: "Each snippet runs a query using a value that comes from a user. Classify each one as safe or vulnerable to SQL injection.",
            categories: ["Safe", "Vulnerable"],
            items: [
              { text: "JavaScript: db.prepare(\"SELECT * FROM users WHERE email = ?\").get(email)", category: "Safe" },
              { text: "JavaScript: db.prepare(\"SELECT * FROM users WHERE email = '\" + email + \"'\").get()", category: "Vulnerable" },
              { text: "Python: cur.execute(\"SELECT * FROM books WHERE title = ?\", (title,))", category: "Safe" },
              { text: "Python: cur.execute(f\"SELECT * FROM books WHERE title = '{title}'\")", category: "Vulnerable" },
              { text: "JavaScript (pg): client.query(\"SELECT * FROM orders WHERE id = $1\", [orderId])", category: "Safe" },
              { text: "Python (psycopg): cur.execute(\"SELECT * FROM orders WHERE id = %s\" % order_id)", category: "Vulnerable" },
              { text: "A sort column taken straight from the URL and inserted after ORDER BY", category: "Vulnerable" },
              { text: "A sort column looked up in a fixed allowlist of column names, with a default for anything else", category: "Safe" },
            ],
            explain:
              "Safe versions pass values separately through placeholders, or only ever insert developer-chosen identifiers. Vulnerable versions build SQL text from user input, whether by concatenation, f-strings or the % operator.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does a parameterised query prevent SQL injection?",
              options: [
                "The SQL is parsed before the value arrives, so the value stays data",
                "The database driver escapes any quote characters in the input before running it",
                "Placeholders encrypt the value before sending it",
                "It rejects any input longer than a set limit",
              ],
              answer: 0,
              feedback: [
                "Correct: the query's structure is fixed first; the parameter cannot change it.",
                "Nothing is escaped into the SQL text. The value is sent separately and stored exactly as given, quotes included.",
                "Parameters are about separation from the SQL text, not encryption.",
                "Length limits are not what makes parameters safe.",
              ],
              explain: "Parameters separate code from data: the query structure is fixed, and values cannot alter it.",
            },
            {
              type: "debug",
              language: "python",
              prompt: "This Python function looks up a book by title using the sqlite3 module. Click the line that is vulnerable to SQL injection.",
              code: "def find_book(conn, title):\n    cur = conn.cursor()\n    cur.execute(\"SELECT id, title FROM books WHERE title = '\" + title + \"'\")\n    return cur.fetchone()",
              answerLine: 3,
              fix: "    cur.execute(\"SELECT id, title FROM books WHERE title = ?\", (title,))",
              explain: "Concatenating title into the SQL text lets its characters change the query. Use a ? placeholder and pass title as a parameter.",
            },
          ],
          takeaways: [
            "SQL injection happens when untrusted input is pasted into SQL text and changes its meaning.",
            "Parameterised queries send values separately, so they can never be read as SQL.",
            "Placeholders differ by library (?, $1, %s), but the principle is the same.",
            "Identifiers cannot be parameters: choose them from an allowlist, and use least privilege as a further layer.",
          ],
          resources: [
            { title: "OWASP SQL Injection Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", note: "Primary defences and additional layers" },
            { title: "SQL injection (Wikipedia)", url: "https://en.wikipedia.org/wiki/SQL_injection", note: "Background and history" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A query that looks up orders by customer_id has become slow as the orders table grew to several million rows. EXPLAIN QUERY PLAN shows SCAN orders.",
            prompt: "What is the most appropriate first step?",
            options: [
              "Create an index on orders(customer_id) and check that the plan now shows SEARCH",
              "Create an index on every column of orders",
              "Rewrite the query with SELECT * so the database can optimise it",
              "Add LIMIT 1 to every query on orders",
            ],
            answer: 0,
            feedback: [
              "Correct: index the column used in the filter, then confirm the planner uses it.",
              "Indexing everything slows every write and wastes space; most indexes would be unused.",
              "Selecting more columns does not help the database find rows.",
              "LIMIT changes the results and does not address how rows are found.",
            ],
            explain: "Target the specific slow query with an index on its filter column, and verify with the plan.",
          },
          {
            type: "fill",
            prompt: "To discard every change made since BEGIN, you run ____.",
            accept: ["ROLLBACK", "rollback", "ROLLBACK;"],
            explain: "ROLLBACK ends the transaction and undoes its changes; COMMIT would make them permanent.",
          },
          {
            type: "multi",
            prompt: "Which statements about transactions are true? Select all that apply.",
            options: [
              "Without BEGIN, each statement runs in its own transaction (autocommit)",
              "ROLLBACK can undo a transaction that was committed yesterday",
              "Changes made inside a transaction are visible to that transaction before COMMIT",
              "A long-open transaction can make other writers wait",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: autocommit makes each statement atomic by itself.",
              "Committed changes are durable; ROLLBACK only affects the open transaction.",
              "Correct: you see your own uncommitted changes; others do not.",
              "Correct: locks held by a transaction can block other writers until it ends.",
            ],
            explain: "Transactions are atomic and isolated, committed work is durable, and open transactions hold locks.",
          },
          {
            type: "order",
            prompt: "A shop application saves order 10, with foreign keys enforced. Order the steps so that a failure can never leave an order without its items, or a confirmation for an order that was not saved.",
            items: [
              "BEGIN;",
              "INSERT INTO orders (id, customer_id, ordered_on, status) VALUES (10, 2, '2025-10-22', 'pending');",
              "INSERT INTO order_items (order_id, product_id, quantity) VALUES (10, 3, 1);",
              "COMMIT;",
              "Show the customer the order confirmation",
            ],
            explain: "BEGIN comes first so that both inserts belong to one transaction. The order row must exist before an item can refer to it. The order is only saved once COMMIT succeeds, so the confirmation waits until then.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This Node.js function finds a product by name. Click the line that makes it vulnerable to SQL injection.",
            code: "function findProduct(db, name) {\n  const sql = `SELECT id, price FROM products WHERE name = '${name}'`;\n  return db.prepare(sql).get();\n}",
            answerLine: 2,
            fix: "  const sql = \"SELECT id, price FROM products WHERE name = ?\";  // then db.prepare(sql).get(name)",
            explain: "The template literal pastes name into the SQL text. Use a ? placeholder and pass name to get().",
          },
          {
            type: "single",
            prompt: "A user chooses a sort column from a dropdown. Which approach is safe?",
            options: [
              "Map the choice through a fixed allowlist of column names",
              "Pass the column name as a ? parameter so it is treated as data",
              "Insert the value directly, because a dropdown sends a listed option",
              "Remove spaces from the value before inserting it",
            ],
            answer: 0,
            feedback: [
              "Correct: only developer-defined identifiers ever reach the SQL text.",
              "Placeholders stand for values, not identifiers; ORDER BY ? sorts by a constant, not a column.",
              "Requests can be crafted by hand, so any value can arrive regardless of the dropdown.",
              "Stripping spaces does not make arbitrary input safe.",
            ],
            explain: "Identifiers cannot be parameterised, so map user choices onto an allowlist.",
          },
          {
            type: "short",
            prompt: "Two cashiers each run SELECT stock, subtract 1 in their program, then UPDATE the stock with the result. Explain what can go wrong and how to fix it.",
            modelAnswer:
              "If both read the stock before either writes, they both compute the same new value, so one sale is lost and the stock is too high, or an item is sold twice. The fix is to let the database check and change the value in one atomic statement: UPDATE products SET stock = stock - 1 WHERE id = ? AND stock >= 1, and treat 0 changed rows as sold out.",
            keyPoints: [
              "Interleaved read-modify-write sequences cause a lost update",
              "Both cashiers can sell the same last item",
              "Use a single conditional UPDATE such as stock = stock - 1 WHERE stock >= 1",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Library loans database",
    brief: `A small community library lends books to members and currently tracks everything in a spreadsheet. Copies go missing, overdue books are found by scrolling, and nobody can say which titles are popular. Your job is to design and build a SQLite database for it, fill it with realistic sample data, and write the queries the librarians need.

The library has **members**, **books** (titles, with an ISBN), **authors** (a book can have several authors, and an author several books) and physical **copies** of each book. A **loan** records that a member borrowed a copy on a date, when it is due, and when it was returned, which stays empty until it comes back.

Work in any SQLite tool, such as the sqlite3 command-line shell or DB Browser for SQLite. Keep everything in three script files: \`schema.sql\` (tables, constraints and indexes), \`data.sql\` (sample data) and \`queries.sql\` (numbered queries, each with a one-line comment saying what question it answers). Run \`PRAGMA foreign_keys = ON;\` at the top of each script and each session. Treat **2026-03-01** as "today" so your results are reproducible.

## Setup

The in-browser SQL lab starts every run from a fresh copy of its own datasets, so build the capstone in a local tool instead:

- **Get the sqlite3 shell.** macOS includes \`sqlite3\`. On Debian or Ubuntu Linux, run \`sudo apt install sqlite3\`. On Windows, download the "Command-line tools for Windows" bundle from the SQLite download page (sqlite.org/download.html) and unzip it. DB Browser for SQLite is a graphical alternative.
- **Build the database from your scripts:** \`sqlite3 library.db ".read schema.sql"\`, then \`sqlite3 library.db ".read data.sql"\`. These work in PowerShell, Command Prompt, macOS and Linux. Inside an open shell, \`.read queries.sql\` runs a script file.
- **Make results readable** with \`.headers on\` and \`.mode table\`.
- **Stop on the first error.** By default the shell reports an error and carries on with the next statement, so a script of \`BEGIN;\`, a good \`INSERT\`, a failing \`INSERT\` and \`COMMIT;\` still commits the good row. Start every script with \`.bail on\`: the shell then stops at the error, before \`COMMIT\`, and the open transaction is rolled back. Put \`PRAGMA foreign_keys = ON;\` on the next line, because each build command above opens a new connection with foreign keys off, and orphaned rows would load without an error. In application code, catch the error and run \`ROLLBACK\`.`,
    requirements: [
      "schema.sql creates at least six tables: members, authors, books, book_authors (junction table), copies and loans, each with a primary key",
      "Every relationship is a declared foreign key, and foreign keys are enforced with PRAGMA foreign_keys = ON",
      "Constraints enforce: required fields NOT NULL, member email and book ISBN UNIQUE, due date after loan date, and returned date (when present) not before the loan date",
      "A copy cannot be on loan twice at once, enforced by the database (for example a partial unique index on loans(copy_id) WHERE returned_on IS NULL)",
      "data.sql contains at least 8 members, 10 books, 12 authors, 15 copies and 20 loans, including returned loans, open loans, overdue loans, a member with no loans and a book that has never been borrowed",
      "queries.sql answers at least 8 questions: copies currently on loan with borrower and due date; overdue loans as of 2026-03-01; loans per member including members with zero; the five most borrowed books; books with their authors' names; members with more than two open loans; books never borrowed; available copies per book",
      "queries.sql also contains a borrow operation, a return operation, and a hand-over that returns a copy and lends it to the next member in one transaction",
      "At least one index on a foreign key column used in joins, with a comment showing EXPLAIN QUERY PLAN output before and after",
      "A short README explains the design, including why the schema is in third normal form, and shows the borrow operation written as a parameterised query in Python or JavaScript",
    ],
    milestones: [
      {
        id: "schema",
        title: "Design the schema",
        description: "Identify the entities and relationships, then write schema.sql with keys and constraints. Sketch the tables and their foreign keys before writing any SQL.",
        checks: [
          "schema.sql runs without errors on an empty database",
          "Every table has a primary key and every relationship is a foreign key",
          "Inserting a member with a duplicate email fails with a UNIQUE constraint error",
          "Inserting a loan whose due date is before its loan date fails with a CHECK constraint error",
        ],
      },
      {
        id: "sample-data",
        title: "Load realistic sample data",
        description: "Write data.sql with enough variety to exercise every query, including the edge cases: overdue loans, a member with no loans, a never-borrowed book and a book with two authors.",
        checks: [
          "data.sql runs without errors after schema.sql with foreign keys enabled",
          "SELECT COUNT(*) on each table meets the minimum row counts",
          "At least one loan has returned_on IS NULL and a due date before 2026-03-01",
        ],
      },
      {
        id: "reporting-queries",
        title: "Write the reporting queries",
        description: "Write the eight required queries in queries.sql. Before running each, predict roughly how many rows it should return from your data, then compare.",
        checks: [
          "Each query has a comment stating the question it answers",
          "The loans-per-member query includes the member with no loans, showing 0",
          "The books-never-borrowed query returns exactly the books you expect from your data",
          "No query double counts: totals match a manual count for at least one member",
        ],
      },
      {
        id: "changes-and-safety",
        title: "Add transactions, indexes and safe access",
        description: "Write the borrow and return operations and the hand-over transaction, add and justify indexes, and document the parameterised borrow operation.",
        checks: [
          "Borrowing an already-loaned copy fails with a constraint error (UNIQUE if you use the partial index, or your own message if you use a trigger)",
          "A hand-over whose new loan fails can be rolled back, leaving the old loan still open",
          "EXPLAIN QUERY PLAN shows SEARCH using your index for the loans-by-member lookup",
          "The README's code example uses placeholders, not string concatenation, for every value",
        ],
      },
    ],
    testCases: [
      {
        name: "Duplicate email is rejected",
        steps: "Insert a new member using an email address that already belongs to another member.",
        expected: "The insert fails with a UNIQUE constraint error and the members table is unchanged.",
      },
      {
        name: "A copy cannot be borrowed twice",
        steps: "Choose a copy with an open loan (returned_on IS NULL) and insert a second loan for it with returned_on NULL.",
        expected: "The insert fails with a constraint error (UNIQUE from the partial index, or your trigger's own message), and the loans table is unchanged.",
      },
      {
        name: "Orphan loans are rejected",
        steps: "With PRAGMA foreign_keys = ON, insert a loan for member_id 9999, which does not exist.",
        expected: "The insert fails with a FOREIGN KEY constraint error.",
      },
      {
        name: "Members with no loans are counted as zero",
        steps: "Run the loans-per-member query.",
        expected: "Every member appears exactly once, and the member with no loans shows 0, not 1 and not missing.",
      },
      {
        name: "A rolled-back borrow leaves no trace",
        steps: "Count the loans, run BEGIN, insert a loan, run ROLLBACK, then count again.",
        expected: "Both counts are identical.",
      },
      {
        name: "A failed hand-over leaves no partial change",
        steps: "With foreign keys enforced, run BEGIN, mark an open loan as returned, then insert the next loan for member_id 9999. After the error, run ROLLBACK.",
        expected: "The insert fails with a FOREIGN KEY constraint error, and after the rollback the original loan is still open.",
      },
    ],
    rubric: [
      {
        criterion: "Schema design and normalisation",
        levels: {
          excellent: "Tables model each entity once, many-to-many relationships use junction tables, no column depends on anything but its table's key, and the README explains the design choices clearly.",
          proficient: "The schema is normalised with correct keys and relationships, with minor redundancy or a thin explanation.",
          developing: "Facts are duplicated across tables, lists are packed into single columns, or relationships are missing foreign keys.",
        },
      },
      {
        criterion: "Integrity constraints",
        levels: {
          excellent: "All required rules are enforced by the database, including the one-open-loan-per-copy rule, and the test cases demonstrate each one failing correctly.",
          proficient: "Most rules are enforced by constraints; one rule relies on application behaviour or is untested.",
          developing: "Few constraints are declared, so invalid data can be inserted without error.",
        },
      },
      {
        criterion: "Query correctness",
        levels: {
          excellent: "All eight queries return correct results, handle NULLs and zero counts properly, avoid double counting, and are readable with aliases and comments.",
          proficient: "Queries are mostly correct, with one or two edge cases mishandled, such as COUNT(*) after a LEFT JOIN.",
          developing: "Several queries return wrong results, miss unmatched rows or double count.",
        },
      },
      {
        criterion: "Safe changes and performance",
        levels: {
          excellent: "Borrow, return and hand-over are safe, with the multi-write hand-over in a transaction that leaves no partial state on failure; indexes are justified with before-and-after query plans; the code example is fully parameterised.",
          proficient: "Transactions and indexes are present, but justification or failure handling is incomplete.",
          developing: "Changes run without transactions, indexes are missing or unjustified, or the code example builds SQL from strings.",
        },
      },
    ],
    estimatedMinutes: 360,
    stretch: [
      "Add a reservations table so members can queue for a book that has no available copies, and a query listing the queue in order",
      "Add a fines table calculated from overdue days, with a query for each member's outstanding total",
      "Port the schema to PostgreSQL and note every change you had to make, such as identity columns and date types",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "multi",
        prompt: "Which of these does a database management system provide that a shared spreadsheet file does not? Select all that apply.",
        options: [
          "Rules such as NOT NULL and CHECK enforced on every change",
          "Safe concurrent access by many users and programs",
          "Recovery to a consistent state after a crash",
          "A guarantee that every query is fast without any design effort",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: constraints are enforced for every writer.",
          "Correct: transactions and isolation let many users work at once without overwriting each other.",
          "Correct: atomicity and durability mean a crash never leaves half-finished changes.",
          "Performance still depends on design, such as appropriate indexes.",
        ],
        explain: "A DBMS enforces declared rules, coordinates concurrent access and recovers from failures. Speed still needs good design.",
      },
      {
        type: "single",
        prompt: "Which is the best primary key for a customers table?",
        options: [
          "An integer id with no meaning outside the database",
          "The customer's email address, since it is unique and required",
          "The customer's full name combined with their date of birth",
          "The customer's country",
        ],
        answer: 0,
        feedback: [
          "Correct: a surrogate id is unique, always present and never needs to change.",
          "Emails are unique but can change, and every foreign key holding the old value would need updating.",
          "Two customers can share a name and birth date, and names change, so this is neither unique nor stable.",
          "Many customers share a country, so it cannot identify a row.",
        ],
        explain: "Primary keys should be unique, present and stable; a surrogate integer id satisfies all three.",
      },
      {
        type: "code",
        language: "sql",
        prompt: "Complete the query so it returns products in either the Pens or the Desk category.",
        code: "SELECT name, category\nFROM products\nWHERE category ____ ('Pens', 'Desk');",
        accept: ["IN", "in"],
        explain: "IN tests whether a value matches any item in a list, replacing a chain of OR conditions.",
      },
      {
        type: "code",
        language: "sql",
        prompt: "Complete the query so every customer appears with their number of orders, showing 0 for a customer with none.",
        code: "SELECT c.name, COUNT(____) AS orders\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nGROUP BY c.id, c.name;",
        accept: ["o.id", "o.customer_id", "o.status", "o.ordered_on", "DISTINCT o.id", "distinct o.id", "customer_id", "status", "ordered_on"],
        explain: "COUNT of a column from orders skips the NULLs that LEFT JOIN creates for a customer with no orders. COUNT(*) would report 1.",
      },
      {
        type: "debug",
        language: "sql",
        prompt: "This query should return the three most expensive products. Click the line that needs changing.",
        code: "SELECT name, price\nFROM products\nLIMIT 3;",
        answerLine: 3,
        fix: "ORDER BY price DESC LIMIT 3;",
        explain: "Without ORDER BY, LIMIT returns an arbitrary three rows. Sort by price descending first.",
      },
      {
        type: "single",
        prompt: "The enrollments table has 18 rows covering 9 different students. What does SELECT COUNT(DISTINCT student_id) FROM enrollments; return?",
        options: ["9", "18", "10", "1"],
        answer: 0,
        feedback: [
          "Correct: COUNT(DISTINCT ...) counts different values.",
          "That is COUNT(*), the number of rows.",
          "There are 10 students in total, but only 9 have enrollments.",
          "COUNT(DISTINCT ...) counts every different value, not just whether one exists.",
        ],
        explain: "COUNT(DISTINCT column) counts how many different non-NULL values the column holds.",
      },
      {
        type: "order",
        prompt: "Put these clauses in the order they must be written in a SELECT statement.",
        items: ["SELECT", "FROM", "JOIN ... ON", "WHERE", "GROUP BY", "HAVING", "ORDER BY", "LIMIT"],
        explain: "This is the written order. Logically, FROM and JOIN come first and SELECT is evaluated after HAVING, but the syntax fixes this sequence.",
      },
      {
        type: "order",
        prompt: "Order the lines of a query that lists courses with at least three autumn 2025 enrollments, largest first.",
        items: [
          "SELECT course_id, COUNT(*) AS students",
          "FROM enrollments",
          "WHERE term = '2025-autumn'",
          "GROUP BY course_id",
          "HAVING COUNT(*) >= 3",
          "ORDER BY students DESC;",
        ],
        explain: "WHERE filters rows before GROUP BY forms the groups, HAVING filters those groups, and ORDER BY sorts what is left.",
      },
      {
        type: "single",
        prompt: "What does WITH busy AS (SELECT course_id FROM enrollments GROUP BY course_id HAVING COUNT(*) >= 4) SELECT COUNT(*) FROM busy; count?",
        options: [
          "Courses that have at least four enrollments",
          "Enrollments in courses that have at least four of them",
          "All courses that appear in the enrollments table",
          "Students who are enrolled in at least four courses",
        ],
        answer: 0,
        feedback: [
          "Correct: busy holds one row per qualifying course, and the outer query counts those rows.",
          "The GROUP BY inside busy leaves one row per course, so individual enrollments are no longer counted.",
          "HAVING removes courses with fewer than four enrollments before the outer query runs.",
          "The grouping is by course_id, not student_id.",
        ],
        explain: "A common table expression names a result, here one row per qualifying course, for the statement that follows.",
      },
      {
        type: "multi",
        prompt: "The table reviews has rating INTEGER CHECK (rating BETWEEN 1 AND 5) and no NOT NULL. Which inserted ratings are accepted? Select all that apply.",
        options: ["3", "NULL", "0", "6"],
        answers: [0, 1],
        feedback: [
          "Correct: 3 is within the range.",
          "Correct: a CHECK that evaluates to NULL passes, so NULL is accepted unless the column is NOT NULL.",
          "0 is outside the range, so the CHECK fails.",
          "6 is outside the range, so the CHECK fails.",
        ],
        explain: "CHECK rejects only conditions that are false. Add NOT NULL when a value is required.",
      },
      {
        type: "single",
        prompt: "An order_items table has the primary key (order_id, product_id) and also a product_name column. Which normal form does product_name break, and why?",
        options: [
          "Second normal form: it depends only on product_id, part of the key",
          "First normal form: it contains text",
          "Third normal form: it depends on order_id",
          "None: copying the name makes queries faster, so it is fine",
        ],
        answer: 0,
        feedback: [
          "Correct: a column that depends on only part of a composite key breaks 2NF. Keep names in products.",
          "Text is fine in 1NF; 1NF is about one value per cell.",
          "The product name depends on the product, not on the order.",
          "Unmeasured denormalisation creates copies that can drift apart.",
        ],
        explain: "In 2NF every non-key column depends on the whole key. A product's name depends on the product alone.",
      },
      {
        type: "debug",
        language: "sql",
        prompt: "This statement should delete only Ben's (student 2) spring 2026 enrollment, but it deletes four rows. Click the faulty line.",
        code: "DELETE FROM enrollments\nWHERE student_id = 2 OR term = '2026-spring';",
        answerLine: 2,
        fix: "WHERE student_id = 2 AND term = '2026-spring';",
        explain: "OR matches every row for student 2 and every spring enrollment. Both conditions must hold, so use AND, and preview with a SELECT first.",
      },
      {
        type: "single",
        prompt: "A query filters with WHERE lower(email) = 'ben@example.edu'. There is an ordinary index on email. Why is the query still slow on a large table?",
        options: [
          "The index stores email, not lower(email), so it cannot match",
          "Text indexes are used for sorting, not for equality filters on text",
          "The index is used to check uniqueness on writes, not to speed up reads",
          "The planner skips indexes on text columns because comparisons are slow",
        ],
        answer: 0,
        feedback: [
          "Correct: wrapping the column in a function hides it from the index. Use an expression index or store emails in lower case.",
          "Text indexes support equality lookups; a plain email = '...' condition would use this one.",
          "A UNIQUE index does check writes, but the planner also uses it for reads on email itself.",
          "The planner uses text indexes for matching conditions such as email = '...'.",
        ],
        explain: "An index on a column helps conditions on that column, not on a function of it.",
      },
      {
        type: "fill",
        prompt: "In SQLite's Python and Node.js libraries, the unnamed positional placeholder, which takes values in the order you pass them, is written in the SQL text as ____.",
        accept: ["?", "a question mark", "question mark"],
        explain: "The unnamed positional placeholder is ?. SQLite also supports numbered (?1) and named forms (:name, @name, $name), which are not unnamed positional placeholders. PostgreSQL libraries commonly use $1 or %s.",
      },
      {
        type: "short",
        prompt: "A checkout inserts an order, inserts its items and reduces stock. Explain why these should run in one transaction and what happens if the second step fails.",
        modelAnswer:
          "The three changes only make sense together. In one transaction they are atomic: if inserting the items fails, the application rolls back and the order insert is undone, so the database never holds an order without items or stock that does not match. Only when every step succeeds is the transaction committed, making all the changes durable and visible together.",
        keyPoints: [
          "The changes must succeed or fail together (atomicity)",
          "A failure leads to ROLLBACK, which undoes the earlier steps",
          "COMMIT makes all the changes permanent and visible at once",
        ],
      },
    ],
  },
};
