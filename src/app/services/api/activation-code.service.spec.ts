import { TestBed } from '@angular/core/testing';

import { ActivationCodeService } from './activation-code.service';

describe('ActivationCode', () => {
  let service: ActivationCodeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActivationCodeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
