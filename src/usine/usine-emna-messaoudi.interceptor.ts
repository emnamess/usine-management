import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Usine } from './usine.entity';

@Injectable()
export class UsineStatusNomPrenomInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next
      .handle()
      .pipe(
        map((data: Usine | Usine[]) => {
          if (Array.isArray(data)) {
            return data.map((usine: Usine) => {
              if (usine.statut) {
                return usine; 
              } else {
                return { nom: usine.nom }; 
              }
            });
          } else {
            if (data.statut) {
              return data;
            } else {
              return { nom: data.nom };
            }
          }
        }),
      );
  }
}
