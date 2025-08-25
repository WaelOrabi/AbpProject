import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appUnlessHasTodos]',
  standalone: true
})
export class UnlessHasTodosDirective {
  private hasView = false;

  constructor(private tpl: TemplateRef<any>, private vcr: ViewContainerRef) {}

  @Input('appUnlessHasTodos') set count(count: number | null | undefined) {
    const shouldShow = !count || count === 0;
    if (shouldShow && !this.hasView) {
      this.vcr.clear();
      this.vcr.createEmbeddedView(this.tpl);
      this.hasView = true;
    } else if (!shouldShow && this.hasView) {
      this.vcr.clear();
      this.hasView = false;
    }
  }
}
