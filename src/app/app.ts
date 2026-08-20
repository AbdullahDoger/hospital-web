import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';


export interface Doctor {
  id?: number;
  firstName: string;
  lastName: string;
  specialty: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {


  doctors: Doctor[] = [];


  newDoctor: Doctor = {
    firstName: '',
    lastName: '',
    specialty: ''
  };

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.getDoctors();
  }

  getDoctors() {
    this.http.get<Doctor[]>('http://localhost:8080/api/doctors')
      .subscribe((response) => {
        this.doctors = response;
        this.cdr.detectChanges();
      });
  }

  save() {
    console.log("Payload:", this.newDoctor);

    this.http.post('http://localhost:8080/api/doctors', this.newDoctor)
      .subscribe(() => {
        this.getDoctors();
        this.newDoctor = { firstName: '', lastName: '', specialty: '' };
      });
  }
  delete(id: any) {
    // Virgülden sonraki kısımda Angular'a "Gelen cevabı JSON değil, düz metin (text) olarak oku" diyoruz
    this.http.delete('http://localhost:8080/api/doctors/' + id, { responseType: 'text' })
      .subscribe(() => {
        this.getDoctors();
      });
  }
}
