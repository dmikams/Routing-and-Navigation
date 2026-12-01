import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  // @if
  showProjects = true;

  // @for: projects from the user's CV and development work.
  projects = [
    { name: 'Envision Philippines Website', tech: 'Vue.js, JavaScript, UI/UX Design' },
    { name: 'Chicken Joo Website', tech: 'Frontend Development, UI/UX Design' },
    { name: 'HAUCREDIT', tech: 'PHP, MySQL, Frontend Development' },
    { name: 'Clinic Digitalization System', tech: 'Vue 3, Vite, Tailwind CSS' },
  ];

  // @switch
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'HTML5', level: 'Advanced' },
    { tool: 'CSS3', level: 'Advanced' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'Vue.js', level: 'Beginner' },
    { tool: 'React.js', level: 'Intermediate' },
    { tool: 'PHP', level: 'Intermediate' },
    { tool: 'MySQL', level: 'Beginner' },
    { tool: 'Figma', level: 'Intermediate' },
    { tool: 'Git', level: 'Intermediate' },
    { tool: 'GitHub', level: 'Intermediate' },
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter((item) => item.level === this.selectedLevel);
  }
}
