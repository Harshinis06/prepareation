import { Component, Input } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule, ColDef, ModuleRegistry } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule])

@Component({
  selector: 'app-client-ag-grid',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './client-ag-grid.component.html',
  styleUrl: './client-ag-grid.component.scss'
})
export class ClientAgGridComponent {

  @Input() coldef!: ColDef[];

  @Input() rowData!: any[];

  defaultColDef = {
    sortable: true,
    filter: true, closed: true,
    apply: true,
    filterParams: {
      buttons: ["clear", "apply"],
    }
  }
}
