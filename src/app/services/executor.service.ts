// src/app/executor.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { OrderBook } from '../models/order-book.model';
import { Executor } from '../models/executor.model';

@Injectable({ providedIn: 'root' })
export class ExecutorService {
  // if you set up the Angular proxy, these can be relative paths
  private base = ''; // '' when using proxy; otherwise 'http://localhost:3000'

  constructor(private http: HttpClient) {}

  getExecutors(): Observable<{ data: Executor[] }> {
    return this.http.get<{ data: Executor[] }>(`${this.base}/executors`);
  }

  getOrderBook(id: string): Observable<OrderBook> {
    return this.http.post<{ data: OrderBook }>(`${this.base}/executor-orderbook`, { id })
      .pipe(map(r => r.data));
  }
}
