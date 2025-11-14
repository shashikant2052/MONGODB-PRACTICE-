import { getDb } from "../config/db.js";
import { validateQuery } from "../utils/queryValidator.js";

export const runQuery = async (req, res) => {
  try {
    const { collection, query } = req.body;

    if (!collection || !query) {
      return res.status(400).json({
        success: false,
        error: "collection and query fields are required",
      });
    }

    // Validate to block unsafe operations
    const safe = validateQuery(query);
    if (!safe.ok) {
      return res.status(400).json({ success: false, error: safe.error });
    }

    const db = getDb();
    const col = db.collection(collection);

    let fn;
    let result;

    // -------------------------
    // 1. Handle .find()
    // -------------------------
    if (query.includes(".find(")) {
      const match = query.match(/find\(([\s\S]*)\)/);

      // Extract inside find(...)
      const args = match[1].trim();

      // Convert to JS
      const parsed = eval(`(${args})`);

      const filter = parsed[0] || {};
      const projection = parsed[1] || {};

      result = await col.find(filter, { projection }).limit(50).toArray();
    }

    // -------------------------
    // 2. Handle .aggregate()
    // -------------------------
    else if (query.includes(".aggregate(")) {
      const match = query.match(/aggregate\(([\s\S]*)\)/);

      const pipeline = eval(`(${match[1]})`);

      result = await col.aggregate(pipeline).limit(50).toArray();
    }

    return res.json({ success: true, data: result });
  } catch (err) {
    console.error("Query Error:", err);
    return res.status(400).json({
      success: false,
      error: err.message,
      stack: err.stack,
    });
  }
};
