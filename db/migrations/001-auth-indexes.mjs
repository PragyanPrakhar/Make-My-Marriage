import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI for the database you want to provision.");
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(uri, { autoCreate: false, autoIndex: false, serverSelectionTimeoutMS: 5000 });
    const db = mongoose.connection.db;
    await db.collection("users").createIndex({ emailNormalized: 1 }, {
      name: "emailNormalized_1",
      unique: true,
    });
    await db.collection("authAttemptCounts").createIndex({ expiresAt: 1 }, {
      name: "expiresAt_1",
      expireAfterSeconds: 0,
    });
    console.log("Auth indexes are ready.");
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : undefined;
    if (code === 11000) {
      console.error("Resolve duplicate normalized emails before creating the unique index.");
    } else {
      console.error("Could not provision auth indexes. Check MongoDB access, index permissions, and existing index definitions.");
    }
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
