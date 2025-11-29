// packages/frontend/src/app/core/utils/component-store.ts
import { Injectable, Inject, Optional, inject, DestroyRef } from '@angular/core';
import { BehaviorSubject, Observable, Subject, Subscription } from 'rxjs';
import { distinctUntilChanged, map, shareReplay, takeUntil } from 'rxjs/operators';
import { computed, signal } from '@angular/core';

@Injectable()
export class ComponentStore<T extends object> {
  private readonly stateSubject: BehaviorSubject<T>;
  readonly state$: Observable<T>;

  // Храним состояние также в signal для computed
  private readonly stateSignal = signal<T>({} as T);

  private readonly destroyRef = inject(DestroyRef);
  private readonly destroy$ = new Subject<void>();

  constructor(@Optional() @Inject('INITIAL_STATE') defaultState?: T) {
    if (!defaultState) {
      throw new Error('ComponentStore: initial state must be provided');
    }

    this.stateSubject = new BehaviorSubject<T>(defaultState);
    this.stateSignal.set(defaultState);
    this.state$ = this.stateSubject.asObservable();

    this.state$.subscribe(state => this.stateSignal.set(state));

    // Автоматическая отписка при уничтожении компонента/сервиса
    this.destroyRef.onDestroy(() => {
      this.destroy$.next();
      this.destroy$.complete();
      this.stateSubject.complete();
    });
  }

  readonly select = <R>(
    projector: (state: NoInfer<T>) => R
  ): Observable<R> => {
    return this.state$.pipe(
      map(projector),
      distinctUntilChanged(),
      shareReplay({ refCount: true, bufferSize: 1 })
    );
  };

  readonly selectSignal = <R>(
    projector: (state: NoInfer<T>) => R
  ) => {
    return computed(() => projector(this.stateSignal()));
  };

  readonly setState = (stateOrUpdater: T | ((state: T) => T)): void => {
    const newState = typeof stateOrUpdater === 'function'
      ? (stateOrUpdater as (state: T) => T)(this.stateSubject.getValue())
      : stateOrUpdater;
    this.stateSubject.next(newState);
    this.stateSignal.set(newState);
  };

  readonly patchState = (partialStateOrUpdater: Partial<T> | ((state: T) => Partial<T>)): void => {
    const currentState = this.stateSubject.getValue();
    const partialState = typeof partialStateOrUpdater === 'function'
      ? partialStateOrUpdater(currentState)
      : partialStateOrUpdater;

    const newState = {
      ...currentState,
      ...partialState
    };

    this.stateSubject.next(newState);
    this.stateSignal.set(newState);
  };

  readonly updater = <U extends unknown[]>(
    updaterFn: (state: T, ...args: U) => T
  ) => {
    return (...args: U): void => {
      this.setState(state => updaterFn(state, ...args));
    };
  };

  readonly effect = <U extends unknown[]>(
    generator: (origin$: Observable<U>) => Observable<unknown>
  ) => {
    return (...args: U): Subscription => {
      // Автоматическая отписка при destroy
      const subscription = generator(this as any)
        .pipe(takeUntil(this.destroy$))
        .subscribe();

      return subscription;
    };
  };

  readonly get = (): T => {
    return this.stateSubject.getValue();
  };

}
