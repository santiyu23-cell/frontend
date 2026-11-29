import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HerramientasService } from '../../services/herramientas.service';

@Component({
  selector: 'app-herramientas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './herramientas.html',
  styleUrl: './herramientas.css'
})
export class Herramientas implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(HerramientasService);

  herramientas: any[] = [];
  editandoId: number | null = null;
  mensajeError = '';

  form = this.fb.group({
    codigo_serie: ['', [Validators.required, Validators.minLength(3)]],
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    estado: ['Disponible', Validators.required],
    categoria_id: [1]
  });

  ngOnInit() {
    this.cargarHerramientas();
  }

  cargarHerramientas() {
    this.service.listar().subscribe({
      next: data => this.herramientas = data,
      error: err => this.mensajeError = err.error?.error || 'Error al cargar datos.'
    });
  }

  guardar() {
    if (this.form.invalid) return;
    this.mensajeError = '';

    if (this.editandoId) {
      this.service.actualizar(this.editandoId, this.form.value).subscribe({
        next: () => {
          this.cancelarEdicion();
          this.cargarHerramientas();
        },
        error: err => this.mensajeError = err.error?.error || 'Error al actualizar.'
      });
    } else {
      this.service.crear(this.form.value).subscribe({
        next: () => {
          this.form.reset({ estado: 'Disponible', categoria_id: 1 });
          this.cargarHerramientas();
        },
        error: err => this.mensajeError = err.error?.error || 'Error al crear.'
      });
    }
  }

  seleccionarParaEditar(h: any) {
    this.editandoId = h.id_herramienta;
    this.form.patchValue({
      codigo_serie: h.codigo_serie,
      nombre: h.nombre,
      estado: h.estado,
      categoria_id: h.categoria_id || 1
    });
  }

  cancelarEdicion() {
    this.editandoId = null;
    this.form.reset({ estado: 'Disponible', categoria_id: 1 });
  }

  eliminar(id: number) {
    if (!confirm('¿Seguro que deseas eliminar esta herramienta?')) return;
    this.service.eliminar(id).subscribe({
      next: () => this.cargarHerramientas(),
      error: err => this.mensajeError = err.error?.error || 'Error al eliminar.'
    });
  }
}