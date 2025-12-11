import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {

  nuevoUsuario = {
    nombre: '',
    email: '',
    password: ''
  };

  error: string = '';
  exito: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  registrar(): void {
    if (!this.nuevoUsuario.nombre || !this.nuevoUsuario.email || !this.nuevoUsuario.password) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }

    this.authService.register(this.nuevoUsuario).subscribe({
      next: () => {
        this.exito = 'Registro exitoso. Ahora puede iniciar sesión.';
        this.error = '';

        setTimeout(() => {
          this.router.navigate(['/inicio-sesion']);
        }, 1500);
      },

      error: (err) => {
        console.error('Error en el registro', err);
        this.error = 'Error al registrar el usuario.';
      }
    });
  }
}
