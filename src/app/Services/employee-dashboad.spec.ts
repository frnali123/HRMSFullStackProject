import { TestBed } from '@angular/core/testing';

import { EmployeeDashboad } from './employee-dashboad';

describe('EmployeeDashboad', () => {
  let service: EmployeeDashboad;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeDashboad);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
