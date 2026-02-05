import { JobRole, Replica } from '../types';

export const jobRoles: JobRole[] = [
  {
    id: 'bdr',
    title: 'Business Development Representative',
    description: 'Drive growth through outbound sales and lead generation',
    icon: '📈',
  },
  {
    id: 'social-media',
    title: 'Social Media Manager',
    description: 'Create and manage engaging social media content',
    icon: '📱',
  },
  {
    id: 'office-manager',
    title: 'Office Manager',
    description: 'Oversee daily operations and office administration',
    icon: '🏢',
  },
  {
    id: 'hr-rep',
    title: 'Human Resources Representative',
    description: 'Support employee relations and HR processes',
    icon: '👥',
  },
];

export const replicas: Replica[] = [
  {
    id: 'james',
    name: 'James',
    replicaId: 'r92debe21318',
    videoUrl: '/replicas/james.mp4',
  },
  {
    id: 'gloria',
    name: 'Gloria',
    replicaId: 'r4317e64d25a',
    videoUrl: '/replicas/gloria.mp4',
  },
  {
    id: 'charlie',
    name: 'Charlie',
    replicaId: 'rf4703150052',
    videoUrl: '/replicas/charlie.mp4',
  },
  {
    id: 'ruby',
    name: 'Ruby',
    replicaId: 're3a705cf66a',
    videoUrl: '/replicas/ruby.mp4',
  },
];
