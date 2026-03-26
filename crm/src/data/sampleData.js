export const contacts = [
  { id: 1, name: 'Sarah Mitchell', email: 'sarah@techcorp.io', company: 'TechCorp Inc.', role: 'CEO', status: 'Active', value: '$12,400', avatar: 'SM', color: '#6366F1', lastContact: '2 hours ago', deals: 3 },
  { id: 2, name: 'James Okonkwo', email: 'james@nexuslab.com', company: 'Nexus Labs', role: 'CTO', status: 'Active', value: '$8,900', avatar: 'JO', color: '#0EA5E9', lastContact: '1 day ago', deals: 2 },
  { id: 3, name: 'Priya Sharma', email: 'priya@cloudvault.co', company: 'CloudVault', role: 'VP Sales', status: 'Prospect', value: '$23,100', avatar: 'PS', color: '#10B981', lastContact: '3 days ago', deals: 1 },
  { id: 4, name: 'Lucas Mendes', email: 'lucas@synthetica.ai', company: 'Synthetica AI', role: 'Director', status: 'Active', value: '$5,600', avatar: 'LM', color: '#F59E0B', lastContact: '5 days ago', deals: 4 },
  { id: 5, name: 'Emma Larsson', email: 'emma@nordic.se', company: 'Nordic Systems', role: 'CFO', status: 'Inactive', value: '$3,200', avatar: 'EL', color: '#EC4899', lastContact: '2 weeks ago', deals: 1 },
  { id: 6, name: 'David Park', email: 'david@fusionworks.kr', company: 'FusionWorks', role: 'COO', status: 'Active', value: '$18,750', avatar: 'DP', color: '#8B5CF6', lastContact: '1 hour ago', deals: 5 },
  { id: 7, name: 'Amina Diallo', email: 'amina@saheltech.ng', company: 'SahelTech', role: 'Founder', status: 'Prospect', value: '$31,000', avatar: 'AD', color: '#14B8A6', lastContact: '4 days ago', deals: 2 },
  { id: 8, name: 'Niko Virtanen', email: 'niko@polardev.fi', company: 'PolarDev', role: 'Head of Eng', status: 'Active', value: '$9,400', avatar: 'NV', color: '#F97316', lastContact: '6 hours ago', deals: 3 },
];

export const deals = [
  {
    stage: 'Lead',
    color: '#64748B',
    bgColor: '#F1F5F9',
    items: [
      { id: 1, title: 'Enterprise License', company: 'Synthetica AI', value: '$24,000', contact: 'Lucas Mendes', avatar: 'LM', avatarColor: '#F59E0B', days: 2, priority: 'High' },
      { id: 2, title: 'API Integration', company: 'PolarDev', value: '$6,500', contact: 'Niko Virtanen', avatar: 'NV', avatarColor: '#F97316', days: 5, priority: 'Medium' },
    ]
  },
  {
    stage: 'Qualified',
    color: '#0EA5E9',
    bgColor: '#F0F9FF',
    items: [
      { id: 3, title: 'Platform Upgrade', company: 'TechCorp Inc.', value: '$12,400', contact: 'Sarah Mitchell', avatar: 'SM', avatarColor: '#6366F1', days: 8, priority: 'High' },
      { id: 4, title: 'Data Analytics Suite', company: 'SahelTech', value: '$31,000', contact: 'Amina Diallo', avatar: 'AD', avatarColor: '#14B8A6', days: 3, priority: 'High' },
    ]
  },
  {
    stage: 'Proposal',
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    items: [
      { id: 5, title: 'Cloud Migration', company: 'CloudVault', value: '$23,100', contact: 'Priya Sharma', avatar: 'PS', avatarColor: '#10B981', days: 12, priority: 'Medium' },
    ]
  },
  {
    stage: 'Negotiation',
    color: '#F59E0B',
    bgColor: '#FFFBEB',
    items: [
      { id: 6, title: 'Security Audit Package', company: 'FusionWorks', value: '$18,750', contact: 'David Park', avatar: 'DP', avatarColor: '#8B5CF6', days: 6, priority: 'High' },
      { id: 7, title: 'Team Training', company: 'Nexus Labs', value: '$8,900', contact: 'James Okonkwo', avatar: 'JO', avatarColor: '#0EA5E9', days: 9, priority: 'Low' },
    ]
  },
  {
    stage: 'Closed Won',
    color: '#10B981',
    bgColor: '#F0FDF4',
    items: [
      { id: 8, title: 'Annual SaaS Plan', company: 'Nordic Systems', value: '$3,200', contact: 'Emma Larsson', avatar: 'EL', avatarColor: '#EC4899', days: 30, priority: 'Low' },
    ]
  },
];

export const activities = [
  { id: 1, type: 'call', title: 'Discovery call with Sarah Mitchell', company: 'TechCorp Inc.', time: '10:00 AM', date: 'Today', done: false, priority: 'High' },
  { id: 2, type: 'email', title: 'Send proposal to Amina Diallo', company: 'SahelTech', time: '11:30 AM', date: 'Today', done: false, priority: 'High' },
  { id: 3, type: 'meeting', title: 'Product demo — FusionWorks team', company: 'FusionWorks', time: '2:00 PM', date: 'Today', done: true, priority: 'Medium' },
  { id: 4, type: 'task', title: 'Prepare contract for Cloud Migration deal', company: 'CloudVault', time: '9:00 AM', date: 'Tomorrow', done: false, priority: 'Medium' },
  { id: 5, type: 'call', title: 'Follow-up call with Lucas Mendes', company: 'Synthetica AI', time: '3:30 PM', date: 'Tomorrow', done: false, priority: 'Low' },
  { id: 6, type: 'email', title: 'Send onboarding docs to Nordic Systems', company: 'Nordic Systems', time: '4:00 PM', date: 'Mar 28', done: false, priority: 'Low' },
];

export const stats = [
  { label: 'Total Revenue', value: '$127,450', change: '+18.2%', trend: 'up', icon: 'revenue' },
  { label: 'Active Deals', value: '24', change: '+5 this month', trend: 'up', icon: 'deals' },
  { label: 'New Contacts', value: '143', change: '+12.4%', trend: 'up', icon: 'contacts' },
  { label: 'Win Rate', value: '68%', change: '-2.1%', trend: 'down', icon: 'rate' },
];

export const recentActivity = [
  { id: 1, user: 'Sarah Mitchell', action: 'moved deal to Negotiation', time: '2 min ago', avatar: 'SM', color: '#6366F1' },
  { id: 2, user: 'David Park', action: 'signed Enterprise contract', time: '1 hour ago', avatar: 'DP', color: '#8B5CF6' },
  { id: 3, user: 'Priya Sharma', action: 'requested a new proposal', time: '3 hours ago', avatar: 'PS', color: '#10B981' },
  { id: 4, user: 'James Okonkwo', action: 'opened your email', time: '5 hours ago', avatar: 'JO', color: '#0EA5E9' },
  { id: 5, user: 'Amina Diallo', action: 'scheduled a product demo', time: 'Yesterday', avatar: 'AD', color: '#14B8A6' },
];
