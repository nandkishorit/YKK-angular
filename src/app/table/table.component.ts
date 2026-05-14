import { Component } from '@angular/core';
import { ApiService } from '../api.services';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { FormGroup,FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  TablesData: any[] = [];
  originalTablesData: any[] = [];
  financialYears: string[] = [];
  filterForm!: FormGroup;
  currentPage: number = 1;
  itemsPerPage: number = 10;
  order: any;
  searchText: string = '';
  totalRecords = 0;
  constructor(private apiService: ApiService,private fb: FormBuilder,
              private router:Router,private route: ActivatedRoute){}
    
    ngOnInit(): void{
    
      this.filterForm = this.fb.group({
          groupCode: [''],
      });
      this.filterForm.valueChanges
      .subscribe(val => {
        const now = new Date().toISOString();
        console.log('Triggered at:', now, 'Value:', val);
        this.applyFilters(val);
      });
      this.getTableList();
    }

    
    // applyFilters(filters: any) {
    //   const search = (filters.groupCode || '').toLowerCase().trim();
    //   console.log('search value----', search);
    //   if (!search) {
    //     this.TablesData = [...this.originalTablesData];
    //     return;
    //   }

    //   this.TablesData = this.originalTablesData.filter((order: any) => {
      
    //   return (
    //     order.DGRC09?.toLowerCase().includes(search) ||
    //     order.DDTC09?.toLowerCase().includes(search) ||
    //     order.CN1I09?.toLowerCase().includes(search) 
    //   );
    // });
    // }

    applyFilters(filters: any) {
      this.searchText = filters.groupCode || '';
      this.currentPage = 1;
      this.getTableList();
    }
  
    getTableList(){
       const params = {
        page: this.currentPage,
        count: this.itemsPerPage,
        search: this.searchText
      };
      this.apiService.getTableData(this.currentPage,this.itemsPerPage,this.searchText).subscribe((data) =>{
        console.log('data+++++12',data);
        this.TablesData = data.TableDetails;
        console.log('tableData+++++++', this.TablesData);
        this.totalRecords = data.TableDetails.length;
        this.totalRecords = data.total;
        console.log('totalrecrd+++++++', data.TableDetails.length);
        //this.originalTablesData = [...data.TableDetails];
      })
    }

    get paginatedData() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      console.log('st+++', start);
      const end = start + this.itemsPerPage;
      console.log('end+++', end);
      return this.TablesData.slice(start, end);
    }

    totalPages(): number {
      return Math.ceil(this.totalRecords / this.itemsPerPage);
    }

    changePage(page: number) {
      console.log('page++++',page);
      this.currentPage = page;
      this.getTableList(); 
    }

    pagesArray(): number[] {
      return Array(this.totalPages()).fill(0);
    }

    nextPage() {
      this.changePage(this.currentPage + 1);
    }

    prevPage() {
      this.changePage(this.currentPage - 1);
    }

    createTables(){
      this.router.navigate(['/tables/create']);
    }

}
