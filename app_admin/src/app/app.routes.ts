import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { Login } from './login/login';
import { Register } from './register/register';
import { Home } from './home/home';
import { ComingSoon } from './coming-soon/coming-soon';

export const routes: Routes = [
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip', component: EditTrip },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  // Keep the trip cards on their own page so the home page can have its own layout.
  { path: 'travel', component: TripListing },
  // These sections are planned, so send visitors to the shared placeholder for now.
  { path: 'news', component: ComingSoon },
  { path: 'reservations', component: ComingSoon },
  { path: 'checkout', component: ComingSoon },
  // The root URL opens the welcome page.
  { path: '', component: Home, pathMatch: 'full' }
];
