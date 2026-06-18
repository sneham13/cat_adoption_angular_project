import { Component, inject, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { DeleteButtonComponent } from '../../components/delete-button/delete-button.component';

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, DeleteButtonComponent],
  templateUrl: './announcements.component.html',
  styleUrl: './announcements.component.css'
})
export class AnnouncementsComponent implements OnInit{

  postObj=inject(PostService);


  posts: any[]=[];


  ngOnInit() {
      this.postObj.getAll().subscribe((res)=>{
        this.posts=res.posts;
      }); 

  }

  deletePost(id:number){
    this.postObj.delete(id).subscribe(()=>{
        this.posts=this.posts.filter(p=> p.id!==id)
      });
  }
  
}
