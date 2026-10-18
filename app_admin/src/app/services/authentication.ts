import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';

@Injectable({
  providedIn: 'root'
})
export class Authentication {

  //Storage and service access
  constructor(
  @Inject(BROWSER_STORAGE)
  private storage: Storage,
  private tripData: TripData
){}


//variable handling authentication
  authResp: AuthResponse = new AuthResponse();

// Get our token from our Storage provider.
// NOTE: For this application we have decided that we will name
// the key for our token 'travlr-token'
  public getToken(): string {
    let out: any;
    out = this.storage.getItem('travlr-token');
// Make sure we return a string even if we don't have a token
    if(!out)
    {
      return '';
    }
    return out;
  }

// Save our token to our Storage provider.
// NOTE: For this application we have decided that we will name
// the key for our token 'travlr-token'
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

// Logout of our application and remove the JWT from Storage
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

// Boolean to determine if we are logged in and the token is
// still valid. Even if we have a token we will still have to
// reauthenticate if the token has expired
  public isLoggedIn(): boolean {
    const token: string = this.getToken();
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > (Date.now() / 1000);
    } else {
      return false;
    }
  }

// Retrieve the current user. This function should only be called
// after the calling method has checked to make sure that the user
// isLoggedIn.
  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }

  // Login method that leverages the login method in tripDataService
// Because that method returns an observable, we subscribe to the
// result and only process when the Observable condition is satisfied
// Uncomment the two console.log messages for additional debugging
// information.
  //Added callback to assist in changing log in button state
  public login(
    user: User,
    passwd: string,
    callback?: (success: boolean) => void
  ): void {
    this.tripData.login(user, passwd).subscribe({
      next: (value: any) => {
        if (value && value.token) {
          this.authResp = value;
          this.saveToken(this.authResp.token);

          if (callback) {
            callback(true);
          }
        } else if (callback) {
          callback(false);
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);

        if (callback) {
          callback(false);
        }
      }
    });
  }


// Register method that leverages the register method in tripDataService
// Because that method returns an observable, we subscribe to the
// result and only process when the Observable condition is satisfied
  public register(
    user: User,
    passwd: string,
    callback?: (success: boolean, message?: string) => void
  ) : void {
    this.tripData.register(user,passwd)
      .subscribe({
        next: (value: any) => {
          if(value?.token) {
            // Save the token so the new user is signed in after registering.
            this.authResp = value;
            this.saveToken(this.authResp.token);
            callback?.(true);
          } else {
            callback?.(false, 'Registration failed. Please try again.');
          }
        },
        error: (error: any) => {
          // Pass the API's message back to the form when registration fails.
          callback?.(
            false,
            error?.error?.message || 'Registration failed. Please try again.'
          );
        }
      })
  }

}
