// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExecutorsComponent } from './executors/executors.component';
import { OrderbookComponent } from './orderbook/orderbook.component';

const routes: Routes = [
  { path: '', redirectTo: 'executors', pathMatch: 'full' },
  { path: 'executors', component: ExecutorsComponent },
  { path: 'executors/:id', component: OrderbookComponent },
  { path: '**', redirectTo: 'executors' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
