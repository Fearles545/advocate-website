import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
} from '@angular/core';

/**
 * Marks each `.blog-table` inside the host with `is-scrollable` while its
 * table is wider than the wrapper, so CSS can tell the reader to swipe it.
 * Re-checks when the host's HTML is replaced and when a table or its
 * wrapper changes size. Runs in the browser only.
 */
@Directive({
  selector: '[appScrollableTables]',
})
export class ScrollableTablesDirective {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const sizes = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const wrapper = (entry.target as HTMLElement).closest<HTMLElement>(
            '.blog-table'
          );
          if (wrapper) this.mark(wrapper);
        }
      });
      const watchTables = () => {
        sizes.disconnect();
        this.host.nativeElement
          .querySelectorAll<HTMLElement>('.blog-table, .blog-table > table')
          .forEach((element) => sizes.observe(element));
      };
      const content = new MutationObserver(watchTables);
      content.observe(this.host.nativeElement, { childList: true });
      watchTables();
      this.destroyRef.onDestroy(() => {
        content.disconnect();
        sizes.disconnect();
      });
    });
  }

  private mark(wrapper: HTMLElement) {
    wrapper.classList.toggle(
      'is-scrollable',
      wrapper.scrollWidth > wrapper.clientWidth + 1
    );
  }
}
