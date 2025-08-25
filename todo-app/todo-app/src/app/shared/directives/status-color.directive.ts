import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appStatusColor]',
  standalone: true
})
export class StatusColorDirective implements OnChanges {
  @Input('appStatusColor') priority: 'low' | 'medium' | 'high' | undefined;
  @Input() completed = false;

  constructor(private el: ElementRef<HTMLElement>, private r: Renderer2) {}

  ngOnChanges(changes: SimpleChanges): void {
    const el = this.el.nativeElement;
    this.r.setStyle(el, 'color', null);
    this.r.setStyle(el, 'opacity', null);

    if (this.completed) {
      this.r.setStyle(el, 'opacity', '0.7');
    }

    switch (this.priority) {
      case 'high':
        this.r.setStyle(el, 'color', '#b00020');
        break;
      case 'low':
        this.r.setStyle(el, 'color', '#0b7a00');
        break;
      default:

        break;
    }
  }
}
