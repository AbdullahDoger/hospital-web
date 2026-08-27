import { Routes } from '@angular/router';
import {DoctorList} from './components/doctor-list/doctor-list';
import {PatientList} from './components/patient-list/patient-list';
import {DoctorAdd} from './components/doctor-add/doctor-add';
import {PatientAdd} from './components/patient-add/patient-add';
import {Home} from './components/home/home';
import {AppointmentList} from './components/appointment-list/appointment-list';
import {AppointmentAdd} from './components/appointment-add/appointment-add';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'doctor-list', component: DoctorList},
  { path: 'patient-list', component: PatientList},
  { path: 'doctor-add', component: DoctorAdd},
  { path:'patient-add', component:PatientAdd},
  { path: 'appointment-list', component:AppointmentList},
  {path: 'appointment-add', component:AppointmentAdd}

];
