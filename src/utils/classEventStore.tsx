import { ClassEventDetails } from "../types/class";

const classEvents = new Map<string, ClassEventDetails>();
let nextKey = 0;

export function storeClassEventDetails(details: ClassEventDetails): string {
  const key = `${Date.now()}-${nextKey++}`;
  classEvents.set(key, details);
  return key;
}

export function getClassEventDetails(key: string): ClassEventDetails | null {
  return classEvents.get(key) ?? null;
}

export function removeClassEventDetails(key: string): void {
  classEvents.delete(key);
}
