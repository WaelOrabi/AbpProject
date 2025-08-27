import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';

@Directive({
  selector: '[appUnlessHasTodos]',
})
export class UnlessHasTodosDirective {
  private hasView = false;

  private tpl: TemplateRef<any> = inject(TemplateRef);
  private vcr = inject(ViewContainerRef);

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
