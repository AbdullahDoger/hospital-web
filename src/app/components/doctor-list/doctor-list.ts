import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';
import {RouterLink} from '@angular/router';
@Component({
  standalone:true,
  imports: [
    RouterLink
  ],
  selector: 'app-doctor-list',
  styleUrl: './doctor-list.css',
  templateUrl: './doctor-list.html',
})
export class DoctorList implements OnInit{
  doctors: Doctor[] = [];

  constructor(
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadDoctors();
    this.doctorService.doctorAdded$.subscribe(() => {
      this.loadDoctors();
    });
  }

  loadDoctors() {
    this.doctorService.getDoctors().subscribe((response) => {
      this.doctors = response;
      this.cdr.detectChanges();
    });
  }
  delete(id: any) {
    this.doctorService.deleteDoctor(id).subscribe(() => {
      this.loadDoctors();
    });
  }
}
