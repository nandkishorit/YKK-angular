import { Component } from '@angular/core';
import { ApiService } from '../api.services';
import { CommonModule } from '@angular/common';
import { Router,ActivatedRoute,RouterModule} from '@angular/router';
import { FormGroup,FormBuilder,ReactiveFormsModule } from '@angular/forms';
import { debounce, debounceTime } from 'rxjs';

@Component({
  selector: 'app-vendor',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './vendor.component.html',
  styleUrl: './vendor.component.scss'
})
export class VendorComponent {
  filterForm!: FormGroup;
  vendorData: any[] = [];
  originalVendorData: any[] = [];
  financialYears: string[] = [];
  
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalRecords = 0;
  order: any;
  filteredData: any;
  searchText: string = '';
  constructor(private apiService: ApiService,private router:Router,
              private route: ActivatedRoute, private fb:FormBuilder){}

  ngOnInit(): void{
    this.filterForm = this.fb.group({
      vendor: [''],
    });
    
    this.filterForm.valueChanges
      .pipe(debounceTime(300))
      .subscribe(val => {
        const now = new Date().toISOString();
        console.log('Triggered at:', now, 'Value:', val);
        this.applyFilters(val);
    });
   this.getVendorList();
  }

  // getVendorList(){
  //   this.apiService.getVendor().subscribe((data) =>{
  //     console.log('data+++++12',data);
  //     this.vendorData = data.vendorDetails;
  //     this.originalVendorData = [...data.vendorDetails];
  //   })
  // }
  
  getVendorList() {
    const params = {
      page: this.currentPage,
      count: this.itemsPerPage,
      search: this.searchText
    };
    
    this.apiService.getVendor(this.currentPage,this.itemsPerPage,this.searchText).subscribe((res: any) => {
      console.log('API response:', res);
      this.vendorData = res.vendorDetails;  
      this.totalRecords = res.vendorDetails.length;
      this.totalRecords = res.total;
    });
  }

  get paginatedData() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.vendorData.slice(start, end);
  }

  totalPages(): number {
    return Math.ceil(this.totalRecords / this.itemsPerPage);
  }

  changePage(page: number) {
    console.log('page++++',page);
    this.currentPage = page;
    this.getVendorList(); 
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

  createVendors(){
   this.router.navigate(['/vendors/create']);
  }

  // applyFilters(filters: any) {
  //   const search = (filters.vendor || '').toLowerCase().trim();
  //   console.log('search value----', search);
  //   if (!search) {
  //     console.log('No search+++++');
  //     this.vendorData = [...this.originalVendorData];
  //     const totalRec=  this.totalRecords;
  //     this.totalRecords = totalRec;
  //     console.log('totalRec++++', this.totalRecords);
  //     console.log('vendorData++++', this.filteredData);
  //     //window.location.reload();
  //     return;
  //   }
  //   console.log('originalData++++++',this.vendorData);
  //   console.log('original++++++',this.originalVendorData.length);
  //   this.filteredData = this.originalVendorData.filter((order: any) => {
    
  //   return (
  //     order.VNDC39?.toLowerCase().includes(search) ||
  //     order.FL1I39?.toLowerCase().includes(search) ||
  //     order.CA1A39?.toLowerCase().includes(search) ||
  //     order.CCIT39?.toLowerCase().includes(search) ||
  //     order.CTLN39?.toLowerCase().includes(search)
  //   );
  //   });
  //   console.log('filteredData++++++', this.filteredData);
  //   this.vendorData = this.filteredData;
  //   this.totalRecords = this.filteredData.length;
  //   //this.totalRecords = 11;
  //   console.log('rcrd+++', this.totalRecords);

  //   // Step 2: Apply pagination AFTER filtering
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;

  //   this.vendorData = this.filteredData.slice(startIndex, endIndex);
  //   this.currentPage = 1;  
  // }
  applyFilters(filters: any) {
    this.searchText = filters.vendor || '';
    this.currentPage = 1;
    this.getVendorList();
  }

}
