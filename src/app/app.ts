import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DoctorList } from './components/doctor-list/doctor-list';
import { DoctorAdd } from './components/doctor-add/doctor-add';
import {PatientAdd} from './components/patient-add/patient-add';
import {PatientList} from './components/patient-list/patient-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DoctorList, DoctorAdd, PatientAdd, PatientList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
