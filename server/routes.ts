import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertCaseSchema, insertCaseUpdateSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      // Here you would typically send an email notification
      // For now, we just return success
      res.json({ 
        success: true, 
        message: "Mensagem enviada com sucesso!",
        contactId: contact.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Dados inválidos", 
          details: error.errors 
        });
      } else {
        console.error("Error creating contact:", error);
        res.status(500).json({ 
          error: "Erro interno do servidor" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ 
        error: "Erro ao buscar contatos" 
      });
    }
  });

  // Cases API
  app.post("/api/cases", async (req, res) => {
    try {
      const validatedData = insertCaseSchema.parse(req.body);
      
      // Remove date fields for now to avoid conversion issues
      const { expectedEndDate, actualEndDate, startDate, ...cleanData } = validatedData;
      
      const newCase = await storage.createCase(cleanData as any);
      res.json({ 
        success: true, 
        message: "Caso criado com sucesso!",
        case: newCase 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Dados inválidos", 
          details: error.errors 
        });
      } else {
        console.error("Error creating case:", error);
        res.status(500).json({ 
          error: "Erro interno do servidor" 
        });
      }
    }
  });

  app.get("/api/cases/client/:email", async (req, res) => {
    try {
      const { email } = req.params;
      const cases = await storage.getCasesByClientEmail(email);
      res.json(cases);
    } catch (error) {
      console.error("Error fetching cases:", error);
      res.status(500).json({ 
        error: "Erro ao buscar casos" 
      });
    }
  });

  app.get("/api/cases/:id", async (req, res) => {
    try {
      const caseId = parseInt(req.params.id);
      const caseData = await storage.getCaseById(caseId);
      
      if (!caseData) {
        return res.status(404).json({ error: "Caso não encontrado" });
      }
      
      res.json(caseData);
    } catch (error) {
      console.error("Error fetching case:", error);
      res.status(500).json({ 
        error: "Erro ao buscar caso" 
      });
    }
  });

  app.put("/api/cases/:id", async (req, res) => {
    try {
      const caseId = parseInt(req.params.id);
      const updateData = req.body;
      const updatedCase = await storage.updateCase(caseId, updateData);
      res.json({ 
        success: true, 
        message: "Caso atualizado com sucesso!",
        case: updatedCase 
      });
    } catch (error) {
      console.error("Error updating case:", error);
      res.status(500).json({ 
        error: "Erro ao atualizar caso" 
      });
    }
  });

  // Case Updates API
  app.post("/api/case-updates", async (req, res) => {
    try {
      const validatedData = insertCaseUpdateSchema.parse(req.body);
      const newUpdate = await storage.createCaseUpdate(validatedData);
      res.json({ 
        success: true, 
        message: "Atualização criada com sucesso!",
        update: newUpdate 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          error: "Dados inválidos", 
          details: error.errors 
        });
      } else {
        console.error("Error creating case update:", error);
        res.status(500).json({ 
          error: "Erro interno do servidor" 
        });
      }
    }
  });

  app.get("/api/case-updates/:caseId", async (req, res) => {
    try {
      const caseId = parseInt(req.params.caseId);
      const updates = await storage.getCaseUpdatesByCaseId(caseId);
      res.json(updates);
    } catch (error) {
      console.error("Error fetching case updates:", error);
      res.status(500).json({ 
        error: "Erro ao buscar atualizações" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
