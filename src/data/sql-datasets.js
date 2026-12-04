/*
 * Sample SQLite databases shared by the SQL Lab and SQL exercises.
 * All data is fictional. Pure module.
 */
export const SQL_DATASETS = {
  school: {
    title: "School",
    description: "Students, courses and enrollments at a small fictional college.",
    tables: ["students", "courses", "enrollments"],
    sql: `
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  year INTEGER NOT NULL CHECK (year BETWEEN 1 AND 4),
  city TEXT
);
CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  credits INTEGER NOT NULL
);
CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id INTEGER NOT NULL REFERENCES courses(id),
  term TEXT NOT NULL,
  grade INTEGER CHECK (grade BETWEEN 0 AND 100)
);
INSERT INTO students (id, name, email, year, city) VALUES
 (1,'Amara Okafor','amara@example.edu',2,'Lagos'),
 (2,'Ben Carter','ben@example.edu',1,'Leeds'),
 (3,'Chen Wei','chen@example.edu',3,'Shanghai'),
 (4,'Dara Murphy','dara@example.edu',4,'Dublin'),
 (5,'Elif Yilmaz','elif@example.edu',2,'Izmir'),
 (6,'Farah Haddad','farah@example.edu',1,NULL),
 (7,'Gabriel Silva','gabriel@example.edu',3,'Recife'),
 (8,'Hana Sato','hana@example.edu',2,'Osaka'),
 (9,'Isaac Mensah','isaac@example.edu',4,'Accra'),
 (10,'Julia Novak','julia@example.edu',1,'Brno');
INSERT INTO courses (id, code, title, department, credits) VALUES
 (1,'CS101','Introduction to Programming','Computer Science',4),
 (2,'CS201','Data Structures','Computer Science',4),
 (3,'MA101','Calculus I','Mathematics',3),
 (4,'MA210','Statistics','Mathematics',3),
 (5,'DS150','Design Basics','Design',2),
 (6,'CS310','Databases','Computer Science',3);
INSERT INTO enrollments (id, student_id, course_id, term, grade) VALUES
 (1,1,1,'2025-autumn',88),(2,1,3,'2025-autumn',74),(3,2,1,'2025-autumn',65),
 (4,3,2,'2025-autumn',91),(5,3,6,'2025-autumn',84),(6,4,6,'2025-autumn',79),
 (7,4,4,'2025-autumn',95),(8,5,1,'2025-autumn',58),(9,5,5,'2025-autumn',90),
 (10,7,2,'2025-autumn',72),(11,8,3,'2025-autumn',81),(12,8,5,'2025-autumn',NULL),
 (13,9,6,'2025-autumn',99),(14,9,4,'2025-autumn',87),(15,10,1,'2025-autumn',NULL),
 (16,1,2,'2026-spring',NULL),(17,2,3,'2026-spring',NULL),(18,7,6,'2026-spring',NULL);
`,
  },
  shop: {
    title: "Shop",
    description: "Customers, products and orders for a fictional online stationery shop.",
    tables: ["customers", "products", "orders", "order_items"],
    sql: `
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  joined TEXT NOT NULL
);
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  ordered_on TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','shipped','delivered','cancelled'))
);
CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO customers (id, name, country, joined) VALUES
 (1,'Nadia Rahman','Bangladesh','2024-02-11'),
 (2,'Oliver Grant','United Kingdom','2024-05-30'),
 (3,'Priya Nair','India','2024-07-02'),
 (4,'Quentin Moreau','France','2025-01-19'),
 (5,'Rosa Delgado','Mexico','2025-03-08'),
 (6,'Sven Lund','Sweden','2025-06-21');
INSERT INTO products (id, name, category, price, stock) VALUES
 (1,'Dot-grid notebook','Notebooks',12.5,40),
 (2,'Lined notebook','Notebooks',9.0,0),
 (3,'Fineliner set','Pens',15.0,25),
 (4,'Fountain pen','Pens',42.0,6),
 (5,'Desk lamp','Desk',35.0,12),
 (6,'Pencil case','Accessories',8.5,30),
 (7,'Washi tape','Accessories',4.0,100);
INSERT INTO orders (id, customer_id, ordered_on, status) VALUES
 (1,1,'2025-09-01','delivered'),(2,2,'2025-09-03','delivered'),
 (3,1,'2025-09-15','shipped'),(4,3,'2025-09-20','cancelled'),
 (5,4,'2025-10-02','pending'),(6,5,'2025-10-05','delivered'),
 (7,3,'2025-10-11','delivered'),(8,2,'2025-10-12','pending');
INSERT INTO order_items (order_id, product_id, quantity) VALUES
 (1,1,2),(1,3,1),(2,4,1),(3,7,5),(3,6,1),(4,5,1),
 (5,1,1),(5,2,3),(6,3,2),(6,7,2),(7,4,1),(7,1,1),(8,5,1),(8,6,2);
`,
  },
};
