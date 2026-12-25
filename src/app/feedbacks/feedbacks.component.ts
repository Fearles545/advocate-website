import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  PLATFORM_ID,
  signal,
  viewChildren,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { feedbacks, Feedback } from './feedbacks.data';
// import { CtaOutlineButtonComponent } from '@shared/components/cta-outline-button';

@Component({
  selector: 'app-feedbacks',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './feedbacks.component.html',
  styleUrl: './feedbacks.component.css',
  imports: [MatIcon],
})
export class FeedbacksComponent {
  private readonly injector = inject(Injector);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly cards =
    viewChildren<ElementRef<HTMLElement>>('feedbackCard');

  feedbacks: Feedback[] = [...feedbacks].reverse();

  /**
   * How many cards are shown. The rest stay in the DOM, hidden by CSS, so the
   * prerendered page carries the text of every review for search engines.
   */
  readonly visibleCount = signal(this.batchSize());

  showMore(): void {
    const firstNewIndex = this.visibleCount();
    this.visibleCount.set(
      Math.min(firstNewIndex + this.batchSize(), this.feedbacks.length)
    );

    // Keyboard and screen-reader users continue from the first new review
    afterNextRender(
      () =>
        this.cards()[firstNewIndex]?.nativeElement.focus({
          preventScroll: true,
        }),
      { injector: this.injector }
    );
  }

  /** 10 where the grid has two columns, 5 where it has one. */
  private batchSize(): number {
    return this.isBrowser && window.matchMedia('(min-width: 1024px)').matches
      ? 10
      : 5;
  }
}
