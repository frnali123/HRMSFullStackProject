import { TestBed } from '@angular/core/testing';

import { EmployeeInboxes } from './employee-inboxes';

describe('EmployeeInboxes', () => {
  let service: EmployeeInboxes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeInboxes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
