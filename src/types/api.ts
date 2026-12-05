export const API_ENDPOINT = "https://isen.nash115.fr/v1";

export interface ProfileInformations {
  firstName: string;
  name: string;
  sex: string;
  birthDate: string;
  birthPlace: string;
}

export interface Agenda {
  id: string;
  title: string;
  start: string;
  end: string;
  className: string;
}

export interface Grade {
  date: string;
  name: string;
  note: string;
  code: string;
}
