import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-announcement-add',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './announcement-add.component.html',
  styleUrl: './announcement-add.component.css'
})
export class AnnouncementAddComponent {

  constructor(private router:Router, private service: PostService){

  }

  postObj:any={title:'', body:'', userId:5};


  savePost(){
    this.service.add(this.postObj).subscribe(()=>{
      this.router.navigateByUrl("/announcements");
    });
  }
}
