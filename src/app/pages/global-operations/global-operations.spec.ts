import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalOperations } from './global-operations';

describe('GlobalOperations', () => {
  let component: GlobalOperations;
  let fixture: ComponentFixture<GlobalOperations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalOperations],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobalOperations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
