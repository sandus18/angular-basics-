
import { NgClass } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  imports: [NgClass],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  isActive: boolean = false
  technologies: string[] = [
    "HTML",
    "CSS",
    "Bootstrap",
    "Figma",
    "Jaascript",
    "React",
    "NodeJS",
    "MongoDB",
    "Express",
    "Angular"
  ]
  toggleActive() {
    this.isActive = !this.isActive
  }
}
