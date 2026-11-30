import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { map } from 'rxjs/operators';

import { Observable } from '@librairies/rxjs/internal/Observable';

import { DataService } from '../../shared/services/data.service';
import { StoreService } from '../../shared/services/store.service';

@Component({
  selector: 'cs-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  homeContent?: Observable<SafeHtml>;

  constructor(
    private dataService: DataService,
    public store: StoreService,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.homeContent = this.dataService.getHomePage().pipe(
      map((html) => this.sanitizer.bypassSecurityTrustHtml(html))
    );
  }
}
