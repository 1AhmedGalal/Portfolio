import { Injectable, signal } from '@angular/core';

export interface Education {
  Faculty: string;
  University: string;
  GPA: string;
  Graduation: string;
  TA_Invitation: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string;
}

export interface Achievement {
  title: string;
  year: string;
  details?: string;
}

export interface Project {
  name: string;
  stack: string[];
  desc: string;
  url: string;
}

export interface PortfolioData {
  education: Education;
  experience: Experience[];
  achievements: Achievement[];
  projects: Project[];
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Real Data
  public readonly data: PortfolioData = {
    education: {
      Faculty: 'Faculty of Computer & Information Sciences',
      University: 'Ain Shams University',
      GPA: '3.8',
      Graduation: 'July 2025',
      TA_Invitation: 'Got invited to be a Teaching Assistant (TA)'
    },
    experience: [
      {
        role: 'Full Stack Developer',
        company: 'BonianTech',
        period: 'Aug 2025 — Present',
        details: `• BonianTech is an IT solutions provider serving Egypt and KSA.
\n• Maintained and enhanced legacy applications by fixing defects, developing new features, and modernizing them through framework and technology upgrades.
\n• Refactored a critical competition scoring module, reducing load time from 5 minutes to 1 second (99.67% improvement) by eliminating N+1 queries and optimizing database indexes.
\n• Implemented the Tus protocol to support resumable, chunked video uploads, improving reliability for large file transfers.
\n• Revitalized the content management system by enabling runtime compilation for Razor Pages, allowing code and style updates without requiring application downtime.`      },
      {
        role: 'Full Stack Developer (Part-Time)',
        company: 'Egyptian Engineers Syndicate',
        period: 'Oct 2025 — Jan 2026',
        details: `• Unified disparate legacy subsystems (ASP.NET MVC and Web Forms) into a single centralized platform.
\n• Refactored monolithic codebases into a scalable N-layered architecture.
\n• Modernized legacy Web Forms by rebuilding the frontend with Angular and the backend with .NET Web APIs.
\n• Consolidated isolated databases to eliminate data redundancy, improve consistency, and remove synchronization issues caused by maintaining duplicate data across separate databases.
\n• Documented technical migration procedures for database consolidation and codebase refactoring to reduce future technical debt.`      }
    ],
    achievements: [
      {
        title: 'The 2023 ICPC ECPC Qualifications Collegiate Programming Contest Day 6',
        year: '2023',
        details: 'Managed to get 9th place in ASU-FCIS standings (15th in the entire standings out of 224).'
      }
    ],
    projects: [
      {
        name: 'GEMS (Gym Exercise Monitoring System)',
        stack: ['.NET C#', 'Flask (Python)', 'MediaPipe', 'PyTorch / Keras', 'JavaScript', 'Groq API (LLaMA3)'],
        desc: 'Browser-based fitness assistant helping users exercise safely using a webcam. Uses MediaPipe for pose estimation, LSTM deep learning models to classify exercises (97.57% accuracy), and GRUs for repetition counting and form correction. Integrated LLaMA3 (via Groq API) as an AI coach for historical stats-based tip generation. Supports user history logs.',
        url: 'https://www.youtube.com/watch?v=DDTzKsheceo'
      },
      {
        name: 'Mini-Udemy',
        stack: ['.NET Core', 'Entity Framework Core', 'SQL Server', 'Swagger', 'xUnit', 'FakeItEasy'],
        desc: 'Robust, modular monolith e-learning platform simulating Udemy core functionalities. Supports course creation/management, payment gateways, review systems, advanced searching, and comprehensive admin panels.',
        url: 'https://github.com/1AhmedGalal/Mini-Udemy'
      },
      {
        name: 'ECommerce API',
        stack: ['ASP.NET', 'C#', 'SQL Server'],
        desc: 'Web-based API providing core e-commerce functionalities, including user account management, product catalogs, and order checkout. Features secure JWT user authentication with role-based access control.',
        url: 'https://github.com/1AhmedGalal/E-Commerce-API'
      },
      {
        name: 'AskHub',
        stack: ['ASP.NET MVC', 'C#'],
        desc: 'Web application inspired by Ask.fm allowing anonymous question prompts, social answers, user following, and profile customization. Built using SOLID principles and the Repository pattern.',
        url: 'https://github.com/1AhmedGalal/AskHub'
      },
      {
        name: 'Food Ordering System (Mini Talabat)',
        stack: ['Java', 'Console App', 'File I/O'],
        desc: 'Console-based ordering system management. Allows restaurant registrations, onsite/online store branch creation, food/offers updates, user orders reviews and coupon applications. Saves all session states to files.',
        url: 'https://github.com/1AhmedGalal/Food_Ordering_System'
      },
      {
        name: 'City Map and Shortest Path Analyzer',
        stack: ['C++', 'Qt', 'Graph Theory', 'Algorithms'],
        desc: 'Data Structures graph application allowing node/edge (city/road) updates. Renders visual map representations using DFS/BFS, Kruskal/Prim algorithms for MST, and Dijkstra for shortest paths. Features Qt GUI.',
        url: 'https://github.com/1AhmedGalal/Mini_Map_System'
      },
      {
        name: 'Animal Shelter System',
        stack: ['C++', 'Console App', 'Structured Programming'],
        desc: 'Console shelter manager allowing users to report homeless animals, request adoptions, and make donations. Features admin moderation, message logs, credit card validations, and password strength checks against 10,000 weak hashes using binary search.',
        url: 'https://github.com/1AhmedGalal/Animal_Shelter_System'
      }
    ]
  };

  public readonly filenames = {
    education: 'Education.json',
    experience: 'Experience.json',
    achievements: 'Achievements.json',
    projects: 'Projects.json'
  };

  // State Signals
  public readonly activeView = signal<'button' | 'terminal'>('button');
  public readonly modalOpen = signal<boolean>(false);
  public readonly selectedCategory = signal<'education' | 'experience' | 'achievements' | 'projects' | null>(null);
  public readonly prettyMode = signal<boolean>(false);

  // Status simulation signals
  public readonly statusPending = signal<boolean>(false);
  public readonly statusLabel = signal<string>('200 OK');
  private requestToken = 0;

  public openModal(category: 'education' | 'experience' | 'achievements' | 'projects') {
    this.selectedCategory.set(category);
    this.prettyMode.set(false);
    this.statusPending.set(true);
    this.statusLabel.set('pending...');
    this.modalOpen.set(true);

    this.requestToken++;
    const currentToken = this.requestToken;

    // Simulate random network delay for mock fetch API behavior
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduceMotion ? 0 : 220 + Math.random() * 180;

    setTimeout(() => {
      if (currentToken === this.requestToken) {
        this.statusPending.set(false);
        this.statusLabel.set('200 OK');
      }
    }, delay);
  }

  public closeModal() {
    this.modalOpen.set(false);
    this.selectedCategory.set(null);
  }

  public toggleView(view: 'button' | 'terminal') {
    this.activeView.set(view);
  }
}
