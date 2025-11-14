import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Invoice } from '../../models/invoice.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoice-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './invoice-card.component.html',
  styleUrl: './invoice-card.component.scss'
})
export class InvoiceCardComponent {
  @Input() invoice!: Invoice;
}

