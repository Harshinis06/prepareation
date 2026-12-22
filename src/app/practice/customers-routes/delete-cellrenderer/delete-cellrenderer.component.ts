import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { CellRendererDeferParams, ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-delete-cellrenderer',
  standalone: true,
  imports: [],
  templateUrl: './delete-cellrenderer.component.html',
  styleUrl: './delete-cellrenderer.component.scss'
})
export class DeleteCellrendererComponent implements ICellRendererAngularComp {

  params!: any
  agInit(params: any) {
    this.params = params
  }

  refresh(): boolean {
    return false
  }
  onDelete() {
    this.params.ondelete(this.params.data)
  }
}
