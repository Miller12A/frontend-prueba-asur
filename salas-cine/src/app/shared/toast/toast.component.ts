// src/app/components/toast/toast.component.ts
import { Component, OnInit } from '@angular/core';
import { Toast, ToastService } from '../services/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class ToastComponent implements OnInit {
  toasts: Toast[] = [];

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.toast$.subscribe((toast) => {
      this.toasts.push(toast);

      setTimeout(() => {
        this.toasts.shift();
      }, 5000);
    });
  }

  cerrarToast(index: number) {
    this.toasts.splice(index, 1);
  }

  obtenerTitulo(tipo: string): string {
    switch (tipo) {
      case 'exito':
        return '¡Guardado con éxito!';
      case 'error':
        return 'Ha ocurrido un error';
      case 'advertencia':
        return 'Advertencia';
      case 'info':
      default:
        return 'Información';
    }
  }
}
