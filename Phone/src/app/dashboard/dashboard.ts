import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.sass'] 
})
export class Dashboard {

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }


  subscribe(): void {
    if (this.form.valid) {
      const email = this.form.value.email;
      console.log('Subscribed with email:', email);
      alert(`Subscribed successfully with ${email}`);
      this.form.reset();
    } else {
      this.form.controls['email'].markAsTouched();
      console.log('Invalid email');
    }
  }
}
