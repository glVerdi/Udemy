import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'statusClass'
})
export class StatusClassPipes implements PipeTransform {
  transform(status: number): string { /* O status vai ser do tipo number e o pipe retornará uma string */
    const obj: any = {
      1: 'active',
      2: 'partial',
      3: 'blocked'
    }
    return obj [status]
  }
}
