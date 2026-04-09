import { TestBed } from '@angular/core/testing';

import { Servicedemo } from './servicedemo';

describe('Servicedemo', () => {
  let service: Servicedemo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servicedemo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
