import { Component } from '@angular/core';

export interface SkillGroup {
  category: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  standalone: false,
})
export class SkillsComponent {
  readonly skillGroups: SkillGroup[] = [
    {
      category: 'Frontend Engineering',
      items: [
        'Angular (v7–v21)',
        'Angular Signals',
        'RxJS',
        'TypeScript',
        'JavaScript (ES6+)',
        'React',
        'HTML5 & CSS3 / SCSS',
        'PrimeNG',
        'DevExtreme',
        'Ng-Zorro Ant Design',
        'Angular Material',
        'Bootstrap',
      ],
    },
    {
      category: 'Backend & APIs',
      items: [
        'Python (FastAPI, Django)',
        'ASP.NET Core',
        'C#',
        'Node.js (Express)',
        'RESTful APIs',
        'SQLAlchemy & Alembic',
        'JWT / HttpOnly Auth',
      ],
    },
    {
      category: 'Databases',
      items: [
        'Microsoft SQL Server',
        'PostgreSQL',
        'MySQL',
        'SQL Stored Procedures',
      ],
    },
    {
      category: 'DevOps, Tools & Analytics',
      items: [
        'Git & GitLab',
        'GitHub Actions CI/CD',
        'Azure DevOps',
        'Docker',
        'Power BI',
        'MS Office Tools',
        'Agile / Scrum',
      ],
    },
  ];
}