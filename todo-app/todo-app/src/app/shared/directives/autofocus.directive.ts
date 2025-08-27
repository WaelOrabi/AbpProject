import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
})
export class AutofocusDirective implements AfterViewInit {
  private el: ElementRef<HTMLInputElement | HTMLTextAreaElement> = inject(ElementRef);
  ngAfterViewInit(): void {
    queueMicrotask(() => this.el.nativeElement?.focus());
  }
}
