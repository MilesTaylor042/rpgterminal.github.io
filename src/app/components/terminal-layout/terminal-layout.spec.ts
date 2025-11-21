import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerminalLayoutComponent } from './terminal-layout';

describe('TerminalLayoutComponent', () => {
  let component: TerminalLayoutComponent;
  let fixture: ComponentFixture<TerminalLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerminalLayoutComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TerminalLayoutComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
