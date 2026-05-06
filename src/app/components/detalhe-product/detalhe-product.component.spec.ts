import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalheProductComponent } from './detalhe-product.component';

describe('DetalheProductComponent', () => {
  let component: DetalheProductComponent;
  let fixture: ComponentFixture<DetalheProductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalheProductComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalheProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
