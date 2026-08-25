import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'app-doctor-add',
  standalone: true,
  imports: [FormsModule],

  styleUrl: './doctor-add.css',
  templateUrl: './doctor-add.html',
})
export class DoctorAdd {

  newDoctor: Doctor = { firstName: '', lastName: '', specialty: '' };

  constructor(private doctorService: DoctorService) {}

  save() {
    this.doctorService.addDoctor(this.newDoctor).subscribe(() => {

      this.newDoctor = { firstName: '', lastName: '', specialty: '' };

      this.doctorService.notifyDoctorAdded();
    });
  }
}
