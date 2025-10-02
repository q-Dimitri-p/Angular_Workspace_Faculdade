import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VortexTest } from './vortex-test';

describe('VortexTest', () => {
  let component: VortexTest;
  let fixture: ComponentFixture<VortexTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VortexTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VortexTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
