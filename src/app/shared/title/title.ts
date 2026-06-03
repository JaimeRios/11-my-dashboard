import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [],
  templateUrl: './title.html',
})
export class Title {
  title = input.required<string>();

  //withShadow = input(false,{transform:booleanAttribute });

}
