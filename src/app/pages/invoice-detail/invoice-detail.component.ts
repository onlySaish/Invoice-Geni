import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { INVOICES } from '../../data/invoices';
import { Invoice } from '../../models/invoice.model';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-invoice-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './invoice-detail.component.html',
  styleUrl: './invoice-detail.component.scss'
})
export class InvoiceDetailComponent implements OnInit {
  invoice: Invoice | undefined;
  invoiceId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.invoiceId = parseInt(id, 10);
        this.invoice = INVOICES.find(inv => inv.id === this.invoiceId);
        
        if (!this.invoice) {
          this.router.navigate(['/']);
        }
      }
    });
  }

  downloadPDF(): void {
    if (!this.invoice) return;

    const element = document.getElementById('invoice-content');
    if (!element) return;

    // Add PDF export mode class
    element.classList.add('pdf-export-mode');

    // Wait for layout to stabilize
    setTimeout(() => {
      html2canvas(element, {
        scale: 3, // Higher DPI for sharper text
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: element.offsetWidth,
        height: element.offsetHeight
      }).then(canvas => {
        const imgData = canvas.toDataURL('image/png', 1.0);
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        // Add first page
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        // Add additional pages if needed
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }

        pdf.save(`Invoice-${this.invoice?.invoiceNumber}.pdf`);

        // Remove PDF export mode class after PDF generation
        element.classList.remove('pdf-export-mode');
      }).catch(error => {
        console.error('Error generating PDF:', error);
        // Ensure class is removed even on error
        element.classList.remove('pdf-export-mode');
      });
    }, 200);
  }

  getTotalAmount(): number {
    if (!this.invoice) return 0;
    return this.invoice.amount;
  }
}

