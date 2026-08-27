import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { Appointment } from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = 'http://localhost:8080/api/appointments';

  private appointmentAddedSource = new Subject<void>();


  appointmentAdded$ = this.appointmentAddedSource.asObservable();

  notifyAppointmentsAdded() {
    this.appointmentAddedSource.next();
  }

  constructor(private http: HttpClient) {}


  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.apiUrl);
  }


  addAppointment(appointment: Appointment): Observable<void> {
    return this.http.post<void>(this.apiUrl, appointment);
  }

  deleteAppointment(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}
