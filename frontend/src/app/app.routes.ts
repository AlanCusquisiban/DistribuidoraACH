import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Inicio } from './pages/inicio/inicio';
import { Principallibro } from './pages/principallibro/principallibro';
import { Principalcolegio } from './pages/principalcolegio/principalcolegio';
import { Principalconvenio } from './pages/principalconvenio/principalconvenio';
import { Principalferia } from './pages/principalferia/principalferia';
import { Principalinventario } from './pages/principalinventario/principalinventario';
import { Principalventa } from './pages/principalventa/principalventa';
import { Principalcaja } from './pages/principalcaja/principalcaja';
import { Dashboard } from './pages/dashboard/dashboard';
import { rolguard } from './configuracion/rolguard';
import { Principalcliente } from './pages/principalcliente/principalcliente';


export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'inicio', component: Inicio, canActivate: [rolguard] },
    { path: 'dashboard', component: Dashboard, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'caja', component: Principalcaja, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'libros', component: Principallibro, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'colegios', component: Principalcolegio, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'convenios', component: Principalconvenio, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'ferias', component: Principalferia, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR'] } },
    { path: 'inventario', component: Principalinventario, canActivate: [rolguard], data: { roles: ['ALMACEN'] } },
    { path: 'ventas', component: Principalventa, canActivate: [rolguard], data: { roles: ['VENDEDOR'] } },
    { path: 'clientes', component: Principalcliente, canActivate: [rolguard], data: { roles: ['ADMINISTRADOR', 'VENDEDOR'] } },
    { path: '**', redirectTo: 'login' },
];
