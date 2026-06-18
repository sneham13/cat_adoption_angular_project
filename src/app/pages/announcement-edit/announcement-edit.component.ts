import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-announcement-edit',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent],
  templateUrl: './announcement-edit.component.html',
  styleUrl: './announcement-edit.component.css',
})
export class AnnouncementEditComponent implements OnInit {
  constructor(
    private service: PostService,
    private route: Router,
    private activeRoute: ActivatedRoute,
  ) {}

  postObj: any = { title: '', body: '' };
  id: any;


  ngOnInit() {
const id = Number(this.activeRoute.snapshot.params['id']);

    this.id = id;

    this.service.getById(id).subscribe((res) => {
      this.postObj = res;
    });

  }

    updatePost(){
    this.service.update(this.id, this.postObj).subscribe(()=>{
      this.route.navigateByUrl('/announcements');
    });
  }
}
