import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Home } from '../home/home';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, Home],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm implements OnInit {
  reservationForm: FormGroup = new FormGroup({});

  constructor(
    private formBuilder: FormBuilder,
    private reservationService: ReservationService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.reservationForm = this.formBuilder.group({
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName: ['', Validators.required],
      guestEmail: ['', [Validators.required, Validators.email]],
      roomNumber: [''],
    });

    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      // this.reservationService.getReservation(id)?.subscribe((reservation) => {
      //   if (reservation) this.reservationForm.patchValue(reservation);
      // });
      this.reservationService.getReservation(id).subscribe((data) => {
        const reservation = Array.isArray(data) ? data[0] : data;
        if (reservation) {
          // console.log('Patching form with:', reservation);
          this.reservationForm.patchValue(reservation);
        }
      });
    }
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      let reservation: Reservation = this.reservationForm.value;

      let id = this.activatedRoute.snapshot.paramMap.get('id');

      if (id) {
        //update
        this.reservationService.updateReservation(id, reservation).subscribe(() => {
          console.log('updated');
        });
       this.router.navigate(['/reservation-list']);
      } else {
        //create new
        this.reservationService.addReservation(reservation).subscribe(() => {
          console.log('created');
        });
        this.router.navigate(['/reservation-list']);
      }
    }
  }
}
