import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { ThemeService } from '../../service/theme.service';
import { Subscription } from 'rxjs';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent implements OnInit, OnDestroy {
  constructor(
    private router: Router,
    private themeService: ThemeService,
  ) {}

  private themeSub!: Subscription;

  isDark: boolean = false;

  logoff() {
    localStorage.removeItem('angular17token');
    this.router.navigateByUrl('/login');
  }

  ngOnInit(): void {
    this.themeSub = this.themeService.isDark$.subscribe((val) => {
      this.isDark = val;
    });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  ngOnDestroy(): void {
    this.themeSub.unsubscribe();
  }
}
