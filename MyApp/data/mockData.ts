/**
 * Mock data for LEGEDE app
 */

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  isOnline: boolean;
  followers: number;
  following: number;
  posts: number;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  type: 'still' | 'animation' | 'contracte';
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isBookmarked: boolean;
  timeAgo: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  user: User;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export interface Story {
  id: string;
  user: User;
  hasNew: boolean;
}

export const currentUser: User = {
  id: 'me',
  name: 'You',
  username: '@legede_user',
  avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=CurrentUser&backgroundColor=0FA958',
  bio: 'Building the future with LEGEDE 🌿',
  isOnline: true,
  followers: 1243,
  following: 567,
  posts: 89,
};

export const users: User[] = [
  {
    id: '1',
    name: 'Amara Osei',
    username: '@amara_o',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Amara&backgroundColor=b6e3f4',
    bio: 'Digital creator & storyteller 🎨',
    isOnline: true,
    followers: 5420,
    following: 312,
    posts: 234,
  },
  {
    id: '2',
    name: 'Kodjo Mensah',
    username: '@kodjo_m',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Kodjo&backgroundColor=ffd5dc',
    bio: 'Tech enthusiast | Music lover 🎧',
    isOnline: false,
    followers: 8901,
    following: 456,
    posts: 567,
  },
  {
    id: '3',
    name: 'Nia Adjei',
    username: '@nia_adj',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Nia&backgroundColor=c0aede',
    bio: 'Photographer | Nature lover 📸',
    isOnline: true,
    followers: 12300,
    following: 890,
    posts: 345,
  },
  {
    id: '4',
    name: 'Kwame Asante',
    username: '@kwame_a',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Kwame&backgroundColor=d1f4d9',
    bio: 'Entrepreneur & Visionary 🚀',
    isOnline: true,
    followers: 23400,
    following: 678,
    posts: 890,
  },
  {
    id: '5',
    name: 'Efua Mensah',
    username: '@efua_m',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Efua&backgroundColor=ffdf99',
    bio: 'Fashion designer | Creative soul ✨',
    isOnline: false,
    followers: 6780,
    following: 234,
    posts: 456,
  },
  {
    id: '6',
    name: 'Yaw Boateng',
    username: '@yaw_b',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Yaw&backgroundColor=a3e4d7',
    bio: 'Software dev | Open source advocate 💻',
    isOnline: true,
    followers: 3450,
    following: 189,
    posts: 123,
  },
];

export const posts: Post[] = [
  {
    id: 'p1',
    user: users[0],
    content: 'Just launched my new art collection! Each piece tells a story of resilience and growth. What do you think? 🎨✨ #Art #DigitalCreator',
    image: 'https://picsum.photos/seed/art1/600/400',
    type: 'still',
    likes: 234,
    comments: 45,
    shares: 12,
    isLiked: false,
    isBookmarked: false,
    timeAgo: '2h ago',
  },
  {
    id: 'p2',
    user: users[3],
    content: 'The future belongs to those who believe in the beauty of their dreams. Keep pushing forward! 💪🌟 #Motivation #Growth',
    type: 'still',
    likes: 1089,
    comments: 134,
    shares: 89,
    isLiked: true,
    isBookmarked: true,
    timeAgo: '4h ago',
  },
  {
    id: 'p3',
    user: users[2],
    content: 'Golden hour at the coast never disappoints 🌅📸 Sometimes you just need to stop and appreciate the beauty around you.',
    image: 'https://picsum.photos/seed/nature1/600/500',
    type: 'still',
    likes: 567,
    comments: 78,
    shares: 34,
    isLiked: false,
    isBookmarked: false,
    timeAgo: '6h ago',
  },
  {
    id: 'p4',
    user: users[1],
    content: 'New beat drops this Friday! Been working on this one for months. Stay tuned 🎵🔥 #Music #NewRelease',
    image: 'https://picsum.photos/seed/music1/600/400',
    type: 'animation',
    likes: 890,
    comments: 167,
    shares: 56,
    isLiked: true,
    isBookmarked: false,
    timeAgo: '8h ago',
  },
  {
    id: 'p5',
    user: users[4],
    content: 'My latest fashion collection is inspired by traditional African patterns mixed with modern minimalism. Every stitch tells a story 🧵✨',
    image: 'https://picsum.photos/seed/fashion1/600/450',
    type: 'contracte',
    likes: 432,
    comments: 89,
    shares: 23,
    isLiked: false,
    isBookmarked: true,
    timeAgo: '12h ago',
  },
  {
    id: 'p6',
    user: users[5],
    content: 'Just open-sourced my new React Native component library! Built with performance in mind. Check it out on GitHub 🚀💻 #OpenSource #ReactNative',
    type: 'still',
    likes: 678,
    comments: 234,
    shares: 145,
    isLiked: false,
    isBookmarked: false,
    timeAgo: '1d ago',
  },
];

export const stories: Story[] = [
  { id: 's0', user: currentUser, hasNew: false },
  { id: 's1', user: users[0], hasNew: true },
  { id: 's2', user: users[3], hasNew: true },
  { id: 's3', user: users[2], hasNew: true },
  { id: 's4', user: users[1], hasNew: false },
  { id: 's5', user: users[4], hasNew: true },
  { id: 's6', user: users[5], hasNew: false },
];

export const conversations: Conversation[] = [
  {
    id: 'c1',
    user: users[0],
    lastMessage: 'Love your latest post! Can we collaborate? 🎨',
    lastMessageTime: '2m ago',
    unreadCount: 3,
    messages: [
      { id: 'm1', text: 'Hey! How are you?', sender: 'other', timestamp: '10:00 AM', read: true },
      { id: 'm2', text: 'I\'m good! Working on new content', sender: 'me', timestamp: '10:05 AM', read: true },
      { id: 'm3', text: 'That sounds amazing! Would love to see it', sender: 'other', timestamp: '10:10 AM', read: true },
      { id: 'm4', text: 'I\'ll share a preview soon 😊', sender: 'me', timestamp: '10:15 AM', read: true },
      { id: 'm5', text: 'Can\'t wait!', sender: 'other', timestamp: '10:20 AM', read: true },
      { id: 'm6', text: 'Love your latest post! Can we collaborate? 🎨', sender: 'other', timestamp: '10:30 AM', read: false },
    ],
  },
  {
    id: 'c2',
    user: users[3],
    lastMessage: 'Let\'s meet tomorrow to discuss the project 🚀',
    lastMessageTime: '15m ago',
    unreadCount: 1,
    messages: [
      { id: 'm7', text: 'Hey Kwame! Got your message about the project', sender: 'me', timestamp: '9:00 AM', read: true },
      { id: 'm8', text: 'Yes! I think we should build something great together', sender: 'other', timestamp: '9:05 AM', read: true },
      { id: 'm9', text: 'I have some ideas I want to run by you', sender: 'me', timestamp: '9:10 AM', read: true },
      { id: 'm10', text: 'Let\'s meet tomorrow to discuss the project 🚀', sender: 'other', timestamp: '9:15 AM', read: false },
    ],
  },
  {
    id: 'c3',
    user: users[2],
    lastMessage: 'The photos turned out incredible! 📸',
    lastMessageTime: '1h ago',
    unreadCount: 0,
    messages: [
      { id: 'm11', text: 'Hey Nia! Did you finish editing the photos?', sender: 'me', timestamp: '8:00 AM', read: true },
      { id: 'm12', text: 'Almost done! Just the final touches', sender: 'other', timestamp: '8:30 AM', read: true },
      { id: 'm13', text: 'The photos turned out incredible! 📸', sender: 'other', timestamp: '9:00 AM', read: true },
    ],
  },
  {
    id: 'c4',
    user: users[1],
    lastMessage: 'Check out this new track I just produced 🎧',
    lastMessageTime: '3h ago',
    unreadCount: 0,
    messages: [
      { id: 'm14', text: 'Yo! New music coming soon', sender: 'other', timestamp: '6:00 AM', read: true },
      { id: 'm15', text: 'Can\'t wait to hear it!', sender: 'me', timestamp: '6:05 AM', read: true },
      { id: 'm16', text: 'Check out this new track I just produced 🎧', sender: 'other', timestamp: '6:10 AM', read: true },
    ],
  },
  {
    id: 'c5',
    user: users[4],
    lastMessage: 'Thanks for the feedback on my designs! 🙏',
    lastMessageTime: '5h ago',
    unreadCount: 0,
    messages: [
      { id: 'm17', text: 'Your new collection is fire! 🔥', sender: 'me', timestamp: '4:00 AM', read: true },
      { id: 'm18', text: 'Thanks for the feedback on my designs! 🙏', sender: 'other', timestamp: '4:05 AM', read: true },
    ],
  },
];

export const comments = [
  { id: 'cm1', user: users[1], text: 'This is incredible! 🔥', timeAgo: '1h ago', likes: 12 },
  { id: 'cm2', user: users[2], text: 'Love this so much! Keep creating ✨', timeAgo: '2h ago', likes: 8 },
  { id: 'cm3', user: users[5], text: 'Amazing work as always!', timeAgo: '3h ago', likes: 5 },
  { id: 'cm4', user: users[4], text: 'Absolutely stunning! The colors are perfect 🎨', timeAgo: '4h ago', likes: 15 },
  { id: 'cm5', user: users[3], text: 'Inspiring! Can\'t wait to see more', timeAgo: '5h ago', likes: 20 },
];
