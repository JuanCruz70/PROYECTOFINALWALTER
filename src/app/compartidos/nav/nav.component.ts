import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLinkActive, RouterModule, Router } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { AuthService } from '../../servicios/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive, FormsModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {

  cantidadProductos: number = 0;
  modoOscuroActivado = false;
  usuario: any = null;
  menuAbierto: boolean = false;

  constructor(
    private carritoService: CarritoService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();

    if (this.authService.isLoggedIn()) {
      this.carritoService.cargarCarrito();
    }

    this.carritoService.carrito$.subscribe(productos => {
      this.cantidadProductos = productos.reduce(
        (acc, item) => acc + Number(item.cantidad || 1),
        0
      );
    });

    if (this.authService.loginEvent) {
      this.authService.loginEvent.subscribe(() => {
        this.usuario = this.authService.getUsuario();
        this.carritoService.cargarCarrito();
      });
    }

    this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    this.aplicarModoOscuro();
  }

  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }

  irA(ruta: string) {
    this.router.navigate([ruta]);
    this.menuAbierto = false;
  }

  alternarModoOscuro() {
    this.modoOscuroActivado = !this.modoOscuroActivado;
    localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    this.aplicarModoOscuro();
  }

  private aplicarModoOscuro() {
    document.body.classList.toggle('dark-mode', this.modoOscuroActivado);
  }

  logout() {
    this.authService.logout();
    this.usuario = null;
    this.cantidadProductos = 0;
  }
  textoBuscar: string = '';

buscar() {
  if (this.textoBuscar.trim() !== '') {
    this.router.navigate(['/productos'], {
      queryParams: { q: this.textoBuscar }
    });
  }
}

idioma: string = 'es'; // idioma por defecto

cambiarIdioma(nuevoIdioma: string) {
  console.log('Idioma cambiado a:', nuevoIdioma);
  // Acá después podés integrar un servicio de traducciones
}


}
