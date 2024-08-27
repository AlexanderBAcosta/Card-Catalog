import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { Book, Books } from '../../types';
import { CommonModule } from '@angular/common';
import { Paginator, PaginatorModule } from 'primeng/paginator';

import { Button, ButtonModule } from 'primeng/button';
import { Table, TableModule } from 'primeng/table';
import { BooksService } from '../services/books.service';
import { TooltipModule } from 'primeng/tooltip';
import { FloatLabelModule } from 'primeng/floatlabel';
import { DropdownModule } from 'primeng/dropdown';
import fixedLists from '../../principleList.json';
import { v4 as uuidv4 } from 'uuid';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { BookEditComponent } from '../components/book-edit/book-edit.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    PaginatorModule,
    ButtonModule,
    TableModule,
    TooltipModule,
    FloatLabelModule,
    DropdownModule,
    InputTextModule,
    ToastModule,
    BookEditComponent,
  ],
  providers: [MessageService],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  constructor(
    private booksService: BooksService,
    private messageService: MessageService
  ) {}

  @ViewChild('paginator') paginator: Paginator | undefined;

  books: Book[] = [];

  totalRecords: number = 0;
  rows: number = 5;

  displayEditPopup: boolean = false;
  displayAddPopup: boolean = false;
  displayMemoryTip: boolean = false;

  showBookEditor: boolean = false;
  editThisBook: Book = {
    _id: '',
    title: '',
    memory: '',
    principle: '',
    requirement: '',
    era: '',
    notes: '',
    createdTime: new Date(),
  };

  hoverText: string = '';

  newBook: Book = {
    _id: null,
    title: '',
    memory: '',
    principle: '',
    requirement: '',
    era: '',
    notes: '',
    createdTime: new Date(),
  };

  memories: string[] = ['fear', 'impulse'];

  principles: string[] = fixedLists.principleList;

  eras: string[] = fixedLists.eraList;

  toggleAddPopup() {
    this.displayAddPopup = true;
  }

  onPageChange(event: any) {
    this.fetchBooks;
  }

  resetPaginator() {
    this.paginator?.changePage(0);
  }

  //////////////////////////////////////////////////////////////////////////////////////////

  fetchBooks() {
    this.booksService.getBooks().subscribe({
      next: (data) => {
        console.log(data);
        this.books = data;
        this.totalRecords = data.length;
      },
    });
  }

  memoryHover(book: Book) {
    this.hoverText = book.memory;
  }

  resetNewBook() {
    this.newBook = {
      _id: '',
      title: '',
      memory: '',
      principle: '',
      requirement: '',
      era: '',
      notes: '',
      createdTime: new Date(),
    };
  }

  addBook() {
    this.newBook.createdTime = new Date();
    this.booksService.addBook(this.newBook).subscribe({
      next: (data) => {
        console.log(data);
        this.fetchBooks;
        this.resetPaginator();
        this.messageService.add({
          severity: 'success',
          summary: 'Book Catalogued',
          detail: this.newBook.title + ' has been added to the record.',
        });
        this.resetNewBook();
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  editBook(book: Book) {
    console.log(book);
    let id: string = book._id!;
    this.booksService.editBook(book).subscribe({
      next: (data) => {
        console.log(data);
        this.fetchBooks;
        this.resetPaginator();
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  openBookEditor(selectedBook: Book) {
    let tempBook: Book = {
      _id: selectedBook._id,
      title: selectedBook.title,
      memory: selectedBook.memory,
      era: selectedBook.era,
      notes: selectedBook.notes,
      principle: selectedBook.principle,
      requirement: selectedBook.requirement,
      createdTime: selectedBook.createdTime,
    };
    this.editThisBook = tempBook;
    this.showBookEditor = true;
  }

  checkBookDelete(book: Book) {
    if (!book._id) {
      return;
    }
    this.deleteBook(book._id);
  }

  deleteBook(id: string) {
    this.booksService.deleteBook(id).subscribe({
      next: (data) => {
        console.log(data);
        this.fetchBooks;
        this.resetPaginator();
        this.messageService.add({
          severity: 'danger',
          summary: 'Book Deleted',
          detail: this.newBook.title + ' has been stricken from the archive.',
        });
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  ngOnInit() {
    this.fetchBooks();
  }
}
