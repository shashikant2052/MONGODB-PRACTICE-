export function validateQuery(query) {
  const lower = query.toLowerCase();

  const blocked = [
    "insert",
    "update",
    "delete",
    "drop",
    "remove",
    "createcollection",
    "createindex",
    "mapreduce",
    "bulk",
  ];

  for (let word of blocked) {
    if (lower.includes(word)) {
      return {
        ok: false,
        error: `Operation blocked: '${word}' is not allowed.`,
      };
    }
  }

  // Only allow find() or aggregate()
  if (!lower.includes("find(") && !lower.includes("aggregate(")) {
    return {
      ok: false,
      error: "Only find() and aggregate() operations are allowed.",
    };
  }

  return { ok: true };
}
