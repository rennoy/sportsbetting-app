import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExecutorService } from '../services/executor.service';
import { OrderBook } from '../models/order-book.model';

@Component({
  selector: 'app-orderbook',
  templateUrl: './orderbook.component.html',
  styleUrls: ['./orderbook.component.scss']
})
export class OrderbookComponent implements OnInit {
  id!: string;                    // trader id (route param)
  m?: string; o?: string; x?: string; // market, outcome, exchange (query params)
  book?: OrderBook;
  loading = false;
  error?: string;

  constructor(private route: ActivatedRoute, private svc: ExecutorService) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.m  = this.route.snapshot.queryParamMap.get('m') ?? undefined;
    this.o  = this.route.snapshot.queryParamMap.get('o') ?? undefined;
    this.x  = this.route.snapshot.queryParamMap.get('x') ?? undefined;

    this.loading = true;
    this.svc.getOrderBook(this.id).subscribe({
      next: (ob) => { this.book = ob; this.loading = false; },
      error: (err) => { this.error = 'Failed to load order book'; console.error(err); this.loading = false; }
    });
  }
}
