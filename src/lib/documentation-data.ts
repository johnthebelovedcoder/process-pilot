// Let's create a minimal version of this file to fix the issue
export interface Document {
  id: string
  title: string
  content: string
  description: string
  category: string
  type: 'prd' | 'frd' | 'brd' | 'api' | 'guide'
  author: {
    name: string
    avatar: string
    role: string
  }
  status: 'published' | 'draft' | 'review' | 'archived'
  version: string
  created: string
  updated: string
  readTime: number
  tags: string[]
  starred: boolean
  bookmarked: boolean
  views: number
  likes: number
  comments: any[]
  toc: any[]
  contributors: any[]
  relatedDocs: any[]
}

export const documents: Record<string, Document> = {
  'proc-001': {
    id: 'proc-001',
    title: 'Employee Recruitment Process',
    description: 'Complete process documentation for recruiting new employees',
    content: '# Employee Recruitment Process',
    category: 'HR',
    type: 'guide',
    author: {
      name: 'HR Manager',
      avatar: '/avatars/hr.jpg',
      role: 'HR Manager'
    },
    status: 'published',
    version: '1.0.0',
    created: '2023-01-15',
    updated: '2023-06-20',
    readTime: 8,
    tags: ['HR', 'Recruitment', 'Onboarding'],
    starred: true,
    bookmarked: false,
    views: 124,
    likes: 15,
    comments: [],
    toc: [],
    contributors: [],
    relatedDocs: []
  }
};

export function getAllDocuments() {
  return Object.values(documents);
}

export function getDocument(id: string) {
  return documents[id];
}

export function getDocumentById(id: string) {
  return documents[id];
}