import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeEngineerForm } from './fe-engineer-form';

describe('FeEngineerForm', () => {
  let component: FeEngineerForm;
  let fixture: ComponentFixture<FeEngineerForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeEngineerForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeEngineerForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
