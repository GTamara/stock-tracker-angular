import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';

interface State {

}

const defaultState: State = {};

@Injectable({
  providedIn: 'root',
})
export class DashboardStoreService extends ComponentStore<any> {

}
