import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const customInterceptor: HttpInterceptorFn = (req, next) => {
const router = inject(Router);
  if(req.url.includes('supabase.co')){
    return next(req);
  }
  const myToken = localStorage.getItem('angular17token');

  const cloneRequest =  req.clone({
    setHeaders:{
      Authorization: `Bearer ${myToken}`
    }
  });
  return next(cloneRequest).pipe(catchError(
    (error: { status: number; })=>{
      if(error.status===401){
        localStorage.removeItem('angular17token');
        router.navigateByUrl('/login');
      }
      return throwError(()=> error);
    }
  ));
};
