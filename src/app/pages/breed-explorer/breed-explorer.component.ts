import { HttpClient } from '@angular/common/http';
import {
  Component,
  computed,
  OnInit,
  signal,
  AfterViewInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-breed-explorer',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  templateUrl: './breed-explorer.component.html',
  styleUrl: './breed-explorer.component.css',
})
export class BreedExplorerComponent implements OnInit, AfterViewInit {
  breeds = signal<any[]>([]);
  searchTerm = signal('');
  loading = signal(true);

  @ViewChild('searchInput') searchInput!: ElementRef;

  ngAfterViewInit() {
    this.searchInput.nativeElement.focus();
  }
  filteredBreeds = computed(() =>
    this.breeds().filter(
      (breed: any) =>
        breed.breed.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
        breed.country.toLowerCase().includes(this.searchTerm().toLowerCase()),
    ),
  );

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get('https://catfact.ninja/breeds?limit=100').subscribe((res) => {
      this.breeds.set((res as any).data);
      this.loading.set(false);
    });
  }

  onSearch(value: string) {
    this.searchTerm.set(value);
  }
}
