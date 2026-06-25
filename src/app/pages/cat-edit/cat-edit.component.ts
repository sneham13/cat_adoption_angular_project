import { Component, OnInit } from '@angular/core';
import { CatService } from '../../service/cat.service';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cat-edit',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './cat-edit.component.html',
  styleUrl: './cat-edit.component.css'
})
export class CatEditComponent implements OnInit{

  constructor(private service: CatService, private router: Router, private activatedRoute: ActivatedRoute) {

  }


  catObj: any = {};
  id: any;

  ngOnInit() {
   this.id = this.activatedRoute.snapshot.params['id'];

    this.service.getCatById(this.id).subscribe((res:any)=>{
      this.catObj= res[0];
    });
  }


  updateCat(){
    const { id, ...updateData } = this.catObj;
    this.service.updateCat(this.id, updateData).subscribe(()=>{
      this.router.navigateByUrl('/cats');
    })
  }
}
