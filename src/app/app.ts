import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DoctorList } from './components/doctor-list/doctor-list';
import { DoctorAdd } from './components/doctor-add/doctor-add';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DoctorList,DoctorAdd],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
