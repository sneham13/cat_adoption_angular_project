import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { AdoptionRequestService } from '../../service/adoption-request.service';
import { CommonModule } from '@angular/common';
import { CatService } from '../../service/cat.service';

@Component({
  selector: 'app-adoption-requests',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, CommonModule],
  templateUrl: './adoption-requests.component.html',
  styleUrl: './adoption-requests.component.css',
})
export class AdoptionRequestsComponent implements OnInit {
  requests: any[] = [];
  constructor(
    private service: AdoptionRequestService,
    private catService: CatService,
  ) {}

  ngOnInit() {
    this.service.getAllRequests().subscribe((res: any) => {
      this.requests = res;
      console.log(this.requests);
    });
  }

  approveRequest(id: number) {
    this.service.updateRequestStatus(id, 'Approved').subscribe(() => {
      const req = this.requests.find((r) => r.id === id);
      if (req) {
        req.message = 'Approved';
        this.catService
          .updateCat(req.cat_id, {
            status: 'Adopted',
            adopted_by: req.applicant_name,
          })
          .subscribe();
      }
    });
  }

  rejectRequest(id: number) {
    this.service.updateRequestStatus(id, 'Rejected').subscribe(() => {
      const req = this.requests.find((r) => r.id === id);

      if (req) req.message = 'Rejected';
    });
  }
}
