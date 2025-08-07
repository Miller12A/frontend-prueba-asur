import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environments.development';
import { HttpClient } from '@angular/common/http';
import { ContactoI } from '../interfaces/contacts.interface';
import { Response } from '../../../shared/http-response/http-response.interface';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {

  private apiUrl = environment.apiUrl

  constructor(
    private readonly http: HttpClient
  ) {}

  getAllContacts() {
    return this.http.get<Response<ContactoI[]>>(`${this.apiUrl}/contacts/all`);
  }

  searchContacts(q: string) {
    return this.http.get<Response<ContactoI[]>>(`${this.apiUrl}/contacts/buscar`, {
      params: { q }
    });
  }

  getContactById(id: number) {
    return this.http.get<Response<ContactoI>>(`${this.apiUrl}/contacts/${id}`);
  }

  updateContact(contact: ContactoI) {
    return this.http.put<Response<ContactoI>>(`${this.apiUrl}/contacts/update/${contact.id_contacto}`, contact);
  }

  createContact(contact: ContactoI) {
    return this.http.post<Response<ContactoI>>(`${this.apiUrl}/contacts/create`, contact);
  }

  deleteContact(id: number) {
    return this.http.delete<Response<ContactoI>>(`${this.apiUrl}/contacts/delete/${id}`);
  }
}
