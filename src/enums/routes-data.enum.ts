import { RouteData } from "../interfaces/routes.interface";

export enum AppRoutes {
    HOME = "",
    ERROR = "error",
    OPERATEUR = "operateur",
    FORFAITINTERNET = "ForfaitInternet",
    FORFAITMOBILE = "ForfaitMobile",
    FOURNISSEUR ="Fournisseur",
    FORFAITELECTRICITE = "ForfaitElectricite",
    FORFAITGAZ = "ForfaitGaz",


}

export const RoutesData: RouteData[] = [
    {
        routeLinkText: "Home",
        routeURLName: AppRoutes.HOME,
        isVisible: true,
    },


    {
        routeLinkText: "Operateur",
        routeURLName: AppRoutes.OPERATEUR,
        isVisible: true,
    },

     {
        routeLinkText: "Fournisseur",
        routeURLName: AppRoutes.FOURNISSEUR,
        isVisible: true,
    },

    {
        routeLinkText: "ForfaitInternet",
        routeURLName: AppRoutes.FORFAITINTERNET,
        isVisible: true,
    },

    {
        routeLinkText: "ForfaitMobile",
        routeURLName: AppRoutes.FORFAITMOBILE,
        isVisible: true,
    },

    {
        routeLinkText: "ForfaitElectricite",
        routeURLName: AppRoutes.FORFAITELECTRICITE,
        isVisible: true,
    },
    {
        routeLinkText: "ForfaitGaz",
        routeURLName: AppRoutes.FORFAITGAZ,
        isVisible: true,
    },

    {
        routeLinkText: "Error",
        routeURLName: AppRoutes.ERROR,
        isVisible: false,
    },

 

]