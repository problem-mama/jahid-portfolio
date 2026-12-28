import "server-only";
import { MongoClient } from "mongodb";
import { defaultContent } from "./defaults";
import { siteContentSchema, type SiteContent } from "./schema";

type ContentDoc = { _id: string; content: SiteContent; updatedAt: Date };

const DOC_ID = "site";

// Kept on globalThis so dev hot reloads reuse the same connection pool.
const cache = globalThis as unknown as {
  mongoClient?: MongoClient;
  lastGoodContent?: SiteContent;
};

function collection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  cache.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 3000,
  });
  return cache.mongoClient.db().collection<ContentDoc>("content");
}

/**
 * For the admin form. Throws when the database fails, so the form never opens
 * with default content that a save would write over the real content.
 */
export async function getContentForEdit(): Promise<SiteContent> {
  const doc = await collection().findOne({ _id: DOC_ID });
  return doc ? siteContentSchema.parse(doc.content) : defaultContent;
}

/** For the public site. Never throws, so the site stays up without a database. */
export async function getSiteContent(): Promise<SiteContent> {
  if (!process.env.MONGODB_URI) return defaultContent;
  try {
    cache.lastGoodContent = await getContentForEdit();
    return cache.lastGoodContent;
  } catch (error) {
    console.error("Could not load site content:", error);
    return cache.lastGoodContent ?? defaultContent;
  }
}

export async function saveSiteContent(content: SiteContent) {
  await collection().updateOne(
    { _id: DOC_ID },
    { $set: { content, updatedAt: new Date() } },
    { upsert: true }
  );
}
