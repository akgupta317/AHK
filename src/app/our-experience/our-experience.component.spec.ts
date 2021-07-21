import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurExperienceComponent } from './our-experience.component';

describe('OurExperienceComponent', () => {
  let component: OurExperienceComponent;
  let fixture: ComponentFixture<OurExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurExperienceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OurExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
