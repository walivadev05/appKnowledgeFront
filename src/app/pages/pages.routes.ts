import { Routes } from '@angular/router';
import { KnowledgeListadoComponent } from './knowledge/knowledge-listado/knowledge-listado.component';
import { KnowledgeEdicionComponent } from './knowledge/knowledge-edicion/knowledge-edicion.component';
import { KnowledgeVerComponent } from './knowledge/knowledge-ver/knowledge-ver.component';
import { RconsultaListadoComponent } from './rconsulta/rconsulta-listado/rconsulta-listado.component';
import { RconsultaEdicionComponent } from './rconsulta/rconsulta-edicion/rconsulta-edicion.component';
import { RconsultaVerComponent } from './rconsulta/rconsulta-ver/rconsulta-ver.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CertGuard } from '../guard/cert.guard';
import { Not403Component } from './not403/not403.component';
import { MonitoreoComponent } from './monitoreo/monitoreo.component';
import { LogroListadoComponent } from './logro/logro-listado/logro-listado.component';
import { ConsultaComponent } from './consulta/consulta.component';
import { ConsultaQueryComponent } from './consulta-query/consulta-query.component';


export const PagesRoutes: Routes = [
  {path: 'dashboard',component: DashboardComponent, canActivate:[CertGuard]},
  {
    path: 'knowledge',
    component: KnowledgeListadoComponent,
    children: [
      {
        path: 'nuevo',
        component: KnowledgeEdicionComponent,
      },
      {
        path: 'editar/:id',
        component: KnowledgeEdicionComponent,
      },
      {
        path: 'ver/:id',
        component: KnowledgeVerComponent,
      },
    ],canActivate:[CertGuard],
  },
  {
    path: 'rconsulta',
    component: RconsultaListadoComponent,
    children: [
      {
        path: 'nuevo',
        component: RconsultaEdicionComponent,
      },
      {
        path: 'editar/:id',
        component: RconsultaEdicionComponent,
      },
      {
        path: 'ver/:id',
        component: RconsultaVerComponent,
      },
    ],canActivate:[CertGuard],
  },
  {
    path: 'monitoreo',
    component: MonitoreoComponent,canActivate:[CertGuard],
  },
  {
    path: 'logro',
    component: LogroListadoComponent,canActivate:[CertGuard],
  },
  {
    path: 'consulta',
    component: ConsultaComponent,canActivate:[CertGuard],
  },
  {
    path: 'consulta-query',
    component: ConsultaQueryComponent,canActivate:[CertGuard],
  },
  { path: 'not-403',component: Not403Component}
];
