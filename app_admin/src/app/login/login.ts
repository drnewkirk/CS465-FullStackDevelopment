import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  public formError: string = '';
  submitted = false;

  credentials = {
    name: '',
    email: '',
    password: ''
  }

  constructor(private router: Router,
              private authenticationService: Authentication
  ) {}

  ngOnInit(): void {
  }

  public onLoginSubmit(): void {
    this.formError='';
    if (!this.credentials.email || !this.credentials.password) {
      this.formError = 'All forms must be completed, please try again';
      this.router.navigateByUrl('#'); // Redirect to login page
    } else {
      this.doLogin();
    }
    }

  //Login function, altered to support a callback function that updates the Login button
  private doLogin(): void {
    const newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    this.authenticationService.login(
      newUser,
      this.credentials.password,
      (success: boolean) => {
        if (success && this.authenticationService.isLoggedIn()) {
          //reload instead of router
          window.location.href = '/';
        } else {
          this.formError = 'Login failed. Please check your credentials.';
        }
      }
    );
  }

}
