// src/app/executors/executors.component.ts
import { Component, OnInit } from '@angular/core';
import { ExecutorService } from '../services/executor.service';
import { OrderBook } from '../models/order-book.model';
import { Executor } from '../models/executor.model';

@Component({
  selector: 'app-executors',
  templateUrl: './executors.component.html',
  styleUrls: ['./executors.component.scss']
})
export class ExecutorsComponent implements OnInit {
  executors: Executor[] = [];
  orderBooks: { [id: string]: OrderBook } = {};
  expandedRowId: string | null = null;
  loadingOrderBook: string | null = null;

  constructor(private executorService: ExecutorService) {}

  ngOnInit(): void {
    this.executorService.getExecutors().subscribe({
      next: response => {
        this.executors = response.data;
      },
      error: err => {
        console.error('Failed to fetch executors:', err);
      }
    });
  }

  toggleOrderBook(executor: Executor): void {
    const id = executor.id;

    // Collapse if already open
    if (this.expandedRowId === id) {
      this.expandedRowId = null;
      return;
    }

    this.expandedRowId = id;

    // Only fetch once per session
    if (!this.orderBooks[id]) {
      this.loadingOrderBook = id;
      this.executorService.getOrderBook(id).subscribe({
        next: (orderbook) => {
          this.orderBooks[id] = orderbook;
          this.loadingOrderBook = null;
        },
        error: (err) => {
          console.error('Failed to fetch order book:', err);
          this.loadingOrderBook = null;
          alert('Could not load order book.');
        }
      });
    }
  }
}
