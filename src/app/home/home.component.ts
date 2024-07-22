import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { ProductsService } from '../services/products.service';
import { Product, Products, Book, Books } from '../../types';
import { ProductComponent } from '../components/product/product.component';
import { CommonModule } from '@angular/common';
import { Paginator, PaginatorModule } from 'primeng/paginator';
import { EditPopupComponent } from '../components/edit-popup/edit-popup.component';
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
    ProductComponent,
    CommonModule,
    PaginatorModule,
    EditPopupComponent,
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
    private productsService: ProductsService,
    private booksService: BooksService,
    private messageService: MessageService
  ) {}

  @ViewChild('paginator') paginator: Paginator | undefined;

  products: Product[] = [];
  books: Book[] = [];

  totalRecords: number = 0;
  rows: number = 5;

  displayEditPopup: boolean = false;
  displayAddPopup: boolean = false;
  displayMemoryTip: boolean = false;

  showBookEditor: boolean = false;
  editThisBook: Book = {
    bookID: 0,
    title: '',
    memory: '',
    principle: '',
    requirement: '',
    era: '',
    notes: '',
  };

  hoverText: string = '';

  newBook: Book = {
    bookID: 0,
    title: '',
    memory: '',
    principle: '',
    requirement: '',
    era: '',
    notes: '',
  };

  memories: string[] = ['fear', 'impulse'];

  principles: string[] = fixedLists.principleList;

  eras: string[] = fixedLists.eraList;

  toggleEditPopup(product: Product) {
    this.selectedProduct = product;
    this.displayEditPopup = true;
  }

  toggleDeletePopup(product: Product) {
    if (!product.id) {
      return;
    }
    this.deleteProduct(product.id);
  }

  toggleAddPopup() {
    this.displayAddPopup = true;
  }

  selectedProduct: Product = {
    id: 0,
    name: '',
    image: '',
    price: '',
    rating: 0,
  };

  onConfirmEdit(product: Product) {
    this.editProduct(product, this.selectedProduct.id ?? 0);
    this.displayEditPopup = false;
  }

  onConfirmAdd(product: Product) {
    this.addProduct(product);
    this.displayEditPopup = false;
  }

  onProductOutpout(product: Product) {
    console.log(product, 'Output');
  }

  onPageChange(event: any) {
    this.fetchBooks(event.page, event.rows);
  }

  resetPaginator() {
    this.paginator?.changePage(0);
  }

  fetchProducts(page: number, perPage: number) {
    this.productsService
      .getProducts('http://localhost:3000/clothes', { page, perPage })
      .subscribe({
        next: (data: Products) => {
          this.products = data.items;
          this.totalRecords = data.total;
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  editProduct(product: Product, id: number) {
    this.productsService
      .editProduct(`http://localhost:3000/clothes/${id}`, product)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchProducts(0, this.rows);
          this.resetPaginator();
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  deleteProduct(id: number) {
    this.productsService
      .deleteProduct(`http://localhost:3000/clothes/${id}`)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchProducts(0, this.rows);
          this.resetPaginator();
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  addProduct(product: Product) {
    this.productsService
      .addProduct(`http://localhost:3000/clothes`, product)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchProducts(0, this.rows);
          this.resetPaginator();
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  //////////////////////////////////////////////////////////////////////////////////////////

  fetchBooks(page: number, perPage: number) {
    this.booksService
      .getProducts('http://localhost:3000/books', { page, perPage })
      .subscribe({
        next: (data: Books) => {
          this.books = data.items;
          this.totalRecords = data.total;
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  memoryHover(book: Book) {
    this.hoverText = book.memory;
  }

  resetNewBook() {
    this.newBook = {
      bookID: 0,
      title: '',
      memory: '',
      principle: '',
      requirement: '',
      era: '',
      notes: '',
    };
  }

  addBook() {
    this.booksService
      .addProduct(`http://localhost:3000/books`, this.newBook)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchBooks(0, this.rows);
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
    let id: number = book.bookID;
    this.booksService
      .editProduct(`http://localhost:3000/Books/${id}`, book)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchProducts(0, this.rows);
          this.resetPaginator();
        },
        error: (error) => {
          console.log(error);
        },
      });
  }

  openBookEditor(selectedBook: Book) {
    let tempBook: Book = {
      bookID: selectedBook.bookID,
      title: selectedBook.title,
      memory: selectedBook.memory,
      era: selectedBook.era,
      notes: selectedBook.notes,
      principle: selectedBook.principle,
      requirement: selectedBook.requirement,
    };
    this.editThisBook = tempBook;
    this.showBookEditor = true;
  }

  checkBookDelete(book: Book) {
    if (!book.bookID) {
      return;
    }
    this.deleteBook(book.bookID);
  }

  deleteBook(id: number) {
    this.productsService
      .deleteProduct(`http://localhost:3000/books/${id}`)
      .subscribe({
        next: (data) => {
          console.log(data);
          this.fetchProducts(0, this.rows);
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
    //this.fetchProducts(0, this.rows);
    this.fetchBooks(0, this.rows);
  }
}
