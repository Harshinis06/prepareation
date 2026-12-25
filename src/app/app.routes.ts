import { Routes } from '@angular/router';
import { ConstrolflowCustomdirectiveComponent } from "./practice/constrolflow-customdirective/constrolflow-customdirective.component";
import { DirectivesComponent } from "./practice/directives/directives.component";
import { TemplateRenderingComponent } from "./practice/template-rendering/template-rendering.component";
import { PipesComponent } from "./practice/pipes/pipes.component";
import { PracticeComponent } from "./practice/practice.component";
import { FormsComponent } from './practice/forms/forms.component';
import { Component } from '@angular/core';
import { ReactiveFormsComponent } from './practice/forms/reactive-forms/reactive-forms.component';
import { CustomersRoutesComponent } from './practice/customers-routes/customers-routes.component';

export const routes: Routes = [
    // { path: 'Home', component: PracticeComponent },
    { path: 'controlFlow', component: ConstrolflowCustomdirectiveComponent },
    { path: 'directives', component: DirectivesComponent },
    { path: 'templateRendering', component: TemplateRenderingComponent },
    { path: 'pipes', component: PipesComponent },
    {
        path: 'forms', component: FormsComponent, children: [
            { path: 'reactiveForm', component: ReactiveFormsComponent }
        ]
    },
    { path: 'customers', component: CustomersRoutesComponent },
    { path: 'customers/:id', component: CustomersRoutesComponent }
]
