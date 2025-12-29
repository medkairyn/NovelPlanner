import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-7e8e08d2/health", (c) => {
  return c.json({ status: "ok" });
});

// Get all novels
app.get("/make-server-7e8e08d2/novels", async (c) => {
  try {
    const novels = await kv.getByPrefix("novel:");
    return c.json({ novels: novels || [] });
  } catch (error) {
    console.log("Error fetching novels:", error);
    return c.json({ error: "Failed to fetch novels", details: String(error) }, 500);
  }
});

// Get single novel
app.get("/make-server-7e8e08d2/novels/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const novel = await kv.get(`novel:${id}`);
    
    if (!novel) {
      return c.json({ error: "Novel not found" }, 404);
    }
    
    return c.json({ novel });
  } catch (error) {
    console.log("Error fetching novel:", error);
    return c.json({ error: "Failed to fetch novel", details: String(error) }, 500);
  }
});

// Create novel
app.post("/make-server-7e8e08d2/novels", async (c) => {
  try {
    const body = await c.req.json();
    const { title, genre, synopsis, coverImage } = body;
    
    const novel = {
      id: Date.now().toString(),
      title,
      genre: genre || "",
      synopsis: synopsis || "",
      coverImage: coverImage || "",
      createdAt: new Date().toISOString(),
      characters: [],
      plotPoints: [],
      locations: [],
      organizations: [],
      references: "",
    };
    
    await kv.set(`novel:${novel.id}`, novel);
    return c.json({ novel });
  } catch (error) {
    console.log("Error creating novel:", error);
    return c.json({ error: "Failed to create novel", details: String(error) }, 500);
  }
});

// Update novel
app.put("/make-server-7e8e08d2/novels/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    
    await kv.set(`novel:${id}`, body);
    return c.json({ novel: body });
  } catch (error) {
    console.log("Error updating novel:", error);
    return c.json({ error: "Failed to update novel", details: String(error) }, 500);
  }
});

// Delete novel
app.delete("/make-server-7e8e08d2/novels/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`novel:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.log("Error deleting novel:", error);
    return c.json({ error: "Failed to delete novel", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);