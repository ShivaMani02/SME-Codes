/**
 * CLASS 43 — MongoDB Indexes & Aggregation Live Demo
 *
 * Runs against your MONGO_URI from .env using separate `c43_*` collections
 * (never modifies or deletes your existing `employees` collection).
 *
 * Usage:
 *   node class43Demo.js            # seed demo collections + run every Class 43 demo
 *   node class43Demo.js --cleanup  # drop all c43_* demo collections
 */

// ----CLASS COMMANDS

// db.employees.insertMany([
//   {_id: 1, name: 'Clark', dept: 'Sales' },
//   {_id: 2, name: 'Dave', dept: 'Accounting' },
//   {_id: 3, name: 'Ava', dept: 'Sales' },
//   {_id: 4, name: 'John', dept: 'HR' },
//   {_id: 5, name: 'Emma', dept: 'IT' },
//   {_id: 6, name: 'Michael', dept: 'Finance' },
//   {_id: 7, name: 'Sophia', dept: 'Marketing' },
//   {_id: 8, name: 'Daniel', dept: 'Sales' },
//   {_id: 9, name: 'Olivia', dept: 'Accounting' },
//   {_id: 10, name: 'James', dept: 'IT' },
//   {_id: 11, name: 'William', dept: 'HR' },
//   {_id: 12, name: 'Isabella', dept: 'Finance' },
//   {_id: 13, name: 'Benjamin', dept: 'Marketing' },
//   {_id: 14, name: 'Mia', dept: 'Sales' },
//   {_id: 15, name: 'Lucas', dept: 'IT' },
//   {_id: 16, name: 'Charlotte', dept: 'Accounting' },
//   {_id: 17, name: 'Henry', dept: 'HR' },
//   {_id: 18, name: 'Amelia', dept: 'Finance' },
//   {_id: 19, name: 'Alexander', dept: 'Marketing' },
//   {_id: 20, name: 'Evelyn', dept: 'Sales' },
//   {_id: 21, name: 'Ethan', dept: 'IT' },
//   {_id: 22, name: 'Harper', dept: 'Accounting' },
//   {_id: 23, name: 'Mason', dept: 'HR' },
//   {_id: 24, name: 'Abigail', dept: 'Finance' },
//   {_id: 25, name: 'Logan', dept: 'Marketing' },
//   {_id: 26, name: 'Ella', dept: 'Sales' },
//   {_id: 27, name: 'Jacob', dept: 'IT' },
//   {_id: 28, name: 'Grace', dept: 'Accounting' },
//   {_id: 29, name: 'Sebastian', dept: 'HR' },
//   {_id: 30, name: 'Lily', dept: 'Finance' }
// ]);

// // db.employees.find({dept: 'Sales'}).explain("executionStats");

// // db.employees.getIndexes();

// // db.employees.aggregate(
// //   [
// //     {
// //       $match: {
// //         dept: 'Sales'
// //       }
// //     }
// //   ]
// // )


// db.employees.aggregate(
//   [
//     {
//       $sort: {
//         name: 1
//       }
//     }
//   ]
// )






//----------------------------------------------------------------





require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Employee = require("./models/Employee");

const DEMO_COLLECTIONS = [
  "c43_users",
  "c43_orders",
  "c43_articles",
  "c43_sessions",
];

// Recursively read plan stages (e.g. "FETCH -> IXSCAN" or "COLLSCAN")
const getStagePath = (stage) => {
  if (!stage) return "UNKNOWN";
  const parts = [stage.stage];
  if (stage.inputStage) parts.push(getStagePath(stage.inputStage));
  if (stage.inputStages) parts.push(stage.inputStages.map(getStagePath).join(" | "));
  return parts.join(" -> ");
};

const summarizeExplain = (label, plan) => {
  const { executionStats, queryPlanner } = plan;
  return {
    query: label,
    stage: getStagePath(queryPlanner?.winningPlan),
    returned: executionStats?.nReturned,
    docsExamined: executionStats?.totalDocsExamined,
    keysExamined: executionStats?.totalKeysExamined,
    timeMs: executionStats?.executionTimeMillis,
  };
};

const section = (title) => {
  console.log(`\n${"=".repeat(70)}`);
  console.log(`  ${title}`);
  console.log("=".repeat(70));
};

const cleanupDemoCollections = async (db) => {
  const existing = (await db.listCollections().toArray()).map((c) => c.name);
  for (const name of DEMO_COLLECTIONS) {
    if (existing.includes(name)) {
      await db.collection(name).drop();
      console.log(`Dropped collection: ${name}`);
    }
  }
};

const seedDemoData = async (db) => {
  const usersCol = db.collection("c43_users");
  const ordersCol = db.collection("c43_orders");
  const articlesCol = db.collection("c43_articles");
  const sessionsCol = db.collection("c43_sessions");

  const shivanshId = new mongoose.Types.ObjectId();
  const priyaId = new mongoose.Types.ObjectId();

  // 2 named users + 2,000 dummy users for visible COLLSCAN vs IXSCAN stats
  const cities = ["Delhi", "Mumbai", "Bengaluru", "Pune", "Hyderabad"];
  const skillPool = ["JavaScript", "Node.js", "Express", "MongoDB", "React", "AWS"];

  const users = [
    {
      _id: shivanshId,
      name: "Shivansh",
      email: "shivansh@example.com",
      city: "Delhi",
      age: 24,
      skills: ["Node.js", "MongoDB", "Express"],
    },
    {
      _id: priyaId,
      name: "Priya",
      email: "priya@example.com",
      city: "Bengaluru",
      age: 27,
      skills: ["React", "JavaScript", "MongoDB"],
    },
  ];

  for (let i = 1; i <= 2000; i++) {
    users.push({
      name: `User ${i}`,
      email: `user${i}@example.com`,
      city: cities[i % cities.length],
      age: 18 + (i % 43),
      skills: [skillPool[i % skillPool.length], skillPool[(i + 2) % skillPool.length]],
    });
  }

  await usersCol.insertMany(users);

  // Exact sample orders from Class 43 notes (userId uses ObjectId to match c43_users._id)
  const orders = [
    {
      orderId: 101,
      userId: shivanshId,
      status: "Delivered",
      amount: 51500,
      createdAt: new Date("2026-12-10T10:00:00Z"),
      items: [
        { name: "Laptop", category: "Electronics", price: 50000, quantity: 1 },
        { name: "Mouse", category: "Electronics", price: 500, quantity: 2 },
        { name: "Notebook", category: "Stationery", price: 50, quantity: 10 },
      ],
    },
    {
      orderId: 102,
      userId: priyaId,
      status: "Delivered",
      amount: 1600,
      createdAt: new Date("2026-12-12T12:00:00Z"),
      items: [
        { name: "Pen", category: "Stationery", price: 20, quantity: 5 },
        { name: "Keyboard", category: "Electronics", price: 1500, quantity: 1 },
      ],
    },
    {
      orderId: 103,
      userId: shivanshId,
      status: "Pending",
      amount: 2000,
      createdAt: new Date("2026-12-15T15:00:00Z"),
      items: [
        { name: "Headphones", category: "Electronics", price: 2000, quantity: 1 },
      ],
    },
  ];
  await ordersCol.insertMany(orders);

  await articlesCol.insertMany([
    {
      title: "MongoDB Index Basics",
      content: "An index speeds up MongoDB queries and avoids full collection scans.",
    },
    {
      title: "Aggregation Pipelines",
      content: "Use match, group, unwind, and lookup stages for analytics.",
    },
    {
      title: "Understanding Compound Indexes",
      content: "Follow the ESR rule when designing a MongoDB index for sort and range.",
    },
  ]);

  await sessionsCol.insertMany([
    { userId: shivanshId, token: "demo-session-1", createdAt: new Date() },
    { userId: priyaId, token: "demo-session-2", createdAt: new Date() },
  ]);

  return { usersCol, ordersCol, articlesCol, sessionsCol, shivanshId };
};

const run = async () => {
  await connectDB();
  const db = mongoose.connection.db;

  if (process.argv.includes("--cleanup")) {
    section("CLEANUP — Dropping c43_* Demo Collections");
    await cleanupDemoCollections(db);
    await mongoose.disconnect();
    return;
  }

  // Fresh reset of only c43_* demo collections (safe to re-run anytime)
  await cleanupDemoCollections(db);
  const { usersCol, ordersCol, articlesCol, sessionsCol, shivanshId } =
    await seedDemoData(db);
  console.log("Seeded c43_users (2002), c43_orders (3), c43_articles (3), c43_sessions (2)");

  // ---------------------------------------------------------------------------
  section("02. COLLSCAN vs IXSCAN (explain('executionStats'))");
  // ---------------------------------------------------------------------------
  const beforePlan = await usersCol
    .find({ email: "user1500@example.com" })
    .explain("executionStats");

  await usersCol.createIndex({ email: 1 }, { unique: true });

  const afterPlan = await usersCol
    .find({ email: "user1500@example.com" })
    .explain("executionStats");

  console.table([
    summarizeExplain("BEFORE index (email)", beforePlan),
    summarizeExplain("AFTER unique index (email)", afterPlan),
  ]);

  // ---------------------------------------------------------------------------
  section("03. MANAGING INDEXES (createIndex, unique, getIndexes, dropIndex)");
  // ---------------------------------------------------------------------------
  const createdName = await usersCol.createIndex({ name: 1 });
  console.log("Created single-field index:", createdName);

  try {
    await usersCol.insertOne({ name: "Dup Test", email: "user1500@example.com" });
  } catch (err) {
    console.log(`Duplicate email blocked by unique index -> code: ${err.code}`);
  }

  await usersCol.dropIndex("name_1");
  console.log("Dropped index: name_1 (note: _id_ can never be dropped)");

  // ---------------------------------------------------------------------------
  section("04. INDEX TYPES (Single, Compound, Multikey, Text, TTL)");
  // ---------------------------------------------------------------------------
  await usersCol.createIndex({ city: 1, age: -1 }); // Compound
  await usersCol.createIndex({ skills: 1 }); // Multikey (array field)
  await articlesCol.createIndex({ title: "text", content: "text" }); // Text (max 1 per collection)
  await sessionsCol.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 }); // TTL

  const multikeyExplain = await usersCol
    .find({ skills: "MongoDB" })
    .explain("executionStats");
  console.log("Multikey query explain:");
  console.table([summarizeExplain('skills: "MongoDB"', multikeyExplain)]);

  const textResults = await articlesCol
    .find({ $text: { $search: "mongodb index" } })
    .project({ title: 1, _id: 0 })
    .toArray();
  console.log('Text search results for "mongodb index":', textResults);

  console.log("\nc43_users indexes:", await usersCol.indexes());
  console.log("c43_articles indexes:", await articlesCol.indexes());
  console.log("c43_sessions indexes (TTL 3600s):", await sessionsCol.indexes());

  // ---------------------------------------------------------------------------
  section("05. COMPOUND INDEX, ESR & LEFTMOST PREFIX");
  // ---------------------------------------------------------------------------
  await ordersCol.createIndex({ userId: 1, status: 1, createdAt: -1 });
  console.log("Created ESR index on c43_orders: { userId: 1, status: 1, createdAt: -1 }");

  const prefixChecks = await Promise.all([
    ordersCol.find({ userId: shivanshId }).explain("executionStats"),
    ordersCol
      .find({ userId: shivanshId, status: "Delivered" })
      .sort({ createdAt: -1 })
      .explain("executionStats"),
    ordersCol.find({ status: "Delivered" }).explain("executionStats"),
    ordersCol.find({}).sort({ createdAt: -1 }).explain("executionStats"),
  ]);

  console.table([
    summarizeExplain("{ userId } (leftmost prefix)", prefixChecks[0]),
    summarizeExplain("{ userId, status } + sort createdAt (ESR)", prefixChecks[1]),
    summarizeExplain("{ status } only (skips prefix)", prefixChecks[2]),
    summarizeExplain("sort createdAt only (skips prefix)", prefixChecks[3]),
  ]);

  // ---------------------------------------------------------------------------
  section("08. AGGREGATION — $match & $group (accumulators)");
  // ---------------------------------------------------------------------------
  const deliveredOrders = await ordersCol
    .aggregate([{ $match: { status: "Delivered" } }, { $project: { orderId: 1, amount: 1, _id: 0 } }])
    .toArray();
  console.log("$match Delivered orders:", deliveredOrders);

  const groupedByUser = await ordersCol
    .aggregate([
      {
        $group: {
          _id: "$userId",
          totalOrders: { $sum: 1 },
          totalAmount: { $sum: "$amount" },
          avgAmount: { $avg: "$amount" },
          minAmount: { $min: "$amount" },
          maxAmount: { $max: "$amount" },
          statuses: { $addToSet: "$status" },
        },
      },
      { $sort: { totalAmount: -1 } },
    ])
    .toArray();
  console.log("$group by userId:", groupedByUser);

  // ---------------------------------------------------------------------------
  section("09. AGGREGATION — $sort -> $skip -> $limit -> $project");
  // ---------------------------------------------------------------------------
  const pageResults = await ordersCol
    .aggregate([
      { $sort: { amount: -1 } },
      { $skip: 1 },
      { $limit: 2 },
      { $project: { orderId: 1, status: 1, amount: 1, _id: 0 } },
    ])
    .toArray();
  console.log("Pagination (sort desc, skip 1, limit 2):", pageResults);

  // ---------------------------------------------------------------------------
  section("10. AGGREGATION — $unwind & $lookup");
  // ---------------------------------------------------------------------------
  const unwound = await ordersCol
    .aggregate([
      { $match: { orderId: 101 } },
      { $unwind: "$items" },
      { $project: { orderId: 1, item: "$items.name", _id: 0 } },
    ])
    .toArray();
  console.log("$unwind items for order 101 (3 docs):", unwound);

  const joined = await ordersCol
    .aggregate([
      {
        $lookup: {
          from: "c43_users",
          localField: "userId",
          foreignField: "_id",
          as: "userDetails",
        },
      },
      {
        $project: {
          orderId: 1,
          status: 1,
          amount: 1,
          customerName: { $first: "$userDetails.name" },
          customerCity: { $first: "$userDetails.city" },
          _id: 0,
        },
      },
      { $sort: { orderId: 1 } },
    ])
    .toArray();
  console.log("$lookup orders with c43_users:", joined);

  // ---------------------------------------------------------------------------
  section("11. COMPLETE PIPELINE — Total Sales by Category (Bug vs Fix)");
  // ---------------------------------------------------------------------------
  const categorySalesBuggy = await ordersCol
    .aggregate([
      { $match: { status: "Delivered" } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.category",
          totalSales: { $sum: "$items.price" }, // ignores quantity
          totalQuantity: { $sum: "$items.quantity" },
        },
      },
      { $sort: { totalSales: -1 } },
      { $project: { category: "$_id", totalSales: 1, totalQuantity: 1, _id: 0 } },
    ])
    .toArray();
  console.log("Using $sum: '$items.price' (ignores quantity):", categorySalesBuggy);

  const categorySalesFixed = await ordersCol
    .aggregate([
      { $match: { status: "Delivered" } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.category",
          totalSales: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
          totalQuantity: { $sum: "$items.quantity" },
        },
      },
      { $sort: { totalSales: -1 } },
      { $project: { category: "$_id", totalSales: 1, totalQuantity: 1, _id: 0 } },
    ])
    .toArray();
  console.log("Using $multiply: [price, quantity] (CORRECT):", categorySalesFixed);

  // ---------------------------------------------------------------------------
  section("BONUS. READ-ONLY CHECK ON YOUR EXISTING `employees` COLLECTION");
  // ---------------------------------------------------------------------------
  const empCount = await Employee.countDocuments();
  console.log(`Existing employees count: ${empCount}`);
  console.log("Existing Employee indexes:", await Employee.collection.indexes());

  const empExplain = await Employee.find({
    department: "Engineering",
    age: { $gte: 25 },
  })
    .sort({ createdAt: -1 })
    .explain("executionStats");
  console.table([summarizeExplain("GET /employees?department=Engineering&minAge=25", empExplain)]);

  const empStats = await Employee.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: "$department",
        totalEmployees: { $sum: 1 },
        totalSalary: { $sum: "$salary" },
        avgSalary: { $avg: "$salary" },
      },
    },
    { $sort: { totalSalary: -1 } },
    {
      $project: {
        department: "$_id",
        totalEmployees: 1,
        totalSalary: 1,
        avgSalary: { $round: ["$avgSalary", 2] },
        _id: 0,
      },
    },
  ]);
  console.log("Department salary stats (active employees):", empStats);

  console.log("\nDone! Inspect `c43_*` collections & indexes in MongoDB Compass/Atlas.");
  console.log("To remove the demo collections later, run: node class43Demo.js --cleanup\n");

  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Demo failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
