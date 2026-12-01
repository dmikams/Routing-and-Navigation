import { TestBed } from '@angular/core/testing';
import { Skills } from './skills';

describe('Skills', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(Skills);
    fixture.componentRef.setInput('skills', ["HTML"]);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
