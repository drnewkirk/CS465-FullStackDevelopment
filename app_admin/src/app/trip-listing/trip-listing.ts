import {Component, OnInit,signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TripCard} from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';


@Component({
  imports: [CommonModule,TripCard],
  selector: 'app-trip-listing',
  standalone: true,
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
  providers: [TripData]
})

export class TripListing implements OnInit {
  trips= signal<Trip[]>([]);
  message= signal('');

  constructor(
    private tripData: TripData,
    private router : Router,
    private authenticationService: Authentication
    ) {
    console.log("TripListing constructor");
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    // Fetch the latest catalog and keep the listing status in sync with its size.
    this.tripData.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips.set(value);
          if(value.length > 0)
          {
            this.message.set(`There are ${value.length} trips available.`);
          }
          else{
            this.message.set('There are no trips available.');
          }
          console.log(this.message);
        },
        error: (err: any) => {
          console.log("Error: " + err);
        }
      })
  }

  ngOnInit() {
    console.log("TripListing ngOnInit");
    this.getStuff();
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}

