import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  constructor() { }
   private isDark = new BehaviorSubject<boolean>(false);
  
  isDark$ = this.isDark.asObservable();

  toggleTheme() {
    const newValue = !this.isDark.getValue();
    this.isDark.next(newValue);
    document.body.className = newValue ? 'bg-dark text-white' : '';
  }

}
