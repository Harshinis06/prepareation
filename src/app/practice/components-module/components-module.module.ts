import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BindingsComponent } from '../bindings/bindings.component';
import { ValidatorsDirective } from '../../shared/validators.directive';
import { DirectivesComponent } from '../directives/directives.component';
import { TemplateRenderingComponent } from '../template-rendering/template-rendering.component';
import { ConstrolflowCustomdirectiveComponent } from '../constrolflow-customdirective/constrolflow-customdirective.component';
import { PipesComponent } from '../pipes/pipes.component';
import { FormsComponent } from '../forms/forms.component';
import { ReactiveFormsComponent } from '../forms/reactive-forms/reactive-forms.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    BindingsComponent,
    PipesComponent,
    ValidatorsDirective,
    DirectivesComponent,
    TemplateRenderingComponent,
    ConstrolflowCustomdirectiveComponent,
    FormsComponent,
    ReactiveFormsComponent
  ],
  exports: [
    BindingsComponent,
    ValidatorsDirective,
    DirectivesComponent,
    TemplateRenderingComponent,
    ConstrolflowCustomdirectiveComponent,
    PipesComponent,
    FormsComponent,
    ReactiveFormsComponent
  ]
})
export class ComponentsModuleModule { }
