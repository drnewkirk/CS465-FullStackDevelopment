import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink , RouterLinkActive } from '@angular/router';
import { Authentication } from '../services/authentication';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-navbar',
  standalone: true,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})

export class navbar implements OnInit {
  constructor(
    private authenticationService: Authentication
  ) { }
  ngOnInit() { }
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
  public onLogout(): void {
    this.authenticationService.logout();
    window.location.href = '/';
  }

  menuOpen = false;

  // Close the drawer after a link is selected or the backdrop is clicked.
  closeMenu(): void {
    this.menuOpen = false;
  }

}
