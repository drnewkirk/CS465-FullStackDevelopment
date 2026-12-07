import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-add-trip',
  styleUrl: './add-trip.css',
  templateUrl: './add-trip.html',
})
export class AddTrip implements OnInit {
  addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripData
  ) {}

  ngOnInit(): void {
    // Require every field expected by the trip API before allowing submission.
    this.addForm = this.formBuilder.group({
      //_id: ['', Validators.required],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  public onSubmit(): void {
    this.submitted = true;
    // Save valid form data through the shared API service, then return to the list.
    if (this.addForm.valid) {
      const description = String(this.addForm.value.description).trim();
      // Trip descriptions are displayed as HTML, so wrap the entered text as a paragraph.
      const trip = {
        ...this.addForm.value,
        description: `<p>${description}</p>`
      };

      this.tripService.addTrip(trip)
        .subscribe({
          next: (data: any) => {
          console.log(data);
          this.router.navigate(['/travel']);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }});
    }
  }

  //get form short name to access form fields
  get f(): any {
    return this.addForm.controls;
  }
}
