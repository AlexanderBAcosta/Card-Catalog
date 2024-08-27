import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';
import { Book, Books, PaginationParams } from '../../types';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private booksPath =
    'https://bz5t2ql5ik.execute-api.us-east-1.amazonaws.com/prod/books';
  constructor(private apiService: ApiService) {}

  getBooks = (): Observable<Book[]> => {
    return this.apiService.get(this.booksPath, {});
  };

  addBook = (newBook: Book): Observable<Book[]> => {
    return this.apiService.post(this.booksPath, newBook, {});
  };

  editBook = (editedBook: Book): Observable<Book[]> => {
    return this.apiService.put(
      this.booksPath + `/${editedBook._id}`,
      editedBook,
      {}
    );
  };

  deleteBook = (deleteTargetID: string): Observable<Book[]> => {
    console.log(deleteTargetID);
    return this.apiService.delete(this.booksPath + `/${deleteTargetID}`, {});
  };
}
