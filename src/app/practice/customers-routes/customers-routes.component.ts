import { Component, Inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../shared/services/customer.service';
import { Customers } from '../../shared/models/customer.model';
import { NgFor, NgIf } from '@angular/common';
import { ClientAgGridComponent } from '../../shared/components/client-ag-grid/client-ag-grid.component';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { filter, Observable } from 'rxjs';
import { DeleteCellrendererComponent } from './delete-cellrenderer/delete-cellrenderer.component';
import { EditCellrendererComponent } from './edit-cellrenderer/edit-cellrenderer.component';
import { AnyGridOptions } from 'ag-grid-community/dist/types/src/propertyKeys';

@Component({
  selector: 'app-customers-routes',
  standalone: true,
  imports: [NgFor, ClientAgGridComponent, ReactiveFormsModule,
    NgIf],
  templateUrl: './customers-routes.component.html',
  styleUrl: './customers-routes.component.scss'
})

export class CustomersRoutesComponent {

  constructor(private routes: ActivatedRoute, private customerService: CustomerService,
    private fb: FormBuilder, private router: Router
  ) { }
  id: string | null = ''
  customersData!: Customers[];
  custerData!: Customers;
  editMode: boolean = false;
  ngOnInit() {
    //   this.getGiltersButtons()
    this.routes.queryParamMap.subscribe(res => {
      const params: Record<string, string> = {}
      const status = res.get('status')
      const accountType = res.get('accountType')
      // if(status){
      //   this.getCustomers({status})
      // }
      // this.getCustomers()
      console.log(filter);
      if (status) {
        params['status'] = status
      }
      if (accountType) {
        params['accountType'] = accountType
      }

      this.getCustomers(
        Object.keys(params).length ? params : undefined)
    })
  }

  coldefs = [
    {
      field: 'edit', headerName: 'Edit', cellRenderer: EditCellrendererComponent,
      cellRendererParams: {
        onEdit: (row: any) => this.onEdit(row)
      }
    },
    {
      field: 'delete', headerName: 'Delete',
      cellRenderer: DeleteCellrendererComponent,
      cellRendererParams: {
        ondelete: (res: any) => {
          this.onDelete(res)
        }
      }
    },
    { field: 'id', headerName: 'CustomerId', sortable: false },
    { field: 'name', headerName: 'Name' },
    { field: 'email', headerName: 'Email' },
    { field: 'accountType', headerName: 'AccountType' },
    { field: 'status', headerName: 'Status', filter: false }
  ]

  getCustomers(filter?: Record<string, string>) {
    this.customerService.getCustomers(filter).subscribe({
      next: (response) => {
        console.log(response);
        this.customersData = response
      }
    })
  }

  custForm = this.fb.group({
    custId: this.fb.control('', { nonNullable: true }),
    custName: this.fb.control('', { nonNullable: true }),
    custEmail: this.fb.control('', { nonNullable: true }),
    custaccountType: this.fb.control('', { nonNullable: true }),
    custStatus: this.fb.control('', { nonNullable: true })
  })



  submit() {
    console.log(this.custForm.value);
    console.log(this.custForm.getRawValue().custId);

    const updateForm = {
      id: this.custForm.getRawValue().custId,
      name: this.custForm.getRawValue().custName,
      email: this.custForm.getRawValue().custEmail,
      accountType: this.custForm.getRawValue().custaccountType,
      status: this.custForm.getRawValue().custStatus
    }
    if (!this.editMode) {
      this.customerService.createCustomers(updateForm).subscribe({
        next: (res) => {
          console.log(res);
          this.customersData = [...this.customersData, res],
            this.reSetForm()
        }
      })
    }
    else if (this.editMode) {

      this.customerService.updateCustomers(this.updatedID, updateForm).subscribe({
        next: (response) => {
          console.log(response);
          console.log(this.updatedID, updateForm);
          this.customersData = this.customersData.map((res) => {
            return res.id === this.updatedID ? updateForm : res
          })
          this.reSetForm()
        }

      })
    }
  }

  reSetForm() {
    // this.custForm.controls.custId.setValue(''),
    // this.custForm.controls.custName.setValue(''),
    // this.custForm.controls.custEmail.setValue(''),
    // this.custForm.controls.custaccountType.setValue(''),
    // this.custForm.controls.custStatus.setValue('')
    this.custForm.controls.custId.enable()
    this.editMode = false
    this.custForm.reset();
  }

  onDelete(row: any) {
    console.log(row.id);
    this.customerService.removeCustomers(row.id).subscribe({
      next: (res) => {
        console.log(res);
        this.customersData = this.customersData.filter(resp => {
          return resp.id !== row.id
        })
        console.log(this.customersData);
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
  updatedID!: string
  updatedRow!: Customers
  onEdit(row: any) {
    this.editMode = true
    this.custForm.controls.custId.disable()
    console.log(row);
    const updateForm = {

      custId: row.id,
      custName: row.name,
      custEmail: row.email,
      custaccountType: row.accountType,
      custStatus: row.status

    }

    console.log(updateForm);
    this.custForm.patchValue(updateForm);
    // const values = {
    //   id: this.custForm.controls.custId.disabled,
    //   name: this.custForm.getRawValue().custName,
    //   email: this.custForm.getRawValue().custEmail,
    //   accountType: this.custForm.getRawValue().custaccountType,
    //   status: this.custForm.getRawValue().custStatus
    // }

    this.updatedID = this.custForm.getRawValue().custId
  }

  //#region query Parameters

  get getGiltersButtons(): boolean {
    return this.router.url.startsWith('/customers/102')
  }

  filterActive() {
    console.log('Active button clicked');

    this.router.navigate(['/customers/102'], {
      queryParams: { status: 'Active', accountType: 'Savings' }
    })
  }

  filterInactive() {
    this.router.navigate(['/customers/102'], {
      queryParams: { status: 'Inactive'},
    })
  }

  allrecords() {
    this.router.navigate(['/customers/102'])
  }
}