import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-experience',
    templateUrl: './experience.component.html',
    styleUrls: ['./experience.component.scss'],
    standalone: false
})
export class ExperienceComponent implements OnInit {
  HideDC = false;
  HideGTL= false;
  HideSBS = false;
  HideZerone = false;

  constructor() { }

  ngOnInit(): void {
  }


}
