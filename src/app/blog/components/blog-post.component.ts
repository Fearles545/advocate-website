import { Component, computed, inject, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { finalize, map, of } from 'rxjs';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BlogIframeComponent } from './blog-iframe.component';
import { Blog, blogs } from '../blog-posts';
import { HttpClient } from '@angular/common/http';
import { AsyncPipe, DatePipe } from '@angular/common';
import { SpinnerComponent } from '@core/components/spinner/spinner.component';
import { DomSanitizer } from '@angular/platform-browser';
import { MatMenuModule } from '@angular/material/menu';
import { SocialShareComponent } from './social-share/social-share.component';
import { RelatedArticlesComponent } from './related-articles/related-articles.component';
import { BlogLinksComponent } from './blog-links/blog-links.component';
import { BlogFaqComponent } from './blog-faq/blog-faq.component';
import { keepAmountsTogether } from './keep-amounts-together';
import { ScrollableTablesDirective } from './scrollable-tables.directive';
import { getCategoryDisplayLabel } from '../blog-categories';
import { BlogPaginationService } from '../services/blog-pagination.service';
import {
  CategoryLink,
  CategoryLinksComponent,
} from '@shared/components/category-links';
import {
  pickPrevNextItems,
  PrevNextNavigatorComponent,
} from '@shared/components/prev-next-navigator';

@Component({
  selector: 'app-blog-post',
  imports: [
    AsyncPipe,
    DatePipe,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    BlogIframeComponent,
    SpinnerComponent,
    SocialShareComponent,
    CategoryLinksComponent,
    PrevNextNavigatorComponent,
    RelatedArticlesComponent,
    BlogLinksComponent,
    BlogFaqComponent,
    ScrollableTablesDirective,
  ],
  templateUrl: './blog-post.component.html',
  styleUrl: './blog-post.component.css',
})
export class BlogPostComponent {
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private blogPaginationService = inject(BlogPaginationService);

  slug = input.required<string>();
  blog = input.required<Blog>();

  isLoading = signal(true);

  categoryLinks = computed<CategoryLink[]>(() =>
    (this.blog().categories ?? []).map((category) => ({
      label: getCategoryDisplayLabel(category),
      url: this.blogPaginationService.categoryLink(category),
    }))
  );

  navigation = computed(() =>
    pickPrevNextItems(
      blogs,
      this.blog().slug,
      this.blogPaginationService.selectedCategory(),
      (blog) => ['/blog', blog.slug]
    )
  );

  blogHtml = computed(() =>
    this.blog() ? this.getPost(this.blog()?.slug!) : of('')
  );

  footerCard = computed(() =>
    this.blog() ? this.getPost('footer-card') : of('')
  );

  getPost(slug: string) {
    return this.http
      .get(`posts/${slug}.html`, {
        responseType: 'text',
      })
      .pipe(
        map((html) =>
          this.sanitizer.bypassSecurityTrustHtml(keepAmountsTogether(html))
        ),
        finalize(() => this.isLoading.set(false))
      );
  }
}
