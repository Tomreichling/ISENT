export interface Class {
  id: string;
  subject: string;
  type: string;
  rooms: string[];
  teachers: string[];
  students: string[];
  groups: string[];
  courseName: string;
  module: string;
  start: string;
  end: string;
}

export type ClassEventDetails = Omit<Class, "id"> & { title: string };

export const DEFAULT_CLASS: (id: string) => Class = (id) => ({
  id: id,
  subject: "Something went wrong",
  type: "ERROR",
  rooms: [],
  teachers: [],
  students: [],
  groups: [],
  courseName: "",
  module: "",
  start: "",
  end: "",
});
