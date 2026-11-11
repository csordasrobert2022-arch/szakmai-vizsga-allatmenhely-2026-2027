import { Routes } from '@angular/router';
import { Fooldal } from './pages/fooldal/fooldal';
import { Allatok } from './pages/allatok/allatok';
import { Orokbefogadas } from './pages/orokbefogadas/orokbefogadas';
import { Adomanyok } from './pages/adomanyok/adomanyok';
import { Bejelentkezes } from './pages/bejelentkezes/bejelentkezes';

export const routes: Routes = [
    {path: '', redirectTo: 'fooldal', pathMatch: 'full'},
    {path: 'fooldal', component: Fooldal},
    {path: 'allatok', component: Allatok},
    {path: 'orokbefogadas', component: Orokbefogadas},
    {path: 'adomanyok', component: Adomanyok},
    {path: 'bejelentkezes', component: Bejelentkezes},
    {path: '**', redirectTo: 'fooldal'}
];
