import { HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';

export interface Options {
  headers?:
    | HttpHeaders
    | {
        [header: string]: string | string[];
      };
  observe?: 'body';
  context?: HttpContext;
  params?:
    | HttpParams
    | {
        [param: string]:
          | string
          | number
          | boolean
          | ReadonlyArray<string | number | boolean>;
      };
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  transferCache?:
    | {
        includeHeaders?: string[];
      }
    | boolean;
}

export interface Products {
  items: Product[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface Product {
  id?: number;
  price: string;
  name: string;
  image: string;
  rating: number;
}

export interface PaginationParams {
  [param: string]:
    | string
    | number
    | boolean
    | ReadonlyArray<string | number | boolean>;
  page: number;
  perPage: number;
}

export interface Books {
  items: Book[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface Book {
  BookID: number;
  title: string;
  memory: string;
  principle: string;
  requirement: number;
  era: string;
  notes: string;
}

export interface Recipe {
  recipeID: string;
  lesson: string;
  principle: string;
  strength: number;
  material: string;
  result: string;
  workstation: string;
}

export interface Item {
  name: string;
  materials: string[];
  principles: Principle[];
}

export interface Principle {
  category: string;
  value: number;
}

export interface Memory {
  name: string;
  principles: Principle[];
  notes: string;
}
