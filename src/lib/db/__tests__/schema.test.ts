import { describe, it, expect } from "vitest";
import {
  users,
  companies,
  contacts,
  deals,
  roleEnum,
  stageEnum,
} from "@/lib/db/schema";

describe("Database Schema", () => {
  describe("roleEnum", () => {
    it("has correct enum values", () => {
      expect(roleEnum.enumValues).toEqual(["manager", "rep"]);
    });
  });

  describe("stageEnum", () => {
    it("has correct enum values", () => {
      expect(stageEnum.enumValues).toEqual([
        "lead",
        "contacted",
        "proposal",
        "won",
        "lost",
      ]);
    });
  });

  describe("users table", () => {
    it("is defined", () => {
      expect(users).toBeDefined();
      expect(users[Symbol.for("drizzle:Name")]).toBe("users");
    });
  });

  describe("companies table", () => {
    it("is defined", () => {
      expect(companies).toBeDefined();
      expect(companies[Symbol.for("drizzle:Name")]).toBe("companies");
    });
  });

  describe("contacts table", () => {
    it("is defined", () => {
      expect(contacts).toBeDefined();
      expect(contacts[Symbol.for("drizzle:Name")]).toBe("contacts");
    });
  });

  describe("deals table", () => {
    it("is defined", () => {
      expect(deals).toBeDefined();
      expect(deals[Symbol.for("drizzle:Name")]).toBe("deals");
    });

    it("has correct config", () => {
      const config = deals[Symbol.for("drizzle:Columns")];
      expect(config).toBeDefined();
    });
  });
});
