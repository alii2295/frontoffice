import { Routes } from '@angular/router';
import { AppRoutes } from '../enums/routes-data.enum';
import { HomeComponent } from './pages/home/home.component';
import { ErrorComponent } from './pages/error/error.component';
import { ListOperateurComponent } from './components/operateur/list-operateur/list-operateur.component';
import { AddForfaitInternetComponent } from './components/Forfaitinternet/add-forfait-internet/add-forfait-internet.component';
import { ListForfaitInternetComponent } from './components/Forfaitinternet/list-forfait-internet/list-forfait-internet.component';
import { ListForfaitMobileComponent } from './components/Forfaitmobile/list-forfait-mobile/list-forfait-mobile.component';
import { ListForfaitElectriciteComponent } from './components/ForfaitElectricite/list-forfait-electricite/list-forfait-electricite.component';
import { ListForfaitGazComponent } from './components/ForfaitGaz/list-forfait-gaz/list-forfait-gaz.component';
import { ListFournisseurComponent } from './components/Fournisseur/list-fournisseur/list-fournisseur.component';

export const routes: Routes = [
    {
        path: AppRoutes.HOME,
        component: HomeComponent,
        title: `FRONTOFFICE`,
    },
    
    { path: AppRoutes.OPERATEUR, component: ListOperateurComponent },
    { path: AppRoutes.FORFAITINTERNET, component: ListForfaitInternetComponent },
    { path: AppRoutes.FORFAITMOBILE, component: ListForfaitMobileComponent },
    { path: AppRoutes.FOURNISSEUR, component: ListFournisseurComponent },
    { path: AppRoutes.FORFAITELECTRICITE, component: ListForfaitElectriciteComponent },
    { path: AppRoutes.FORFAITGAZ, component: ListForfaitGazComponent },
    {
        path: "**",
        redirectTo: AppRoutes.ERROR,
    },

    {
        path: AppRoutes.ERROR,
        component: ErrorComponent,
        title: `Error |`,
    },

];
