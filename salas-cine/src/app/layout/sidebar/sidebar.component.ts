import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactsService } from '../../components/contacts/services/contacts.service';
import { ContactoI } from '../../components/contacts/interfaces/contacts.interface';
import { ModalContactComponent } from '../../components/contacts/pages/modals/modal-contact/modal-contact.component';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastService } from '../../shared/services/toast.service';
import { ModalCreateContactComponent } from '../../components/contacts/pages/modals/modal-create-contact/modal-create-contact.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ModalContactComponent,
    ModalCreateContactComponent,
  ],
})
export class SidebarComponent implements OnInit {
  contactoDetalle: ContactoI | null = null;
  mostrarModal: boolean = false;
  contactos!: any;
  contactosFiltrados: any;
  contactosPaginados: ContactoI[] = [];
  mostrarModalCrear: boolean = false;

  contactoSeleccionado: ContactoI | null = null;
  busqueda: string = '';

  paginaActual: number = 1;
  itemsPorPagina: number = 6;
  totalPaginas: number = 1;
  editando!: boolean;

  constructor(
    private readonly contactsService: ContactsService,
    private readonly toasterService: ToastService
  ) {}

  ngOnInit(): void {
    this.cargarContactos();
  }

  cargarContactos() {
    this.contactsService.getAllContacts().subscribe({
      next: (res) => {
        this.contactos = res.data;
        this.buscarContacto();
      },
      error: (err) => {
        console.error('Error cargando contactos:', err);
        this.toasterService.error('Error al cargar los contactos.');
      },
    });
  }

  buscarContacto() {
    const termino = this.busqueda.trim();

    if (termino === '') {
      this.contactsService.getAllContacts().subscribe({
        next: (res) => {
          this.contactos = res.data;
          this.contactosFiltrados = this.contactos;
          this.paginaActual = 1;
          this.actualizarPaginacion();
        },
        error: (err) => {
          console.error('Error cargando contactos:', err);
        },
      });
    } else {
      this.contactsService.searchContacts(termino).subscribe({
        next: (res) => {
          this.contactosFiltrados = res.data;
          this.paginaActual = 1;
          this.actualizarPaginacion();
        },
        error: (err) => {
          console.error('Error buscando contactos:', err);
        },
      });
    }
  }

  actualizarPaginacion() {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;
    this.totalPaginas = Math.ceil(
      this.contactosFiltrados.length / this.itemsPorPagina
    );
    this.contactosPaginados = this.contactosFiltrados.slice(inicio, fin);
  }

  cambiarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaActual = pagina;
    this.actualizarPaginacion();
  }

  get totalPaginasArray(): number[] {
    return Array.from({ length: this.totalPaginas }, (_, i) => i + 1);
  }

  seleccionarContacto(contacto: ContactoI) {
    this.contactsService.getContactById(contacto.id_contacto).subscribe({
      next: (res) => {
        this.contactoDetalle = res.data;
        this.mostrarModal = true;
      },
      error: (err) => {
        console.error('Error al obtener detalle del contacto:', err);
      },
    });
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.contactoDetalle = null;
  }

  guardarContacto(contactoActualizado: ContactoI) {
    this.contactsService.updateContact(contactoActualizado).subscribe({
      next: (res) => {
        this.toasterService.exito(res.message);
        this.editando = false;
        this.mostrarModal = false;
        this.contactoDetalle = null;

        this.cargarContactos();
      },
      error: (err: HttpErrorResponse) => {
        const mensajeError = err.error?.message;
        this.toasterService.error(mensajeError);
      },
    });
  }

  crearNuevoContacto(contacto: ContactoI) {
    this.contactsService.createContact(contacto).subscribe({
      next: (res) => {
        this.toasterService.exito(res.message);
        this.cargarContactos();
      },
      error: (err: HttpErrorResponse) => {
        const mensajeError = err.error?.message;
        this.toasterService.error(mensajeError);
      },
    });
  }

  eliminarContacto(id: number) {
    this.contactsService.deleteContact(id).subscribe({
      next: () => {
        this.toasterService.exito('Contacto eliminado exitosamente');
        this.cargarContactos();
        this.mostrarModal = false;
      },
      error: () => {
        this.toasterService.error('Error al eliminar el contacto');
      },
    });
  }
}
