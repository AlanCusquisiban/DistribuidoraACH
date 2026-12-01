import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authservice } from '../services/authservice';

export const rolguard: CanActivateFn = (route) => {
    const authservice = inject(Authservice);
    const router = inject(Router);
    let rol = authservice.obtenerRol();
    let token = authservice.obtenerToken();

    if (rol == "" || token == null) {
        return router.createUrlTree(["/login"]);
    }

    let roles = route.data["roles"];
    if (roles != null && !roles.includes(rol)) {
        return router.createUrlTree(["/inicio"]);
    }
    return true;
};