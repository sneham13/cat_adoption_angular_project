import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  fact = signal('');
  http = inject(HttpClient);

  getRandomCatFact(){
      this.http.get('https://catfact.ninja/fact').subscribe(
      (res)=>{
        this.fact.set((res as any).fact);
      }
    );
    }

  ngOnInit() {
    this.getRandomCatFact();
    
  }
}
