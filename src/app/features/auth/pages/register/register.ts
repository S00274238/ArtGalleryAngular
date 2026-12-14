import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { notBlank } from '../../../../shared/validators/not-blank.validator';
import { forbiddenValue } from '../../../../shared/validators/forbiden-value';
import { RegisterUserDto } from '../../../../core/models/user';
import { AuthCustomService } from '../../../../core/auth/auth-custom.service';

@Component({
  selector: 'app-auth-form',
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatProgressBarModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class RegisterComponent implements OnInit {
togglePasswordVisibility() {
  const passwordInput = document.querySelector<HTMLInputElement>('input[formControlName="password"]');
  if (passwordInput) {
    passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
  }
}
  private formBuilder = inject(FormBuilder);
  private userService = inject(AuthCustomService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);


  readonly id = input<string>();  // note this is optional by default
  readonly currentYear = new Date().getFullYear();

  userForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), notBlank, forbiddenValue]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });


  saving = signal(false);
  saveError = signal<string | null>(null);



  onSubmit(): void {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    const { name, email, password } = this.userForm.getRawValue();
    const newUser: RegisterUserDto = { name: name, email: email, password: password };

    const request = this.userService.addUser(newUser);

    this.saving.set(true);
    this.saveError.set(null);

    request.subscribe({
      next: (response: any) => {
        this.snackBar.open(`${newUser.name} saved`, 'Close', { duration: 10000 });
        console.log('User added successfully:', response);
        this.router.navigate(['/cars']);
      },

      error: (err: Error) => {
        this.saveError.set(err.message);
        this.saving.set(false);

      },
    });
  }
  ngOnInit(): void {
    const id = this.id();
    if (!id) return; // adding a new user, nothing to load

    // this.userService.getUserById(id).subscribe({
    //   next: (user) =>
    //     this.carForm.patchValue({ make: user.make, model: user.model, year: user.year ?? null }),
    //   error: (err: Error) => this.saveError.set(err.message),
    // });
  }

}


