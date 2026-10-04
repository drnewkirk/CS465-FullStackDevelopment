import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  public editForm!: FormGroup;
  public tripCode = '';
  trip!: TripData;
  submitted = false;
  message: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripData
  ) {}

  ngOnInit(): void {
    // Retrieve stashed trip ID
    this.tripCode = localStorage.getItem('tripCode') || '';

    if (!this.tripCode) {
      alert("Something wrong, couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }

    console.log('EditTripComponent::ngOnInit');
    console.log('tripcode: ' + this.tripCode);

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [this.tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (value: any) => {
        this.trip = value;

        // Populate our record into the form
        if (!value || !value[0]) {
          this.message = 'No Trip Retrieved!';
        } else {
          this.editForm.patchValue(value[0]);
          this.message = 'Trip: ' + this.tripCode + ' retrieved';
        }

        console.log(this.message);
      },
      error: (error: any) => {
        console.log('Error: ', error);
      }
    });
  }

  public onSubmit(): void {
    this.submitted = true;


    if (this.editForm.valid) {
      this.tripDataService.updateTrip(this.tripCode, this.editForm.value).subscribe({
        next: (value: any) => {
          console.log(value);
          this.router.navigate(['']);
        },
        error: (error: any) => {
          console.log('Error: ', error);
        }
      });
    }
  }

  // Get the form short name to access the form fields
  get f() {
    return this.editForm.controls;
  }
}
