import { TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('fullName', "Test Person");
    fixture.componentRef.setInput('location', "Pampanga");
    fixture.componentRef.setInput('email', "test@example.com");
    fixture.componentRef.setInput('phone', "000");
    fixture.componentRef.setInput('profile', "Test profile");
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
