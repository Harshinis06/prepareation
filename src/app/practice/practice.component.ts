import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BindingsComponent } from './bindings/bindings.component';
import { ValidatorsDirective } from '../shared/validators.directive';
import { DirectivesComponent } from './directives/directives.component';
import { TemplateRenderingComponent } from './template-rendering/template-rendering.component';
import { ConstrolflowCustomdirectiveComponent } from './constrolflow-customdirective/constrolflow-customdirective.component';
import { PipesComponent } from './pipes/pipes.component';
import { ComponentsModuleModule } from './components-module/components-module.module';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [ComponentsModuleModule,RouterOutlet],
  templateUrl: './practice.component.html',
  styleUrl: './practice.component.scss'
})
export class PracticeComponent {
  sendinguserName:string = "senderNAme";

  valueGet(event:string){
    console.log(event);
    this.sendinguserName =event;
  }

  
}

