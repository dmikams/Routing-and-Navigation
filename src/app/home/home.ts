import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // The Home page owns the CV data and passes it to the child components.
  fullName = 'Dannah Mikayla M. Sanchez';
  location = 'City of San Fernando, Pampanga';
  email = 'dmsanchez.acads@gmail.com';
  phone = '09XX XXX XXXX';

  profile = `Third-year BS Information Technology student majoring in Web Development with hands-on experience in frontend development, UI/UX design, and full-stack web technologies. Skilled in building responsive, user-centered interfaces using Vue.js, React.js, JavaScript, HTML, CSS, and Tailwind CSS. Experienced in using AI-assisted development tools alongside traditional coding practices to support software development workflows. Combines technical expertise with leadership and project coordination experience through university organizations. Seeking an internship in frontend development or UI/UX design to create intuitive digital experiences, strengthen technical skills, and contribute to meaningful software solutions.`;

  skills = [
    'JavaScript (ES6+)',
    'PHP',
    'HTML5',
    'CSS3',
    'Vue.js',
    'React.js',
    'Node.js',
    'Express.js',
    'Tailwind CSS',
    'Vite',
    'TypeScript',
    'Angular',
  ];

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

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
