import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appResaltar]',
  standalone: true
})
export class ResaltarDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.addClass(this.el.nativeElement, 'shadow');
    this.renderer.removeClass(this.el.nativeElement, 'shadow-sm');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-5px)');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.3s ease');
    this.renderer.removeClass(this.el.nativeElement, 'border-opacity-25');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.addClass(this.el.nativeElement, 'shadow-sm');
    this.renderer.removeClass(this.el.nativeElement, 'shadow');
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0)');
    this.renderer.addClass(this.el.nativeElement, 'border-opacity-25');
  }
}
