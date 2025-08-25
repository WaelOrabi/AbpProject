import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
  standalone: true
})
export class AutofocusDirective implements AfterViewInit {
  constructor(private el: ElementRef<HTMLInputElement | HTMLTextAreaElement>) {}
  ngAfterViewInit(): void {
    queueMicrotask(() => this.el.nativeElement?.focus());
  }
}
