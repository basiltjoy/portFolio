import { Component, signal } from '@angular/core';

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  alt: string;
  verifyUrl?: string;
}

@Component({
    selector: 'app-certification',
    templateUrl: './certification.component.html',
    styleUrls: ['./certification.component.scss'],
    standalone: false
})
export class CertificationComponent {
    selectedCert = signal<Certification | null>(null);
    
    certifications: Certification[] = [
    {
      title: '1 Million Prompters – Certificate of Completion',
      issuer: 'Dubai Future Foundation',
      date: 'Issued on Dec 2026',
      description:
        'Successfully completed the One Million Prompters initiative, launched by His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum, Crown Prince of Dubai. Focuses on developing prompt engineering skills for AI systems.',
      image: 'assets/images/certificates/1million_prompters_Dubai.png',
      alt: '1 Million Prompters Certificate',
    },
    {
        title: 'Angular (Intermediate)',
        issuer: 'HackerRank',
        date: 'Issued on Dec 2026',
        description:
            'Passed the HackerRank skill certification test for Angular (Intermediate) (Certificate ID: E39BAC1A0A3F).',
        image: 'assets/images/certificates/HackerRank_Angular_Intermediate.png',
        alt: 'HackerRank Angular (Intermediate) Certificate',
    },
    {
        title: 'Frontend Developer (React)',
        issuer: 'HackerRank',
        date: 'Issued on Dec 2026',
        description:
            'Passed the HackerRank role certification test for Frontend Developer (React) (Certificate ID: 38282F81DEB8).',
        image: 'assets/images/certificates/HackerRank_Frontend_React.png', 
        alt: 'HackerRank Frontend Developer (React) Certificate',
    },
    {
        title: 'Software Engineer',
        issuer: 'HackerRank',
        date: 'Issued on Dec 2026',
        description:
            'Passed the HackerRank role certification test for Software Engineer (Certificate ID: C244E08D4C95).',
        image: 'assets/images/certificates/HackerRank_Software_Engineer.png',
        alt: 'HackerRank Software Engineer Certificate',
    },
    {
        title: 'AI Tools & Claude Workshop',
        issuer: 'be10x',
        date: 'Issued on Nov 2026',
        description:
            'Completed the AI Tools & Claude Workshop, covering practical workflows to create presentations, analyze data, and code and debug using AI tools.',
        image: 'assets/images/certificates/be10x_AI_Tools_Claude.png',
        alt: 'be10x AI Tools & Claude Workshop Certificate',
    },
    {
        title: 'AI Fluency: Framework & Foundations',
        issuer: 'Anthropic',
        date: 'Issued on April 2026',
        description:
            'Completed the AI Fluency: Framework & Foundations course by Anthropic in collaboration with University College Cork (UCC), Ringling College of Art + Design, the Higher Education Authority (HEA), and the National Forum for the Enhancement of Teaching and Learning in Higher Education.',
        image: 'assets/images/certificates/AI_Fluency_Anthropic.png',
        alt: 'AI Fluency: Framework & Foundations Certificate',
    },
    {
        title: 'Getting Started with AWS',
        issuer: 'Simplilearn SkillUP',
        date: 'Issued on Jan 2026',
        description:
            'Completed the Getting Started with AWS online course (Certificate code: 9665618).',
        image: 'assets/images/certificates/Simplilearn_AWS.png',
        alt: 'Getting Started with AWS Certificate',
    },
    {
        title: 'JavaScript (Basic)',
        issuer: 'HackerRank',
        date: 'Issued on Dec 2025',
        description:
            'Passed the HackerRank skill certification test for JavaScript (Basic) (Certificate ID: 6153BC908643).',
        image: 'assets/images/certificates/HackerRank_JavaScript_Basic.png',
        alt: 'HackerRank JavaScript (Basic) Certificate',
    },
    {
        title: 'Getting Started with Full Stack Java Development',
        issuer: 'Simplilearn SkillUP',
        date: 'Issued on Dec 2025',
        description:
            'Completed the Getting Started with Full Stack Java Development online course (Certificate code: 9523408).',
        image: 'assets/images/certificates/Simplilearn_FullStack_Java.png',
        alt: 'Getting Started with Full Stack Java Development Certificate',
    },
    {
        title: 'Getting Python Interview Ready',
        issuer: 'Simplilearn SkillUP',
        date: 'Issued on Dec 2025',
        description:
            'Completed the Getting Python Interview Ready online course in collaboration with TrainWithShubham (Certificate code: 9580984).',
        image: 'assets/images/certificates/Simplilearn_Python_Interview.png',
        alt: 'Getting Python Interview Ready Certificate',
    },
    {
        title: 'Angular (Basic)',
        issuer: 'HackerRank',
        date: 'Issued on Dec 2025',
        description:
            'Passed the HackerRank skill certification test for Angular (Basic) (Certificate ID: 3F8D60EC1198).',
        image: 'assets/images/certificates/HackerRank_Angular_Basic.png', 
        alt: 'HackerRank Angular (Basic) Certificate',
    },
    {
      title: 'Docker For Developers',
      issuer: 'LinkedIn Learning',
      date: 'Issued on April 2024',
      description:
        'Introduces Docker fundamentals for developers through practical, easy-to-understand workflows.',
      image: 'assets/images/certificates/Docker_For_Developers.jpg',
      alt: 'Docker For Developers Certificate',
    },
    {
      title: 'Node.js Essential Training: Web Servers, Tests and Deployment',
      issuer: 'LinkedIn Learning',
      date: 'Issued on April 2024',
      description:
        'Introduction to web application development using JavaScript and the Node.js runtime environment.',
      image: 'assets/images/certificates/Node.js_Essential_Training_WebServers.jpg',
      alt: 'Node.js Essential Training Web Servers Certificate',
    },
    {
      title: 'Node.js Essential Training',
      issuer: 'LinkedIn Learning',
      date: 'Issued on April 2024',
      description:
        'Comprehensive path from Node.js fundamentals to building scalable backend applications.',
      image: 'assets/images/certificates/Node.js_Essential_Training.jpg',
      alt: 'Node.js Essential Training Certificate',
    },
    {
      title: 'Angular – The Complete Guide (2024 Edition)',
      issuer: 'Udemy',
      date: 'Issued on March 2024',
      description:
        'Develop comprehensive and reactive Angular applications including NgRx, RxJS, and Angular Material.',
      image: 'assets/images/certificates/Angular_Udemy.jpg',
      alt: 'Angular The Complete Guide Certificate',
    },
    {
      title: 'Learning NgRx',
      issuer: 'LinkedIn Learning',
      date: 'Issued on March 2024',
      description:
        'Covers Observables and key RxJS topics including Subscriptions, Observers, Operators, and Subjects.',
      image: 'assets/images/certificates/Learning_NgRx.jpg',
      alt: 'Learning NgRx Certificate',
    },
    {
      title: 'SQL Practice: Intermediate Queries',
      issuer: 'LinkedIn Learning',
      date: 'Issued on Feb 2024',
      description:
        'Designed to improve SQL skills and take full command of intermediate querying techniques.',
      image: 'assets/images/certificates/SQL_Practice.jpg',
      alt: 'SQL Practice Intermediate Queries Certificate',
    },
  ];


  openPreview(cert: Certification): void {
    debugger;
    this.selectedCert.set(cert);
    document.body.style.overflow = 'hidden';
  }

  closePreview(): void {
    this.selectedCert.set(null);
    document.body.style.overflow = '';
  }

}
