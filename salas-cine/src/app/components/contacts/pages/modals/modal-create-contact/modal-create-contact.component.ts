import {
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactoI } from '../../../interfaces/contacts.interface';
import { ToastService } from '../../../../../shared/services/toast.service';

@Component({
  selector: 'app-modal-create-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-create-contact.component.html',
  styleUrls: ['./modal-create-contact.component.css'],
})
export class ModalCreateContactComponent {
  @Input() visible: boolean = false;
  @Output() cerrar = new EventEmitter<void>();
  @Output() crear = new EventEmitter<ContactoI>();

  nuevoContacto: ContactoI = {
    id_contacto: 0,
    nombre: '',
    apellido: '',
    telefono: '',
    correo: ''
  };

  constructor(private readonly toastService: ToastService) {}

  onCerrar() {
    if (this.hayDatosIngresados()) {
      this.toastService.advertencia('Tienes datos ingresados sin guardar.');
      return;
    }
    this.cerrar.emit();
  }

  hayDatosIngresados(): boolean {
    return (
      this.nuevoContacto.nombre.trim() !== '' ||
      this.nuevoContacto.apellido.trim() !== '' ||
      this.nuevoContacto.telefono.trim() !== '' ||
      this.nuevoContacto.correo.trim() !== ''
    );
  }

  guardar() {
    if (
      !this.nuevoContacto.nombre ||
      !this.nuevoContacto.apellido ||
      !this.nuevoContacto.telefono ||
      !this.nuevoContacto.correo
    ) {
      this.toastService.error('Todos los campos son obligatorios.');
      return;
    }

    this.crear.emit(this.nuevoContacto);
    this.limpiarFormulario();
    this.cerrar.emit();
  }

  cancelar() {
    this.limpiarFormulario();
    this.cerrar.emit();
  }

  private limpiarFormulario() {
    this.nuevoContacto = {
      id_contacto: 0,
      nombre: '',
      apellido: '',
      telefono: '',
      correo: ''
    };
  }
}
