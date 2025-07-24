import { users, contacts, cases, caseUpdates, type User, type InsertUser, type Contact, type InsertContact, type Case, type InsertCase, type CaseUpdate, type InsertCaseUpdate } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
  
  // Cases
  createCase(caseData: InsertCase): Promise<Case>;
  getCasesByClientEmail(email: string): Promise<Case[]>;
  getCaseById(id: number): Promise<Case | undefined>;
  updateCase(id: number, data: Partial<InsertCase>): Promise<Case>;
  
  // Case Updates
  createCaseUpdate(update: InsertCaseUpdate): Promise<CaseUpdate>;
  getCaseUpdatesByCaseId(caseId: number): Promise<CaseUpdate[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return await db.select().from(contacts);
  }

  async createCase(caseData: InsertCase): Promise<Case> {
    const [newCase] = await db
      .insert(cases)
      .values(caseData)
      .returning();
    return newCase;
  }

  async getCasesByClientEmail(email: string): Promise<Case[]> {
    return await db
      .select()
      .from(cases)
      .where(eq(cases.clientEmail, email))
      .orderBy(desc(cases.createdAt));
  }

  async getCaseById(id: number): Promise<Case | undefined> {
    const [caseData] = await db.select().from(cases).where(eq(cases.id, id));
    return caseData || undefined;
  }

  async updateCase(id: number, data: Partial<InsertCase>): Promise<Case> {
    const [updatedCase] = await db
      .update(cases)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(cases.id, id))
      .returning();
    return updatedCase;
  }

  async createCaseUpdate(update: InsertCaseUpdate): Promise<CaseUpdate> {
    const [newUpdate] = await db
      .insert(caseUpdates)
      .values(update)
      .returning();
    return newUpdate;
  }

  async getCaseUpdatesByCaseId(caseId: number): Promise<CaseUpdate[]> {
    return await db
      .select()
      .from(caseUpdates)
      .where(eq(caseUpdates.caseId, caseId))
      .orderBy(desc(caseUpdates.createdAt));
  }
}

export const storage = new DatabaseStorage();
