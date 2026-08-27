import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Patient } from '../../models/patient.model';
import {PatientService} from '../../services/patient.service';
import {RouterLink} from '@angular/router';
@Component({
  standalone:true,
  imports: [
    RouterLink
  ],
  selector: 'app-patient-list',
  styleUrl: './patient-list.css',
  templateUrl: './patient-list.html',
})
export class PatientList implements OnInit{
  patients: Patient[] = [];
  constructor(
    private patientService: PatientService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadPatients();
    this.patientService.patientAdded$.subscribe(() => {
      this.loadPatients();
    });
  }

  loadPatients() {
    this.patientService.getPatients().subscribe((response) => {
      this.patients = response;
      this.cdr.detectChanges();
    });
  }
  delete(id: any) {
    this.patientService.deletePatient(id).subscribe(() => {
      this.loadPatients();
    });
  }
}
