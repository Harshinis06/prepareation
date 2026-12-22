import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomersRoutesComponent } from './customers-routes.component';

describe('CustomersRoutesComponent', () => {
  let component: CustomersRoutesComponent;
  let fixture: ComponentFixture<CustomersRoutesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomersRoutesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CustomersRoutesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
