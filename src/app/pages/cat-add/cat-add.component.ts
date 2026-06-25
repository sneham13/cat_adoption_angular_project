import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CatService } from '../../service/cat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cat-add',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cat-add.component.html',
  styleUrl: './cat-add.component.css',
})
export class CatAddComponent {
  catObj = {
    name: '',
    breed: '',
    age: '',
    color: '',
    status: 'Available',
    image_url: '',
  };
  constructor(
    private router: Router,
    private service: CatService,
  ) {}

  saveCat(){
    this.service.addCat(this.catObj).subscribe(()=>{
      this.router.navigateByUrl('/cats');
    });
  }
}
