import { Invoice } from '../models/invoice.model';

export const INVOICES: Invoice[] = [
  {
    id: 1,
    invoiceNumber: "INV-00123",
    clientName: "Saish More",
    clientEmail: "saish@example.com",
    date: "2025-10-01",
    dueDate: "2025-10-10",
    amount: 4500,
    status: "Paid",
    items: [
      { item: "Website Design", qty: 1, price: 3000 },
      { item: "Hosting (3 months)", qty: 1, price: 1500 }
    ]
  },
  {
    id: 2,
    invoiceNumber: "INV-00124",
    clientName: "Rohit Gupta",
    clientEmail: "rohit@example.com",
    date: "2025-10-05",
    dueDate: "2025-10-15",
    amount: 6000,
    status: "Unpaid",
    items: [
      { item: "Mobile App UI/UX", qty: 1, price: 6000 }
    ]
  },
  {
    id: 3,
    invoiceNumber: "INV-00125",
    clientName: "Rudraksh Bhosle",
    clientEmail: "rudraksh@example.com",
    date: "2025-10-07",
    dueDate: "2025-10-20",
    amount: 2500,
    status: "Pending",
    items: [
      { item: "SEO Monthly Retainer", qty: 1, price: 2500 }
    ]
  }
];
