import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  SocialLoginModule,
  GoogleSigninButtonModule,
} from '@abacritt/angularx-social-login';
import { GoogleLoginProvider } from '@abacritt/angularx-social-login';
import { FormsModule } from '@angular/forms';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    HttpClientModule,
    SocialLoginModule,
    GoogleSigninButtonModule,
    FormsModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [],
})
export class LoginComponent implements OnInit, AfterViewInit {
  loginObj: Login;

  @ViewChild('emailInput') emailInput!: ElementRef;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this.loginObj = new Login();
  }

  ngAfterViewInit() {
    this.emailInput.nativeElement.focus();
  }

  onLogin() {
    this.http
      .post<any>('https://dummyjson.com/auth/login', {
        username: this.loginObj.EmailId,
        password: this.loginObj.Password,
      })
      .subscribe({
        next: (res) => {
          localStorage.setItem('angular17token', res.accessToken);
          this.router.navigateByUrl('/dashboard');
        },
        error: (err) => {
          if (err.status === 400) {
            alert(
              'Invalid credentials. Try username: emilys / password: emilyspass',
            );
          } else {
            alert('Login error: ' + (err.error?.message || err.message));
          }
        },
      });
  }

  ngOnInit(): void {}
}

export class Login {
  EmailId: string;
  Password: string;
  constructor() {
    this.EmailId = '';
    this.Password = '';
  }
}
