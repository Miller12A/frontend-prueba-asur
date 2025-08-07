// src/app/services/toast.service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Toast {
  mensaje: string;
  tipo: 'exito' | 'error' | 'advertencia' | 'info';
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastSubject = new Subject<Toast>();
  toast$ = this.toastSubject.asObservable();

  mostrar(mensaje: string, tipo: Toast['tipo'] = 'info') {
    this.toastSubject.next({ mensaje, tipo });
  }

  exito(mensaje: string) {
    this.mostrar(mensaje, 'exito');
  }

  error(mensaje: string) {
    this.mostrar(mensaje, 'error');
  }

  advertencia(mensaje: string) {
    this.mostrar(mensaje, 'advertencia');
  }

  info(mensaje: string) {
    this.mostrar(mensaje, 'info');
  }
}
