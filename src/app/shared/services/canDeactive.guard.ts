import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from "@angular/router";
import { ICanDeactivate } from "../models/IcanDeactivate";
import { Observable } from "rxjs";

@Injectable({
    providedIn : 'root'
})
export class CanDeactivateGuard implements CanDeactivate<ICanDeactivate> {
    canDeactivate(component: ICanDeactivate, currentRoute: ActivatedRouteSnapshot, currentState: RouterStateSnapshot, nextState?: RouterStateSnapshot):
     Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
        
        return component.canDeactivate()
    }
}