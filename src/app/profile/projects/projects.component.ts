import { Component, computed, signal } from '@angular/core';

export type ProjectCategory = 'All' | 'Angular' | 'Full-Stack' | 'JavaScript';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  details: string;
  stack: string[];
  thumbnail?: string;
  videoSrc?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  note?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  standalone: false,
})
export class ProjectsComponent {
  readonly activeCategory = signal<ProjectCategory>('All');
  readonly selectedProject = signal<ProjectItem | null>(null);

  readonly categories: ProjectCategory[] = ['All', 'Full-Stack', 'Angular', 'JavaScript'];
  readonly projects: ProjectItem[] = [
    {
      id: 'mediclinic',
      title: 'Mediclinic Dashboard',
      category: 'Angular',
      summary: 'Interactive healthcare analytics dashboard with data tables and visual charts.',
      details:
        'Built using @swimlane/ngx-datatable for interactive data tables, Bootstrap 5 for a responsive UI, and Chart.js for data visualizations.',
      stack: ['Angular', 'ngx-datatable', 'Chart.js', 'Bootstrap 5'],
      thumbnail: 'https://tse1.mm.bing.net/th?id=OIP.C2XOAsLswOoWpKmwzWjh5AHaEc&pid=Api&P=0&h=180',
      liveUrl: 'https://basiltjoy.github.io/MediClinic_Dashboard/',
      liveLabel: 'Live Demo',
      repoUrl: 'https://github.com/basiltjoy/MediClinic_Dashboard/',
    },
    {
      id: 'chatbot',
      title: 'AI ChatBot (Gemini API)',
      category: 'Angular',
      summary: 'Conversational AI assistant built with Angular 15 and the Gemini API.',
      details:
        'A chatbot demo built with Angular 15, leveraging the Gemini API to provide intelligent responses to user queries.',
      stack: ['Angular 15', 'Gemini API', 'TypeScript'],
      videoSrc: 'assets/chatBot_video.mp4',
      repoUrl: 'https://github.com/basiltjoy/ChatBot.git',
      note: 'A working demo video is included since hosting the full API-backed code directly on GitHub Pages has limitations.',
    },
    {
      id: 'todo',
      title: 'To-Do App',
      category: 'Angular',
      summary: 'Lightweight task tracker to add, manage, and remove daily tasks.',
      details:
        'Application built to keep track of tasks that need to be done, allowing users to add new items and remove them once completed.',
      stack: ['Angular', 'TypeScript', 'Bootstrap'],
      thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0nOf8qSK9p1Eqjl1QNmvibzrzvZ4UujhVnQ&s',
      liveUrl: 'https://basiltjoy.github.io/TodoApp/',
      liveLabel: 'Live Demo',
      repoUrl: 'https://github.com/basiltjoy/TodoApp',
    },
    {
      id: 'weather',
      title: 'Weather App',
      category: 'JavaScript',
      summary: 'Real-time weather lookup using the OpenWeatherMap API.',
      details:
        'Utilizes the OpenWeatherMap API to fetch and display current weather details for any searched location.',
      stack: ['JavaScript', 'OpenWeatherMap API', 'HTML/CSS'],
      liveUrl: 'https://basiltjoy.github.io/Weather/',
      liveLabel: 'Live Demo',
      repoUrl: 'https://github.com/basiltjoy/Weather.git',
    },

  ];

  readonly filteredProjects = computed(() => {
    const category = this.activeCategory();
    if (category === 'All') {
      return this.projects;
    }
    return this.projects.filter((p) => p.category === category);
  });

  hasProjects(category: ProjectCategory): boolean {
    if (category === 'All') {
      return this.projects.length > 0;
    }
    return this.projects.some((p) => p.category === category);
  }

  setCategory(category: ProjectCategory): void {
    if (!this.hasProjects(category)) {
      return;
    }
    this.activeCategory.set(category);
  }

  openDetails(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeDetails(): void {
    this.selectedProject.set(null);
  }
}