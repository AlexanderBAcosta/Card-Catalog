import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { Book } from '../../../types';
import { DropdownModule } from 'primeng/dropdown';
import fixedLists from '../../../principleList.json';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmationService } from 'primeng/api';
import { ConfirmPopupModule } from 'primeng/confirmpopup';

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
    ConfirmPopupModule,
  ],
  providers: [ConfirmationService],
  templateUrl: './book-edit.component.html',
  styleUrl: './book-edit.component.scss',
})
export class BookEditComponent {
  constructor(private confirmationService: ConfirmationService) {}
  @Input() display: boolean = false;
  @Output() displayChange = new EventEmitter<boolean>();
  @Output() confirm = new EventEmitter<any>();
  @Output() delete = new EventEmitter<Book>();
  @Input() book: Book = {
    _id: '',
    era: '',
    memory: '',
    notes: '',
    principle: '',
    requirement: '',
    title: '',
    createdTime: new Date(),
  };

  @Input() header: string = this.book.title;

  @ViewChild('deleteButton') deleteButton: any;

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

  confirmDelete() {
    this.confirmationService.confirm({
      target: this.deleteButton.nativeElement,
      message: 'Are you sure that you want to delete this book?',
      accept: () => {
        this.delete.emit(this.book);
        this.display = false;
        this.displayChange.emit(this.display);
      },
    });
  }
}
