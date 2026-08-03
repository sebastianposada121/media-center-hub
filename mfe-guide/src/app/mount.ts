import {
  ApplicationRef,
  createComponent,
  type ComponentRef,
} from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';

let appRef: ApplicationRef | null = null;
let componentRef: ComponentRef<AppComponent> | null = null;

export async function mount(container: HTMLElement, props: Record<string, unknown> = {}) {
  if (appRef) return;

  const ref = await createApplication({
    providers: [],
  });

  componentRef = createComponent(AppComponent, {
    environmentInjector: ref.injector,
  });

  container.appendChild(componentRef.location.nativeElement);
  ref.attachView(componentRef.hostView);
  componentRef.changeDetectorRef.detectChanges();
  appRef = ref;
}

export function unmount() {
  if (componentRef) {
    componentRef.destroy();
    componentRef = null;
  }
  if (appRef) {
    appRef.destroy();
    appRef = null;
  }
}
