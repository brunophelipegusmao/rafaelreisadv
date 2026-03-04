import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AreasDeAtuacao } from './pages/areas-de-atuacao/areas-de-atuacao';
import { Contato } from './pages/contato/contato';

export const routes: Routes = [
  { path: '', component: Home, title: 'Rafael Reis Advogados | Início' },
  { path: 'areadeatuacao', component: AreasDeAtuacao, title: 'Rafael Reis Advogados | Áreas de Atuação' },
  { path: 'areas-de-atuacao', redirectTo: 'areadeatuacao', pathMatch: 'full' },
  { path: 'contato', component: Contato, title: 'Rafael Reis Advogados | Contato' },
  { path: '**', redirectTo: '' },
];
