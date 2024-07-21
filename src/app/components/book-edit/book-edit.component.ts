import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { Book } from '../../../types';
import { DropdownModule } from 'primeng/dropdown';
import fixedLists from '../../../principleList.json';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-book-edit',
  standalone: true,
  imports: [
    FormsModule,
    RatingModule,
    ButtonModule,
    DialogModule,
    DropdownModule,
    FloatLabelModule,
    InputTextModule,
  ],
  templateUrl: './book-edit.component.html',
  styleUrl: './book-edit.component.scss',
})
export class BookEditComponent {
  @Input() display: boolean = false;
  @Output() displayChange = new EventEmitter<boolean>();
  @Output() confirm = new EventEmitter<any>();
  @Input() book: Book = {
    bookID: 0,
    era: '',
    memory: '',
    notes: '',
    principle: '',
    requirement: '',
    title: '',
  };

  @Input() header: string = this.book.title;

  principles: string[] = fixedLists.principleList;
  eras: string[] = fixedLists.eraList;

  onConfirm() {
    this.confirm.emit(this.book);
    this.display = false;
    this.displayChange.emit(this.display);
  }

  onCancel() {
    this.display = false;
    this.displayChange.emit(this.display);
  }
}
