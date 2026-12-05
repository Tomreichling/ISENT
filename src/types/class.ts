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

export const DEFAULT_CLASS: Class = {
  id: "0",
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
};
