import express from "express";
import { createServer, Server } from "http";
import { storage } from "./storage.js";
import { insertFarmerSchema, insertProduceSchema, insertContactSchema, loginSchema } from "../shared/schema.js";

export async function registerRoutes(httpServer, app) {

  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = insertUserSchema.safeParse(req.body);
      if (!parsed.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: parsed.error.flatten() });
      }

      const existing = await storage.getUserByUsername(parsed.data.username);
      if (existing) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const user = await storage.createUser(parsed.data);
      return res
        .status(201)
        .json({ user: { id: user.id, username: user.username, role: user.role } });
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: parsed.error.flatten() });
      }

      const user = await storage.getUserByUsername(parsed.data.username);
      if (!user || user.password !== parsed.data.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      return res.json({
        user: { id: user.id, username: user.username, role: user.role },
      });
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", (_req, res) => {
    return res.json({ message: "Logged out" });
  });

  app.get("/api/farmers", async (_req, res) => {
    try {
      const farmers = await storage.getFarmers();
      return res.json(farmers);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch farmers" });
    }
  });

  app.post("/api/farmers", async (req, res) => {
    try {
      const parsed = insertFarmerSchema.safeParse(req.body);
      if (!parsed.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: parsed.error.flatten() });
      }

      const farmer = await storage.createFarmer(parsed.data);
      return res.status(201).json(farmer);
    } catch (error) {
      return res.status(500).json({ message: "Failed to create farmer" });
    }
  });

  app.patch("/api/farmers/:id", async (req, res) => {
    try {
      const partial = insertFarmerSchema.partial().safeParse(req.body);
      if (!partial.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: partial.error.flatten() });
      }

      const updated = await storage.updateFarmer(req.params.id, partial.data);
      if (!updated)
        return res.status(404).json({ message: "Farmer not found" });

      return res.json(updated);
    } catch (error) {
      return res.status(500).json({ message: "Failed to update farmer" });
    }
  });

  app.delete("/api/farmers/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteFarmer(req.params.id);
      if (!deleted)
        return res.status(404).json({ message: "Farmer not found" });

      return res.json({ message: "Farmer deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Failed to delete farmer" });
    }
  });

  app.get("/api/produce", async (_req, res) => {
    try {
      const items = await storage.getProduce();
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch produce" });
    }
  });

  app.post("/api/produce", async (req, res) => {
    try {
      const parsed = insertProduceSchema.safeParse(req.body);
      if (!parsed.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: parsed.error.flatten() });
      }

      const item = await storage.createProduce(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      return res.status(500).json({ message: "Failed to create produce" });
    }
  });

  app.patch("/api/produce/:id", async (req, res) => {
    try {
      const partial = insertProduceSchema.partial().safeParse(req.body);
      if (!partial.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: partial.error.flatten() });
      }

      const updated = await storage.updateProduce(req.params.id, partial.data);
      if (!updated)
        return res.status(404).json({ message: "Produce not found" });

      return res.json(updated);
    } catch (error) {
      return res.status(500).json({ message: "Failed to update produce" });
    }
  });

  app.delete("/api/produce/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduce(req.params.id);
      if (!deleted)
        return res.status(404).json({ message: "Produce not found" });

      return res.json({ message: "Produce deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Failed to delete produce" });
    }
  });

  app.get("/api/contacts", async (_req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.json(contacts);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  app.post("/api/contacts", async (req, res) => {
    try {
      const parsed = insertContactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res
          .status(400)
          .json({ message: "Invalid input", errors: parsed.error.flatten() });
      }

      const contact = await storage.createContact(parsed.data);
      return res.status(201).json(contact);
    } catch (error) {
      return res.status(500).json({ message: "Failed to create contact" });
    }
  });

  app.delete("/api/contacts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteContact(req.params.id);
      if (!deleted)
        return res.status(404).json({ message: "Contact not found" });

      return res.json({ message: "Contact deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Failed to delete contact" });
    }
  });

  return httpServer;
}

