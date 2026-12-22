import { Component } from '@angular/core';
import { ICellEditorAngularComp, ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellEditorParams } from 'ag-grid-community';

@Component({
  selector: 'app-edit-cellrenderer',
  standalone: true,
  imports: [],
  templateUrl: './edit-cellrenderer.component.html',
  styleUrl: './edit-cellrenderer.component.scss'
})
export class EditCellrendererComponent implements ICellRendererAngularComp {

  params!: any
  agInit(params: any) {
    this.params = params
  }
  refresh(): boolean {
    return false;
  }
  onEdit() {
    this.params.onEdit(this.params.data)
  }

}
