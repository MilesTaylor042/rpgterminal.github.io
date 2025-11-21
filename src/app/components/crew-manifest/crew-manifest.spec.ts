import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrewManifest } from './crew-manifest';

describe('CrewManifest', () => {
  let component: CrewManifest;
  let fixture: ComponentFixture<CrewManifest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrewManifest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrewManifest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
