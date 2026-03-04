import { Component } from '@angular/core';
import { Container } from '../../components/container/container';
import { ContactCard } from '../../components/contact-card/contact-card';
import { PageHeader } from '../../components/page-header/page-header';

@Component({
  selector: 'app-contato',
  imports: [Container, ContactCard, PageHeader],
  templateUrl: './contato.html',
  styleUrl: './contato.scss',
})
export class Contato {}
