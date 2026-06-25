import { Component, computed, effect, OnInit, signal, ChangeDetectionStrategy  } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CatService } from '../../service/cat.service';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-cats',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent],
  templateUrl: './cats.component.html',
  styleUrl: './cats.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush 

})
export class CatsComponent implements OnInit {
  //cats: any[] = [];

  cats = signal<any[]>([]);

  availableCount = computed(
    () => this.cats().filter((c) => c.status === 'Available').length,
  );
  pendingCount = computed(
    () => this.cats().filter((c) => c.status === 'Pending').length,
  );
  adoptedCount = computed(
    () => this.cats().filter((c) => c.status === 'Adopted').length,
  );

  constructor(
    private service: CatService,
    private router: Router,
  ) {
    effect(() => {
      console.log('Available cats:', this.availableCount());
    });
  }

  ngOnInit() {
    this.service.getAllCats().subscribe((res: any) => {
      console.log(res);
      this.cats.set(res);
    });
  }

  deleteCat(id: number) {
    this.service.deleteCat(id).subscribe(() => {
      this.cats.set(this.cats().filter((c) => c.id !== id));
    });
  }
}
