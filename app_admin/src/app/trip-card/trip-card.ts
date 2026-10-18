import { Component,OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
import { Router} from '@angular/router';
import { Trip } from '../models/trip';
import { Authentication} from '../services/authentication';

@Component({
  imports: [CommonModule,CurrencyPipe],
  selector: 'app-trip-card',
  standalone: true,
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard implements OnInit {

  @Input('trip') trip: any;

  constructor(private router: Router,
              private authenticationService: Authentication) {}

  ngOnInit(): void {
  }

  public editTrip(trip: Trip) {
    // Pass the selected trip's code to the editor across the route change.
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Remove thousands separators before handing the value to Angular's currency formatter.
  public priceAmount(value: string | number): number | null {
    const normalized = String(value).replace(/,/g, '').trim();
    if (!normalized) {
      return null;
    }

    const amount = Number(normalized);
    return Number.isFinite(amount) ? amount : null;
  }

}
