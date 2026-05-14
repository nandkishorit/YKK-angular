import { Component } from '@angular/core';
import { ApiService } from '../api.services';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { FormGroup,FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-depot',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './depot.component.html',
  styleUrl: './depot.component.scss'
})
export class DepotComponent {
  depotData: any[] = [];
  originalDepotData: any[] = [];
  financialYears: string[] = [];
  filterForm!: FormGroup
  currentPage: number = 1;
  itemsPerPage: number = 10;
  order: any;
  constructor(public apiService:ApiService,private router:Router,
              private route: ActivatedRoute, private fb:FormBuilder){ }

  ngOnInit(): void{
    this.getDepotList();
    this.filterForm = this.fb.group({
      depot: [''],
    });
    this.filterForm.valueChanges
      .pipe(debounceTime(300))
      .subscribe(val => {
        const now = new Date().toISOString();
        console.log('Triggered at:', now, 'Value:', val);
        this.applyFilters(val);
    });
  }

  getDepotList(){
    console.log('test');
    this.apiService.getDepotList().subscribe((data) =>{
      console.log('data+++++12',data);
      this.depotData = data.depotDetails;
      this.originalDepotData = [...data.depotDetails];
    })
  }

  applyFilters(filters: any) {
    const search = (filters.depot || '').toLowerCase().trim();
    console.log('search value----', search);
    if (!search) {
      this.depotData = [...this.originalDepotData];
      return;
    }

    this.depotData = this.originalDepotData.filter((order: any) => {

    return (
      order.DPTC03?.toLowerCase().includes(search) ||
      order.DN1I03?.toLowerCase().includes(search) ||
      order.DA1A03?.toLowerCase().includes(search) ||
      order.DA3A03?.toLowerCase().includes(search) ||
      order.DA5A03?.toLowerCase().includes(search)
    );
  });
  }

  /**************Pagination****************/
  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    console.log('st+++', start);
    const end = start + this.itemsPerPage;
    console.log('end+++', end);
    return this.depotData.slice(start, end);
  }

  totalPages(): number {
    return Math.ceil(this.depotData.length / this.itemsPerPage);
  }

  changePage(page: number) {
    console.log('page++++',page);
    this.currentPage = page;
  }

  createDepots(){
   this.router.navigate(['/depots/create']);
  }
}
