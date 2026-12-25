import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DaHome } from './da-home';

describe('DaHome', () => {
  let component: DaHome;
  let fixture: ComponentFixture<DaHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DaHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DaHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
