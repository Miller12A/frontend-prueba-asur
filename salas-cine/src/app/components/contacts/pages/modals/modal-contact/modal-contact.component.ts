import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ContactoI } from '../../../interfaces/contacts.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../../../../shared/services/toast.service';
import { ConfirmDialogService } from '../../../../../shared/services/confirm-dialog.service';

@Component({
  selector: 'app-modal-contact',
  templateUrl: './modal-contact.component.html',
  styleUrls: ['./modal-contact.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ModalContactComponent {
  @Input() contacto!: ContactoI | null;
  @Input() visible: boolean = false;
  @Output() cerrar = new EventEmitter<void>();
  @Output() guardar = new EventEmitter<ContactoI>();

  modoEdicion: boolean = false;
  editableContacto!: ContactoI;

  constructor(
    private readonly toastService: ToastService,
    private confirmService: ConfirmDialogService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacto'] && this.contacto) {
      this.editableContacto = {
        id_contacto: this.contacto.id_contacto,
        nombre: this.contacto.nombre,
        apellido: this.contacto.apellido,
        telefono: this.contacto.telefono,
        correo: this.contacto.correo,
      };
      this.modoEdicion = false;
    }
  }

  onCerrar() {
    if (this.modoEdicion && this.hayCambiosEnFormulario()) {
      this.toastService.advertencia('Tienes cambios sin guardar.');
      return;
    }
    this.cerrar.emit();
  }

  private hayCambiosEnFormulario(): boolean {
    if (!this.contacto) return false;

    return (
      this.contacto.nombre !== this.editableContacto.nombre ||
      this.contacto.apellido !== this.editableContacto.apellido ||
      this.contacto.telefono !== this.editableContacto.telefono ||
      this.contacto.correo !== this.editableContacto.correo
    );
  }

  toggleModoEdicion() {
    if (this.modoEdicion) {
      this.guardar.emit(this.editableContacto);
      this.modoEdicion = false;
    } else {
      this.modoEdicion = true;
    }
  }

  cancelarEdicion() {
    if (this.contacto) {
      this.editableContacto = { ...this.contacto };
    }
    this.modoEdicion = false;
  }

  guardarCambios() {
    this.guardar.emit(this.editableContacto);
    this.modoEdicion = false;
  }

  @Output() eliminar = new EventEmitter<number>();

  eliminarContacto() {
    this.confirmService
      .confirm(
        'Confirmar eliminación',
        '¿Estás seguro de que deseas eliminar este contacto?'
      )
      .subscribe((result) => {
        if (result) {
          this.eliminar.emit(this.contacto?.id_contacto);
        }
      });
  }
}
