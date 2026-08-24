import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DoctorService } from './doctor.service';
import { Doctor } from './doctor.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {
  doctors: Doctor[] = [];
  newDoctor: Doctor = { firstName: '', lastName: '', specialty: '' };

  constructor(
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.doctorService.getDoctors().subscribe((response) => {
      this.doctors = response;
      this.cdr.detectChanges();
    });
  }

  save() {
    this.doctorService.addDoctor(this.newDoctor).subscribe(() => {
      this.loadDoctors();
      this.newDoctor = { firstName: '', lastName: '', specialty: '' };
    });
  }

  delete(id: any) {
    this.doctorService.deleteDoctor(id).subscribe(() => {
      this.loadDoctors();
    });
  }
}
