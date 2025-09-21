import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, Validators, FormArray, AbstractControl } from '@angular/forms';
import { MatCardModule, MatCardContent } from '@angular/material/card'; 
import { MatIconModule } from '@angular/material/icon'; 
import { of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-fe-engineer-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatInputModule, MatDatepickerModule, MatNativeDateModule, MatSelectModule, MatCheckboxModule, MatButtonModule, MatCardContent, MatCardModule, MatIconModule, CommonModule],
  templateUrl: './fe-engineer-form.html',
  styleUrl: './fe-engineer-form.scss'
})
export class FeEngineerForm implements OnInit {
   private readonly STORAGE_KEY = 'submitted_form_data';

   engineerForm!: FormGroup;
  feVersions: { [key: string]: string[] } = {
    angular: ['1.1.1', '1.2.1', '1.3.3'],
    react: ['2.1.2', '3.2.4', '4.3.1'],
    vue: ['3.3.1', '5.2.1', '5.1.3'],
  };
  selectedFeVersions: string[] = [];

  constructor(private fb: FormBuilder) {}
 

  ngOnInit(): void {
      this.engineerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      feTechnology: ['', Validators.required],
      feTechnologyVersion: [{ value: '', disabled: true }, Validators.required],
      email: ['', [Validators.required, Validators.email], this.emailExistsValidator],
      hobbies: this.fb.array([], this.hobbiesValidator)
    });

    // Слухаємо зміни в полі 'feTechnology'
    this.engineerForm.get('feTechnology')?.valueChanges.subscribe(technology => {
      const versionControl = this.engineerForm.get('feTechnologyVersion');
      if (technology) {
        this.selectedFeVersions = this.feVersions[technology];
        versionControl?.enable();
      } else {
        versionControl?.disable();
        versionControl?.reset();
      }
    });
  }
   // Getter для легкого доступу до FormArray
  get hobbies(): FormArray {
    return this.engineerForm.get('hobbies') as FormArray;
  }

  addHobby(): void {
    const hobbyGroup = this.fb.group({
      name: ['', Validators.required],
      duration: ['', Validators.required]
    });
    this.hobbies.push(hobbyGroup);
  }

  removeHobby(index: number): void {
    this.hobbies.removeAt(index);
  }

   hobbiesValidator(control: AbstractControl): { [key: string]: any } | null {
    const hobbiesArray = control as FormArray;
    return hobbiesArray.length > 0 ? null : { requiredHobbies: true };
  }

  // Асинхронний валідатор для email
  emailExistsValidator(control: AbstractControl) {
    const email = control.value;
    // Імітація серверного запиту
    return of(email).pipe(
      delay(500), // Затримка для імітації мережевого запиту
      map(value => {
        if (value === 'test@test.test') {
          return { emailExists: false };
        }
        return null;
      })
    );
  }

  onSubmit(): void {
    if (this.engineerForm.valid) {
      const formValue = this.engineerForm.getRawValue();
      // getRawValue отримує значення навіть з вимкнених полів
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(formValue));
      console.log('Form Submitted!', JSON.stringify(formValue));
          }
  }

}
