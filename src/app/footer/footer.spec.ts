import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(Footer);
    fixture.componentRef.setInput('fullName', "Test Person");
    fixture.componentRef.setInput('proficiencies', []);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
