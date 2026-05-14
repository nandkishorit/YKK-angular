import { Component } from '@angular/core';
import { ApiService } from '../../api.services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-history.component.html',
  styleUrl: './stock-history.component.scss'
})
export class StockHistoryComponent {
  stockHistory: any;
  constructor(private apiService: ApiService){
  
  }
  ngOnInit(): void{
    this.getStockHistory();
  }
  
  getStockHistory(){
    this.apiService.getStockHistory().subscribe((data) =>{
      this.stockHistory = data.stockDetails;
    })
  }

}
