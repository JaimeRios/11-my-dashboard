import { Component, signal } from '@angular/core';
import { Title } from "@shared/title/title";

type Grade = 'A'|'B'|'F';

@Component({
  selector: 'app-control-flow',
  imports: [Title],
  templateUrl: './control-flow.html',
})
export class ControlFlow {

  public showContent = signal(false);
  public grade = signal<Grade>('F');
  public frameworks = signal(['Angular','Vue', 'Svelte','Qwik','React']);
  public frameworks2 = signal([]);

  public toggleContext(){
    this.showContent.update( v => !v);
  }
}
