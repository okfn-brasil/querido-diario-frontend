import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { AdvancedSearchModalComponent } from './advanced-search-modal.component';

describe('AdvancedSearchModalComponent', () => {
  let component: AdvancedSearchModalComponent;
  let fixture: ComponentFixture<AdvancedSearchModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdvancedSearchModalComponent],
      imports: [RouterTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdvancedSearchModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the same advanced-search tips used by QD Edu', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Dicas de busca avançada');
    expect(compiled.textContent).toContain('| entre termos significa operação "OU"');
    expect(compiled.textContent).toContain('+ entre termos significa operação "E"');
    expect(compiled.textContent).toContain('despacho | dispensa');
  });

  it('should emit close when the overlay is clicked', () => {
    spyOn(component.closed, 'emit');
    const overlay = fixture.nativeElement.querySelector('.modal-area') as HTMLElement;
    overlay.click();
    expect(component.closed.emit).toHaveBeenCalledWith(true);
  });
});
