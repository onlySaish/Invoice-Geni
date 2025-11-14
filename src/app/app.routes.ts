import { Routes } from '@angular/router';
import { InvoiceListComponent } from './pages/invoice-list/invoice-list.component';
import { InvoiceDetailComponent } from './pages/invoice-detail/invoice-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: InvoiceListComponent
  },
  {
    path: 'invoice/:id',
    component: InvoiceDetailComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
