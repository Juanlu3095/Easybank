import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DcHome } from './dc-home';

describe('DcHome', () => {
  let component: DcHome;
  let fixture: ComponentFixture<DcHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DcHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DcHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
