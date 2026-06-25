import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreedExplorerComponent } from './breed-explorer.component';

describe('BreedExplorerComponent', () => {
  let component: BreedExplorerComponent;
  let fixture: ComponentFixture<BreedExplorerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreedExplorerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BreedExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
