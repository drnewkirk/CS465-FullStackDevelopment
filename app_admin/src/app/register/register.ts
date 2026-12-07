import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  formError = '';
  submitting = false;

  credentials = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private router: Router,
    private authenticationService: Authentication
  ) {}

  public onRegisterSubmit(form: NgForm): void {
    this.formError = '';

    // Keep incomplete or incorrectly formatted details from being sent to the API.
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.formError = 'Enter your name, a valid email, and a password of at least 6 characters.';
      return;
    }

    // Check both password boxes match before creating the account.
    if (this.credentials.password !== this.credentials.confirmPassword) {
      this.formError = 'Passwords do not match.';
      return;
    }

    // The API creates the account and returns a login token on success.
    this.submitting = true;
    const user = {
      name: this.credentials.name.trim(),
      email: this.credentials.email.trim()
    } as User;

    this.authenticationService.register(
      user,
      this.credentials.password,
      (success: boolean, message?: string) => {
        this.submitting = false;
        if (success) {
          this.router.navigateByUrl('/');
        } else {
          this.formError = message || 'Registration failed. Please try again.';
        }
      }
    );
  }
}
