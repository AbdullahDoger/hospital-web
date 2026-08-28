import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-patient-add',
  standalone: true,
  imports: [FormsModule, RouterLink],

  styleUrl: './patient-add.css',
  templateUrl: './patient-add.html',
})
export class PatientAdd {

  newPatient: Patient = { firstName: '', lastName: '', ssNo: '' };

  constructor(private patientService: PatientService) {}

  save() {
    this.patientService.addPatient(this.newPatient).subscribe(() => {

      this.newPatient = { firstName: '', lastName: '', ssNo: '' };

      this.patientService.notifyPatientsAdded();
    });
  }
}
