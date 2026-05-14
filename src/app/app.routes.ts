import { Routes } from '@angular/router';
import { WorkorderComponent } from './workorder/workorder.component';
import { WorkorderFormsComponent } from './workorder/workorder-forms/workorder-forms.component';
import { ProjectComponent } from './project/project.component';
import { ProjectFormsComponent } from './project/project-forms/project-forms.component';
import { BillingpersonComponent } from './billingperson/billingperson.component';
import { WorksheetComponent } from './worksheet/worksheet.component';
import { WorkorderuploadComponent } from './worksheet/workorderupload/workorderupload.component';
import { LoginComponent } from './login/login.component';
import { BillingpersonFormsComponent } from './billingperson/billingperson-forms/billingperson-forms.component';
import { UsermasterComponent } from './usermaster/usermaster.component';
import { EditProjectComponent } from './project/edit-project/edit-project.component';
import { AuthGuard } from '../auth.guard';
import { RoleGuard } from '../role.guard';
import { UnauthorizedComponent } from './unauthorized/unauthorized.component';
import { AssignedUsersComponent } from './worksheet/assigned-users/assigned-users.component';
import { TimesheetComponent } from './project/timesheet/timesheet.component';
import { PmsComponent } from './project/pms/pms.component';
import { MonthlyTimesheetComponent } from './project/monthly-timesheet/monthly-timesheet.component';
import { ProjectContractComponent } from './project/project-contract/project-contract.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DepotComponent } from './depot/depot.component';
import { VendorComponent } from './vendor/vendor.component';
import { TableComponent } from './table/table.component';
import { ItemComponent} from './item/item.component';
import { ItemFormsComponent } from './item/item-forms/item-forms.component';
import { StockComponent } from './stock/stock.component';
import { StockFormsComponent } from './stock/stock-forms/stock-forms.component';
import { StockHistoryComponent } from './stock/stock-history/stock-history.component';
import { VendorFormsComponent } from './vendor/vendor-forms/vendor-forms.component';
import { TableFormsComponent } from './table/table-forms/table-forms.component';
import { DepotFormsComponent } from './depot/depot-forms/depot-forms.component';

export const routes: Routes = [
    {path:'', component: LoginComponent},
    // {path:'worksheet', component: WorksheetComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['developer']}},
    // {path:'timesheet' , component: WorkorderComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'dashboard' , component: DashboardComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'reports' , component: WorkorderComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'users/create',component:BillingpersonFormsComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'timesheet/create',component:WorkorderFormsComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'project', component:ProjectComponent, canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'project/create', component:ProjectFormsComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'users',component:BillingpersonComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'users/create',component:BillingpersonFormsComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'assignedusers/worksheet/:userId', component: WorksheetComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
   
    // {path:'assignedusers', component: AssignedUsersComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['developer','manager']}},
    // {path:'worksheet/upload', component:WorkorderuploadComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['developer']}},
    // {path:'edit-project/:projectId', component:EditProjectComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager']}},
    // {path:'timesheet/:projectId/:month', component:TimesheetComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'timesheet/:projectId', component:TimesheetComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'monthlytimesheet/:projectId', component:MonthlyTimesheetComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'createPMS/:userId', component:PmsComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'project-contract/:projectId', component:ProjectContractComponent,canActivate:[AuthGuard,RoleGuard],data: { roles: ['manager','developer']}},
    // {path:'login',component:LoginComponent},
    // {path:'unauthorized', component:UnauthorizedComponent},
    // {path:'**', redirectTo: '/login'},

    /*********************27-02-2026*************************** */
    {path:'depots', component:DepotComponent,canActivate:[AuthGuard]},
    {path:'depots/create',component:DepotFormsComponent,canActivate:[AuthGuard]},
    {path:'vendors', component:VendorComponent,canActivate:[AuthGuard]},
    {path:'tables',component:TableComponent,canActivate:[AuthGuard]},
    {path:'tables/create',component:TableFormsComponent,canActivate:[AuthGuard]},
    {path:'items',component:ItemComponent,canActivate:[AuthGuard]},
    {path:'items/create',component:ItemFormsComponent},
    {path:'stocks',component:StockComponent,canActivate:[AuthGuard]},
    {path:'stocks/create',component:StockFormsComponent},
    {path:'stocks/logs',component:StockHistoryComponent},
    {path:'vendors/create',component:VendorFormsComponent}
];
