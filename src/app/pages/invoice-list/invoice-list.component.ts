import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvoiceCardComponent } from '../../components/invoice-card/invoice-card.component';
import { INVOICES } from '../../data/invoices';
import { Invoice } from '../../models/invoice.model';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  imports: [CommonModule, InvoiceCardComponent],
  templateUrl: './invoice-list.component.html',
  styleUrl: './invoice-list.component.scss'
})
export class InvoiceListComponent {
  invoices: Invoice[] = INVOICES;
}

