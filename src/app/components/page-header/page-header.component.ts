import { Component, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.css'
})
export class PageHeaderComponent {


  @Input() title:string=''


  ngOnChanges(changes: SimpleChanges) {
    console.log('title changed:', changes);
  }
}
