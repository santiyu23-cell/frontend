import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  errorMsg = '';

  form = this.fb.group({
    usuario: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  iniciarSesion() {
    if (this.form.invalid) return;
    this.errorMsg = '';

    const { usuario, password } = this.form.value;
    this.auth.login(usuario!, password!).subscribe({
      next: () => this.router.navigate(['/herramientas']),
      error: err => {
        this.errorMsg = err.error?.error || 'Error al iniciar sesión.';
      }
    });
  }
}