import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  // Señal reactiva para saber si el usuario tiene sesión activa
  estaAutenticado = signal<boolean>(false);

  login(usuario: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { usuario, password }).pipe(
      tap(() => this.estaAutenticado.set(true))
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => this.estaAutenticado.set(false))
    );
  }

  verificarSesion(): Observable<boolean> {
    return this.http.get(`${this.apiUrl}/me`).pipe(
      map(() => {
        this.estaAutenticado.set(true);
        return true;
      }),
      catchError(() => {
        this.estaAutenticado.set(false);
        return of(false);
      })
    );
  }
}