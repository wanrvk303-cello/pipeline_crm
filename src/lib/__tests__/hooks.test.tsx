import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import {
  useToggle,
  useCounter,
  useMap,
  useSet,
  useLocalStorage,
} from "@/lib/hooks";

describe("useToggle", () => {
  it("initializes with default value", () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current[0]).toBe(false);
  });

  it("initializes with custom value", () => {
    const { result } = renderHook(() => useToggle(true));
    expect(result.current[0]).toBe(true);
  });

  it("toggles value", () => {
    const { result } = renderHook(() => useToggle());
    act(() => result.current[1]());
    expect(result.current[0]).toBe(true);
    act(() => result.current[1]());
    expect(result.current[0]).toBe(false);
  });

  it("sets value directly", () => {
    const { result } = renderHook(() => useToggle());
    act(() => result.current[2](true));
    expect(result.current[0]).toBe(true);
  });
});

describe("useCounter", () => {
  it("initializes with default value", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it("initializes with custom value", () => {
    const { result } = renderHook(() => useCounter({ initialValue: 10 }));
    expect(result.current.count).toBe(10);
  });

  it("increments by step", () => {
    const { result } = renderHook(() => useCounter({ step: 5 }));
    act(() => result.current.increment());
    expect(result.current.count).toBe(5);
    act(() => result.current.increment());
    expect(result.current.count).toBe(10);
  });

  it("decrements by step", () => {
    const { result } = renderHook(() =>
      useCounter({ initialValue: 10, step: 3 })
    );
    act(() => result.current.decrement());
    expect(result.current.count).toBe(7);
  });

  it("respects max bound", () => {
    const { result } = renderHook(() =>
      useCounter({ initialValue: 9, step: 5, max: 10 })
    );
    act(() => result.current.increment());
    expect(result.current.count).toBe(10);
    act(() => result.current.increment());
    expect(result.current.count).toBe(10);
  });

  it("respects min bound", () => {
    const { result } = renderHook(() =>
      useCounter({ initialValue: 1, step: 5, min: 0 })
    );
    act(() => result.current.decrement());
    expect(result.current.count).toBe(0);
    act(() => result.current.decrement());
    expect(result.current.count).toBe(0);
  });

  it("resets to initial value", () => {
    const { result } = renderHook(() => useCounter({ initialValue: 5 }));
    act(() => result.current.increment());
    act(() => result.current.increment());
    expect(result.current.count).toBe(7);
    act(() => result.current.reset());
    expect(result.current.count).toBe(5);
  });

  it("sets arbitrary value", () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.set(42));
    expect(result.current.count).toBe(42);
  });
});

describe("useMap", () => {
  it("initializes with empty map", () => {
    const { result } = renderHook(() => useMap<string, number>());
    expect(result.current.map.size).toBe(0);
  });

  it("sets and gets values", () => {
    const { result } = renderHook(() => useMap<string, number>());
    act(() => result.current.set("a", 1));
    expect(result.current.get("a")).toBe(1);
    expect(result.current.map.size).toBe(1);
  });

  it("removes values", () => {
    const { result } = renderHook(() => useMap<string, number>());
    act(() => result.current.set("a", 1));
    act(() => result.current.remove("a"));
    expect(result.current.has("a")).toBe(false);
  });

  it("clears all values", () => {
    const { result } = renderHook(() => useMap<string, number>());
    act(() => result.current.set("a", 1));
    act(() => result.current.set("b", 2));
    act(() => result.current.clear());
    expect(result.current.map.size).toBe(0);
  });

  it("checks has", () => {
    const { result } = renderHook(() => useMap<string, number>());
    act(() => result.current.set("x", 10));
    expect(result.current.has("x")).toBe(true);
    expect(result.current.has("y")).toBe(false);
  });

  it("returns entries, keys, values", () => {
    const { result } = renderHook(() => useMap<string, number>());
    act(() => result.current.set("a", 1));
    act(() => result.current.set("b", 2));
    expect(result.current.keys()).toEqual(["a", "b"]);
    expect(result.current.values()).toEqual([1, 2]);
    expect(result.current.entries()).toEqual([["a", 1], ["b", 2]]);
  });
});

describe("useSet", () => {
  it("initializes with empty set", () => {
    const { result } = renderHook(() => useSet<string>());
    expect(result.current.set.size).toBe(0);
  });

  it("adds values", () => {
    const { result } = renderHook(() => useSet<string>());
    act(() => result.current.add("hello"));
    expect(result.current.has("hello")).toBe(true);
    expect(result.current.set.size).toBe(1);
  });

  it("does not duplicate values", () => {
    const { result } = renderHook(() => useSet<string>());
    act(() => result.current.add("hello"));
    act(() => result.current.add("hello"));
    expect(result.current.set.size).toBe(1);
  });

  it("removes values", () => {
    const { result } = renderHook(() => useSet<string>());
    act(() => result.current.add("hello"));
    act(() => result.current.remove("hello"));
    expect(result.current.has("hello")).toBe(false);
  });

  it("clears all values", () => {
    const { result } = renderHook(() => useSet<string>());
    act(() => result.current.add("a"));
    act(() => result.current.add("b"));
    act(() => result.current.clear());
    expect(result.current.set.size).toBe(0);
  });

  it("returns values and size", () => {
    const { result } = renderHook(() => useSet<string>());
    act(() => result.current.add("x"));
    act(() => result.current.add("y"));
    expect(result.current.values()).toEqual(["x", "y"]);
    expect(result.current.size()).toBe(2);
  });
});

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns initial value when localStorage is empty", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default")
    );
    expect(result.current[0]).toBe("default");
  });

  it("reads existing value from localStorage", () => {
    localStorage.setItem("test-key", JSON.stringify("stored"));
    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default")
    );
    expect(result.current[0]).toBe("stored");
  });

  it("writes value to localStorage", () => {
    const { result } = renderHook(() =>
      useLocalStorage("test-key", "default")
    );
    act(() => result.current[1]("new value"));
    expect(result.current[0]).toBe("new value");
    expect(JSON.parse(localStorage.getItem("test-key")!)).toBe("new value");
  });

  it("supports functional updates", () => {
    const { result } = renderHook(() => useLocalStorage("num", 0));
    act(() => result.current[1]((prev) => prev + 1));
    expect(result.current[0]).toBe(1);
  });
});
