
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;


  projects = [
    {
      name: 'Library Management System',
      technologies: 'Java',
      description: 'A management system for handling library operations.'
    },
    {
      name: 'Immunitrack',
      technologies: 'HTML, CSS, JavaScript',
      description: 'A project developed using basic web development technologies.'
    },
    {
      name: 'Dine and Seek',
      technologies: 'JavaScript, Node.js, Express.js, MongoDB',
      description: 'A restaurant management project with database operations and restaurant information.'
    },
    {
      name: 'A Day with the Foxes 2027',
      technologies: 'Node.js, Express.js, JavaScript',
      description: 'A web-based project developed using Node.js, Express.js, and JavaScript.'
    }
  ];


  proficiencies: Proficiency[] = [
    { tool: 'HTML and CSS', level: 'Intermediate' },
    { tool: 'JavaScript and TypeScript', level: 'Intermediate' },
    { tool: 'Angular', level: 'Beginner' },
    { tool: 'Node.js and Express.js', level: 'Intermediate' },
    { tool: 'MongoDB', level: 'Intermediate' },
    { tool: 'Visual Studio Code', level: 'Advanced' }
  ];

  selectedLevel = 'All';

  levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }

    return this.proficiencies.filter(
      (item) => item.level === this.selectedLevel
    );
  }
}
