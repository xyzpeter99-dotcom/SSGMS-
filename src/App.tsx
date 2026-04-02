import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Users, UserCircle, LogIn, Search, CheckCircle2, Shield, Layers, Trash2, Edit, Settings, MessageSquare, Send, ArrowLeft, Bell, Paperclip, FileText, Download, Video, Phone, Plus, X, MonitorPlay, ChevronLeft, ChevronRight, Mic, Square, Play, Calendar, Ban, Clock, CalendarDays, Home, Heart } from 'lucide-react';

type ViewState = 'login' | 'profile' | 'courses' | 'matches' | 'lectures' | 'admin' | 'messages' | 'chat' | 'contacts' | 'dm-chat' | 'settings';
type AdminTab = 'overview' | 'users' | 'courses' | 'groups';

export default function App() {
  const [viewHistory, setViewHistory] = useState<ViewState[]>(['login']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const currentView = viewHistory[historyIndex];

  const setCurrentView = (view: ViewState) => {
    if (view === currentView) return;
    const newHistory = viewHistory.slice(0, historyIndex + 1);
    newHistory.push(view);
    setViewHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  };

  const goForward = () => {
    if (historyIndex < viewHistory.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'student' | 'admin' | 'moderator'>('student');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [activeChatGroup, setActiveChatGroup] = useState('Nalikule Science Circle');
  const [newMessage, setNewMessage] = useState('');
  const [myGroups, setMyGroups] = useState<any[]>([
    { id: 1, name: 'Nalikule Science Circle', course: 'EDU111', lastMessage: 'Yes, let\'s meet at the library at 6 PM.', time: '10:05 AM', unread: 2 },
    { id: 3, name: 'Future Chemistry Teachers', course: 'CHE111', lastMessage: 'Can someone share the notes from chapter 3?', time: 'Yesterday', unread: 0 }
  ]);
  const [contacts, setContacts] = useState<any[]>([
    { id: 1, name: 'Grace Phiri', avatar: 'https://picsum.photos/seed/grace/150/150', lastMessage: 'See you tomorrow!', time: '11:30 AM', unread: 1 },
    { id: 2, name: 'John Banda', avatar: 'https://picsum.photos/seed/john/150/150', lastMessage: 'Thanks for the notes.', time: 'Yesterday', unread: 0 },
    { id: 3, name: 'Sarah Mensah', avatar: 'https://picsum.photos/seed/sarah/150/150', lastMessage: 'Are we doing the assignment together?', time: 'Monday', unread: 0 }
  ]);
  const [activeContact, setActiveContact] = useState<any>(null);
  const [dmMessages, setDmMessages] = useState<Record<string, any[]>>({});
  const [groupMessages, setGroupMessages] = useState<Record<string, any[]>>({});
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Student',
    program: 'Bachelor of Education (Science)',
    language: 'Chichewa',
    studyStyle: 'Visual Learner',
    meetingTime: 'Evenings (6PM - 9PM)',
    bio: 'Passionate about science education and collaborative learning. Always looking for study partners to discuss complex topics!',
    avatar: 'https://picsum.photos/seed/alex/150/150'
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Upcoming Meeting', message: 'Nalikule Science Circle meets in 1 hour (6:00 PM)', time: '10 mins ago', read: false },
    { id: 2, title: 'New Group Activity', message: 'John Banda shared a file in Future Chemistry Teachers', time: '2 hours ago', read: true }
  ]);
  const [allGroups, setAllGroups] = useState([
    { id: 1, name: 'Nalikule Science Circle', course: 'EDU111', language: 'Chichewa', studyStyle: 'Visual Learner', meetingTime: 'Evenings (6PM - 9PM)', members: 5 },
    { id: 2, name: 'Hostel A Math Geniuses', course: 'MAT111', language: 'English', studyStyle: 'Practical / Hands-on', meetingTime: 'Afternoons (12PM - 4PM)', members: 3 },
    { id: 3, name: 'Future Chemistry Teachers', course: 'CHE111', language: 'Chichewa', studyStyle: 'Practical / Hands-on', meetingTime: 'Evenings (6PM - 9PM)', members: 8 },
    { id: 4, name: 'Weekend Biology Prep', course: 'BIO111', language: 'Tumbuka', studyStyle: 'Reading / Writing', meetingTime: 'Weekends', members: 4 },
    { id: 5, name: 'EDU112 Discussion Group', course: 'EDU112', language: 'English', studyStyle: 'Auditory Learner', meetingTime: 'Mornings (8AM - 12PM)', members: 6 },
    { id: 6, name: 'Chichewa Structure Masters', course: 'LAN111', language: 'Chichewa', studyStyle: 'Reading / Writing', meetingTime: 'Evenings (6PM - 9PM)', members: 2 },
    { id: 7, name: 'Physics Problem Solvers', course: 'PHY111', language: 'English', studyStyle: 'Visual Learner', meetingTime: 'Evenings (6PM - 9PM)', members: 4 },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroupForm, setNewGroupForm] = useState({ name: '', course: '', language: 'English', studyStyle: 'Visual Learner', meetingTime: 'Evenings (6PM - 9PM)' });
  const [activeCall, setActiveCall] = useState<'none' | 'video' | 'audio'>('none');
  const [showNewDmModal, setShowNewDmModal] = useState(false);
  const [newDmSearch, setNewDmSearch] = useState('');
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({ title: '', date: '', time: '' });
  const [toasts, setToasts] = useState<{ id: number, message: string, type: 'success' | 'error' }[]>([]);
  const recordingIntervalRef = useRef<number | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [groupMessages, dmMessages, currentView]);
  const [allUsers] = useState([
    { id: 1, name: 'Grace Phiri', avatar: 'https://picsum.photos/seed/grace/150/150', program: 'BSc Science' },
    { id: 2, name: 'John Banda', avatar: 'https://picsum.photos/seed/john/150/150', program: 'BSc Mathematics' },
    { id: 3, name: 'Sarah Mensah', avatar: 'https://picsum.photos/seed/sarah/150/150', program: 'BA Education' },
    { id: 4, name: 'David Osei', avatar: 'https://picsum.photos/seed/david/150/150', program: 'BSc Computer Science' },
    { id: 5, name: 'Ama Kyei', avatar: 'https://picsum.photos/seed/ama/150/150', program: 'BSc Physics' }
  ]);

  // Fetch messages from backend
  const fetchMessages = async (target: string, isGroup: boolean) => {
    try {
      const response = await fetch(`/api/messages/${encodeURIComponent(target)}`);
      if (response.ok) {
        const data = await response.json();
        const formattedMessages = data.map((msg: any) => ({
          ...msg,
          isMe: msg.sender_name === userProfile.name,
          sender: msg.sender_name,
          time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          scheduleDetails: msg.schedule_details ? JSON.parse(msg.schedule_details) : null
        }));

        if (isGroup) {
          setGroupMessages(prev => ({ ...prev, [target]: formattedMessages }));
        } else {
          setDmMessages(prev => ({ ...prev, [target]: formattedMessages }));
        }
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  useEffect(() => {
    if (currentView === 'chat' && activeChatGroup) {
      fetchMessages(activeChatGroup, true);
    } else if (currentView === 'dm-chat' && activeContact) {
      fetchMessages(activeContact.name, false);
    }
  }, [currentView, activeChatGroup, activeContact]);

  const saveMessage = async (msgData: any) => {
    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msgData)
      });
    } catch (error) {
      console.error('Failed to save message:', error);
    }
  };

  const handleStartNewDm = (user: any) => {
    const existingContact = contacts.find(c => c.name === user.name);
    if (!existingContact) {
      setContacts([{ ...user, lastMessage: 'Started a new conversation', time: 'Just now', unread: 0 }, ...contacts]);
    }
    setActiveContact(existingContact || user);
    setCurrentView('dm-chat');
    setShowNewDmModal(false);
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newMsg = {
      id: Date.now(),
      sender: userProfile.name,
      text: file.name,
      type: 'file',
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    const dbMsg = {
      sender_name: userProfile.name,
      recipient_name: currentView === 'dm-chat' ? activeContact.name : null,
      group_name: currentView === 'chat' ? activeChatGroup : null,
      text: file.name,
      type: 'file',
      file_size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
    };

    saveMessage(dbMsg);

    if (currentView === 'dm-chat' && activeContact) {
      setDmMessages({
        ...dmMessages,
        [activeContact.name]: [...(dmMessages[activeContact.name] || []), newMsg]
      });

      setContacts(contacts.map(c => 
        c.name === activeContact.name 
          ? { ...c, lastMessage: `Shared a file: ${file.name}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : c
      ));
    } else {
      setGroupMessages({
        ...groupMessages,
        [activeChatGroup]: [...(groupMessages[activeChatGroup] || []), newMsg]
      });

      setMyGroups(myGroups.map(g => 
        g.name === activeChatGroup 
          ? { ...g, lastMessage: `Shared a file: ${file.name}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : g
      ));
    }
    
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      sender: userProfile.name,
      text: newMessage,
      type: 'text',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    saveMessage({
      sender_name: userProfile.name,
      group_name: activeChatGroup,
      text: newMessage,
      type: 'text'
    });
    
    setGroupMessages({
      ...groupMessages,
      [activeChatGroup]: [...(groupMessages[activeChatGroup] || []), newMsg]
    });

    setMyGroups(myGroups.map(g => 
      g.name === activeChatGroup 
        ? { ...g, lastMessage: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        : g
    ));

    setNewMessage('');
    addToast('Message sent');
  };

  const handleSendDmMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeContact || blockedUsers.includes(activeContact.name)) return;
    
    const newMsg = {
      id: Date.now(),
      sender: userProfile.name,
      text: newMessage,
      type: 'text',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    saveMessage({
      sender_name: userProfile.name,
      recipient_name: activeContact.name,
      text: newMessage,
      type: 'text'
    });
    
    setDmMessages({
      ...dmMessages,
      [activeContact.name]: [...(dmMessages[activeContact.name] || []), newMsg]
    });

    setContacts(contacts.map(c => 
      c.name === activeContact.name 
        ? { ...c, lastMessage: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        : c
    ));

    setNewMessage('');
    addToast('Message sent');
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    recordingIntervalRef.current = window.setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
    setIsRecording(false);
    
    const duration = `${Math.floor(recordingTime / 60)}:${(recordingTime % 60).toString().padStart(2, '0')}`;
    const newMsg = {
      id: Date.now(),
      sender: userProfile.name,
      text: `Voice Note (${duration})`,
      type: 'audio',
      duration,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    saveMessage({
      sender_name: userProfile.name,
      recipient_name: currentView === 'dm-chat' ? activeContact.name : null,
      group_name: currentView === 'chat' ? activeChatGroup : null,
      text: `Voice Note (${duration})`,
      type: 'audio',
      duration
    });

    if (currentView === 'dm-chat' && activeContact) {
      if (blockedUsers.includes(activeContact.name)) return;
      setDmMessages({
        ...dmMessages,
        [activeContact.name]: [...(dmMessages[activeContact.name] || []), newMsg]
      });
      setContacts(contacts.map(c => 
        c.name === activeContact.name 
          ? { ...c, lastMessage: 'Voice Note', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : c
      ));
    } else {
      setGroupMessages({
        ...groupMessages,
        [activeChatGroup]: [...(groupMessages[activeChatGroup] || []), newMsg]
      });
      setMyGroups(myGroups.map(g => 
        g.name === activeChatGroup 
          ? { ...g, lastMessage: 'Voice Note', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : g
      ));
    }
    setRecordingTime(0);
  };

  const cancelRecording = () => {
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }
    setIsRecording(false);
    setRecordingTime(0);
  };

  const handleScheduleSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleForm.title || !scheduleForm.date || !scheduleForm.time) return;

    const newMsg = {
      id: Date.now(),
      sender: userProfile.name,
      text: `Scheduled Session: ${scheduleForm.title}`,
      type: 'schedule',
      scheduleDetails: { ...scheduleForm },
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    saveMessage({
      sender_name: userProfile.name,
      recipient_name: currentView === 'dm-chat' ? activeContact.name : null,
      group_name: currentView === 'chat' ? activeChatGroup : null,
      text: `Scheduled Session: ${scheduleForm.title}`,
      type: 'schedule',
      scheduleDetails: scheduleForm
    });

    if (currentView === 'dm-chat' && activeContact) {
      if (blockedUsers.includes(activeContact.name)) return;
      setDmMessages({
        ...dmMessages,
        [activeContact.name]: [...(dmMessages[activeContact.name] || []), newMsg]
      });
      setContacts(contacts.map(c => 
        c.name === activeContact.name 
          ? { ...c, lastMessage: `Scheduled: ${scheduleForm.title}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : c
      ));
    } else {
      setGroupMessages({
        ...groupMessages,
        [activeChatGroup]: [...(groupMessages[activeChatGroup] || []), newMsg]
      });
      setMyGroups(myGroups.map(g => 
        g.name === activeChatGroup 
          ? { ...g, lastMessage: `Scheduled: ${scheduleForm.title}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : g
      ));
    }
    
    setShowScheduleModal(false);
    setScheduleForm({ title: '', date: '', time: '' });
  };

  const handleToggleBlock = (userName: string) => {
    if (blockedUsers.includes(userName)) {
      setBlockedUsers(blockedUsers.filter(u => u !== userName));
    } else {
      setBlockedUsers([...blockedUsers, userName]);
    }
  };

  const handleJoinGroup = (group: any) => {
    if (!myGroups.find(g => g.id === group.id)) {
      setMyGroups([...myGroups, { ...group, lastMessage: 'Welcome to the group!', time: 'Just now', unread: 0 }]);
      
      const systemMsg = {
        sender_name: 'System',
        group_name: group.name,
        text: `You joined ${group.name}`,
        type: 'text'
      };
      saveMessage(systemMsg);

      setGroupMessages({
        ...groupMessages,
        [group.name]: [{ id: Date.now(), sender: 'System', text: `You joined ${group.name}`, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), isMe: false }]
      });
      setNotifications([
        {
          id: Date.now(),
          title: 'Group Joined',
          message: `You successfully joined ${group.name}. Next meeting: ${group.meetingTime}`,
          time: 'Just now',
          read: false
        },
        ...notifications
      ]);
      alert(`Successfully joined ${group.name}!`);
    } else {
      alert(`You are already in ${group.name}`);
    }
  };

  const handleDeleteGroup = (groupId: number) => {
    setAllGroups(allGroups.filter(g => g.id !== groupId));
  };

  const handleDeleteMessage = (msgId: number) => {
    setGroupMessages({
      ...groupMessages,
      [activeChatGroup]: groupMessages[activeChatGroup].filter(m => m.id !== msgId)
    });
  };

  const handleCreateGroup = () => {
    if (!newGroupForm.name || !newGroupForm.course) {
      alert('Please provide a group name and select a course.');
      return;
    }
    const newGroup = {
      id: Date.now(),
      ...newGroupForm,
      members: 1
    };
    setAllGroups([newGroup, ...allGroups]);
    setShowCreateModal(false);
    setNewGroupForm({ name: '', course: '', language: 'English', studyStyle: 'Visual Learner', meetingTime: 'Evenings (6PM - 9PM)' });
    
    // Auto-join the created group
    handleJoinGroup(newGroup);
  };

  const handleLogin = (e: React.FormEvent, role: 'student' | 'admin' | 'moderator' = 'student') => {
    e.preventDefault();
    setIsLoggedIn(true);
    setUserRole(role);
    setCurrentView(role === 'admin' ? 'admin' : 'profile');
  };

  const toggleCourse = (course: string) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter(c => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  return (
    <>
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium flex items-center gap-2 pointer-events-auto ${
                toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <X className="w-5 h-5" />}
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <button 
                  onClick={goBack} 
                  disabled={historyIndex === 0}
                  className={`p-1 rounded-full ${historyIndex === 0 ? 'text-blue-400 cursor-not-allowed' : 'text-white hover:bg-blue-500'}`}
                  title="Go back"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={goForward} 
                  disabled={historyIndex === viewHistory.length - 1}
                  className={`p-1 rounded-full ${historyIndex === viewHistory.length - 1 ? 'text-blue-400 cursor-not-allowed' : 'text-white hover:bg-blue-500'}`}
                  title="Go forward"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
              <div className="flex items-center space-x-2 font-bold text-xl cursor-pointer" onClick={() => isLoggedIn ? setCurrentView('matches') : setCurrentView('login')}>
                <Users className="w-6 h-6" />
                <span>SSGMS</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {isLoggedIn && userRole === 'student' && (
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setCurrentView('profile')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${currentView === 'profile' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    {userProfile.avatar ? (
                      <img src={userProfile.avatar} alt="Profile" className="w-5 h-5 rounded-full object-cover border border-blue-400" referrerPolicy="no-referrer" />
                    ) : (
                      <UserCircle className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">Profile</span>
                  </button>
                  <button 
                    onClick={() => setCurrentView('courses')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${currentView === 'courses' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Courses</span>
                  </button>
                  <button 
                    onClick={() => setCurrentView('matches')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${currentView === 'matches' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    <Search className="w-4 h-4" />
                    <span className="hidden sm:inline">Find Groups</span>
                  </button>
                  <button 
                    onClick={() => setCurrentView('messages')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${['messages', 'chat'].includes(currentView) ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="hidden sm:inline">Groups</span>
                  </button>
                  <button 
                    onClick={() => setCurrentView('contacts')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${['contacts', 'dm-chat'].includes(currentView) ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    <UserCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Direct Messages</span>
                  </button>

                  {/* Notifications Bell */}
                  <div className="relative">
                    <button 
                      onClick={() => setShowNotifications(!showNotifications)}
                      className="flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-500 transition-colors relative"
                    >
                      <Bell className="w-5 h-5" />
                      {notifications.some(n => !n.read) && (
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-blue-600 rounded-full"></span>
                      )}
                    </button>

                    {/* Notifications Dropdown */}
                    {showNotifications && (
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 text-left">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                          <h3 className="font-bold text-gray-900">Notifications</h3>
                          <button 
                            onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}
                            className="text-xs text-blue-600 hover:underline font-medium"
                          >
                            Mark all as read
                          </button>
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                          {notifications.length === 0 ? (
                            <div className="p-6 text-center text-gray-500 text-sm">No notifications</div>
                          ) : (
                            notifications.map(notif => (
                              <div key={notif.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                                <div className="flex justify-between items-start mb-1">
                                  <h4 className={`text-sm font-semibold ${!notif.read ? 'text-gray-900' : 'text-gray-700'}`}>{notif.title}</h4>
                                  <span className="text-[10px] text-gray-400 whitespace-nowrap ml-2">{notif.time}</span>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed">{notif.message}</p>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {isLoggedIn && (userRole === 'admin' || userRole === 'moderator') && (
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setCurrentView('admin')}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${currentView === 'admin' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  >
                    <Shield className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </button>
                </div>
              )}
              <button 
                onClick={() => setCurrentView('lectures')}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium border border-blue-400 ${currentView === 'lectures' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
              >
                <MonitorPlay className="w-4 h-4" />
                <span className="hidden sm:inline">Lectures</span>
              </button>
              {isLoggedIn && (
                <button 
                  onClick={() => setCurrentView('settings')}
                  className={`p-2 rounded-full transition-colors ${currentView === 'settings' ? 'bg-blue-700' : 'hover:bg-blue-500'}`}
                  title="Settings"
                >
                  <Settings className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation for Mobile */}
      {isLoggedIn && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center py-2 px-4 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
          <button 
            onClick={() => setCurrentView('matches')} 
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentView === 'matches' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button 
            onClick={() => setCurrentView('messages')} 
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentView === 'messages' || currentView === 'chat' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-[10px] font-medium">Chats</span>
          </button>
          <button 
            onClick={() => setCurrentView('courses')} 
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentView === 'courses' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <BookOpen className="w-6 h-6" />
            <span className="text-[10px] font-medium">Courses</span>
          </button>
          <button 
            onClick={() => setCurrentView('profile')} 
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${currentView === 'profile' ? 'text-emerald-600' : 'text-gray-400'}`}
          >
            <UserCircle className="w-6 h-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className={`max-w-4xl mx-auto px-4 py-8 ${isLoggedIn ? 'pb-24 md:pb-8' : 'py-8'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Settings View */}
            {currentView === 'settings' && (
        <div className="flex flex-col h-full bg-gray-50">
          <div className="bg-emerald-600 text-white p-4 flex items-center gap-4 sticky top-0 z-10 shadow-md">
            <button onClick={goBack} className="p-1 hover:bg-emerald-700 rounded-full transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold">Settings</h1>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Profile Section */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <UserCircle className="w-5 h-5 text-emerald-600" />
                <h2 className="font-semibold text-gray-800">Account Settings</h2>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center gap-4">
                  <img src={userProfile.avatar} alt="Avatar" className="w-16 h-16 rounded-full border-2 border-emerald-100" />
                  <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Change Photo</button>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={userProfile.name} 
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Program of Study</label>
                  <input 
                    type="text" 
                    value={userProfile.program} 
                    onChange={(e) => setUserProfile({...userProfile, program: e.target.value})}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* App Settings */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <Bell className="w-5 h-5 text-emerald-600" />
                <h2 className="font-semibold text-gray-800">Notifications</h2>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Push Notifications</span>
                  <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Email Alerts</span>
                  <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Database Status */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <Layers className="w-5 h-5 text-emerald-600" />
                <h2 className="font-semibold text-gray-800">System Status</h2>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-700">MySQL Connection</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 uppercase">Active</span>
                </div>
                <p className="mt-3 text-xs text-gray-500 leading-relaxed">
                  Connected to your local laptop via secure tunnel. All study data is being synced in real-time.
                </p>
              </div>
            </div>

            <button 
              onClick={() => setIsLoggedIn(false)}
              className="w-full p-4 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5 rotate-180" />
              Logout from Nalikule Study
            </button>
          </div>
        </div>
      )}

      {/* Login View */}
        {currentView === 'login' && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-center mb-8">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome to SSGMS</h2>
              <p className="text-gray-500 mt-2">Nalikule College of Education Study Portal</p>
            </div>
            <form onSubmit={(e) => handleLogin(e, 'student')} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Email</label>
                <input type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="student@nalikule.ac.mw" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Sign In
              </button>
            </form>
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col space-y-3">
              <button onClick={(e) => handleLogin(e, 'moderator')} className="text-sm text-gray-600 hover:text-blue-600 font-medium border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center w-full">
                <Shield className="w-4 h-4 mr-2" />
                Sign in as Moderator
              </button>
              <button onClick={(e) => handleLogin(e, 'admin')} className="text-sm text-gray-600 hover:text-blue-600 font-medium border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center w-full">
                <Shield className="w-4 h-4 mr-2" />
                Sign in as Administrator
              </button>
            </div>
          </div>
        )}

        {/* Profile View */}
        {currentView === 'profile' && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Student Profile</h2>
            
            <div className="flex items-center space-x-6 mb-8">
              <div className="relative">
                <img src={userProfile.avatar} alt="Profile" className="w-20 h-20 rounded-full object-cover border-4 border-blue-50" referrerPolicy="no-referrer" />
                <button 
                  onClick={() => setUserProfile({...userProfile, avatar: `https://picsum.photos/seed/${Date.now()}/150/150`})}
                  className="absolute bottom-0 right-0 bg-blue-600 text-white p-1.5 rounded-full hover:bg-blue-700 transition-colors border-2 border-white"
                  title="Change Picture"
                >
                  <Edit className="w-3 h-3" />
                </button>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Profile Picture</h3>
                <p className="text-sm text-gray-500">Update your avatar to help group members recognize you.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Bio</label>
                <textarea 
                  value={userProfile.bio} 
                  onChange={e => setUserProfile({...userProfile, bio: e.target.value})} 
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Tell your study groups a little about yourself..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" value={userProfile.name} onChange={e => setUserProfile({...userProfile, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Program of Study</label>
                <select value={userProfile.program} onChange={e => setUserProfile({...userProfile, program: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Bachelor of Education (Science)</option>
                  <option>Bachelor of Education (Language Arts)</option>
                  <option>Bachelor of Education (Social Studies)</option>
                  <option>University Certificate in Education (UCE)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Language</label>
                <select value={userProfile.language} onChange={e => setUserProfile({...userProfile, language: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                  <option>English</option>
                  <option>Chichewa</option>
                  <option>Tumbuka</option>
                  <option>Yao</option>
                  <option>Lomwe</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Study Style</label>
                <select value={userProfile.studyStyle} onChange={e => setUserProfile({...userProfile, studyStyle: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Visual Learner</option>
                  <option>Practical / Hands-on</option>
                  <option>Reading / Writing</option>
                  <option>Auditory Learner</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Meeting Time</label>
                <select value={userProfile.meetingTime} onChange={e => setUserProfile({...userProfile, meetingTime: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Evenings (6PM - 9PM)</option>
                  <option>Afternoons (12PM - 4PM)</option>
                  <option>Mornings (8AM - 12PM)</option>
                  <option>Weekends</option>
                </select>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button onClick={() => setCurrentView('courses')} className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Save & Continue
              </button>
            </div>
          </div>
        )}

        {/* Courses View */}
        {currentView === 'courses' && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Selection</h2>
            <p className="text-gray-500 mb-6 border-b pb-4">Select the courses you need a study group for.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['EDU111: Foundations of Education', 'EDU112: Educational Psychology', 'MAT111: College Algebra', 'BIO111: Introduction to Biology', 'CHE111: General Chemistry', 'PHY111: General Physics', 'LAN111: Chichewa Structure'].map((course) => (
                <div 
                  key={course}
                  onClick={() => toggleCourse(course)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all flex justify-between items-center ${selectedCourses.includes(course) ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                >
                  <span className="font-medium text-gray-800">{course}</span>
                  {selectedCourses.includes(course) && <CheckCircle2 className="w-5 h-5 text-blue-600" />}
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between items-center">
              <span className="text-sm text-gray-500">{selectedCourses.length} courses selected</span>
              <button 
                onClick={() => setCurrentView('matches')} 
                disabled={selectedCourses.length === 0}
                className={`py-2 px-6 rounded-lg transition-colors font-medium ${selectedCourses.length > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Find Matches
              </button>
            </div>
          </div>
        )}

        {/* Matches View */}
        {currentView === 'matches' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Your Study Group Matches</h2>
                <p className="text-gray-500 mt-1">Based on your courses, major, and study style preferences.</p>
              </div>
              <div className="flex items-center space-x-3 w-full md:w-auto">
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold flex items-center whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Algorithm Active
                </div>
                <button 
                  onClick={() => {
                    setNewGroupForm(prev => ({ ...prev, course: selectedCourses[0] || '' }));
                    setShowCreateModal(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center whitespace-nowrap"
                >
                  <Plus className="w-4 h-4 mr-1" /> Create Group
                </button>
              </div>
            </div>

            {selectedCourses.length > 0 && (
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search groups by name or course..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                />
              </div>
            )}

            {selectedCourses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No courses selected</h3>
                <p className="text-gray-500 mt-2 mb-4">Please select courses to find matching study groups.</p>
                <button onClick={() => setCurrentView('courses')} className="text-blue-600 font-medium hover:underline">Go to Course Selection</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {(() => {
                  // Matching Algorithm
                  const matches = allGroups
                    .filter(g => selectedCourses.includes(g.course))
                    .filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()) || g.course.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map(g => {
                      let score = 40; // Base score for matching the course
                      if (g.language === userProfile.language) score += 25; // High priority for language
                      if (g.studyStyle === userProfile.studyStyle) score += 20; // Medium priority for study style
                      if (g.meetingTime === userProfile.meetingTime) score += 15; // Medium priority for meeting time
                      return { ...g, matchScore: score };
                    })
                    .sort((a, b) => b.matchScore - a.matchScore);

                  if (matches.length === 0) {
                    return (
                      <div className="text-center py-8 text-gray-500">
                        No active study groups found for your selected courses. Try selecting different courses or check back later!
                      </div>
                    );
                  }

                  return matches.map((group) => (
                    <div key={group.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full mb-2">{group.course}</span>
                          <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Meets: {group.meetingTime} • Language: {group.language} • Style: {group.studyStyle}
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex items-center space-x-2 mb-1">
                            {(userRole === 'admin' || userRole === 'moderator') && (
                              <button onClick={() => handleDeleteGroup(group.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors" title="Delete Group">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                            <div className={`text-2xl font-bold ${group.matchScore >= 80 ? 'text-green-600' : group.matchScore >= 60 ? 'text-yellow-600' : 'text-orange-500'}`}>
                              {group.matchScore}%
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Match Score</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t pt-4 mt-4">
                        <div className="flex -space-x-2">
                          {Array.from({ length: Math.min(3, group.members) }).map((_, i) => (
                            <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">
                              U{i+1}
                            </div>
                          ))}
                          {group.members > 3 && (
                            <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-500">
                              +{group.members - 3}
                            </div>
                          )}
                        </div>
                        <button 
                          onClick={() => handleJoinGroup(group)}
                          className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 py-1.5 px-4 rounded-lg text-sm font-medium transition-colors"
                        >
                          {myGroups.find(g => g.id === group.id) ? 'Joined' : 'Request to Join'}
                        </button>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}

            {/* Create Group Modal */}
            {showCreateModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                  <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 className="font-bold text-lg text-gray-900">Create New Study Group</h3>
                    <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                      <input type="text" value={newGroupForm.name} onChange={e => setNewGroupForm({...newGroupForm, name: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Weekend Math Wizards" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                      <select value={newGroupForm.course} onChange={e => setNewGroupForm({...newGroupForm, course: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                        {selectedCourses.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                      <select value={newGroupForm.language} onChange={e => setNewGroupForm({...newGroupForm, language: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                        <option>English</option><option>Chichewa</option><option>Tumbuka</option><option>Yao</option><option>Lomwe</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Study Style</label>
                      <select value={newGroupForm.studyStyle} onChange={e => setNewGroupForm({...newGroupForm, studyStyle: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Visual Learner</option><option>Practical / Hands-on</option><option>Reading / Writing</option><option>Auditory Learner</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Time</label>
                      <select value={newGroupForm.meetingTime} onChange={e => setNewGroupForm({...newGroupForm, meetingTime: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Evenings (6PM - 9PM)</option><option>Afternoons (12PM - 4PM)</option><option>Mornings (8AM - 12PM)</option><option>Weekends</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end space-x-3">
                    <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
                    <button onClick={handleCreateGroup} className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg transition-colors">Create Group</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Messages View */}
        {currentView === 'messages' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">My Study Groups</h2>
              <p className="text-gray-500 mt-1">Join the discussion with your group members.</p>
            </div>
            <div className="divide-y divide-gray-100">
              {myGroups.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  You haven't joined any study groups yet. Go to "Find Groups" to join one!
                </div>
              ) : myGroups.map((group, idx) => (
                <div 
                  key={idx} 
                  onClick={() => { setActiveChatGroup(group.name); setCurrentView('chat'); }}
                  className="p-4 hover:bg-blue-50 cursor-pointer transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                      {group.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{group.name}</h3>
                      <p className="text-sm text-gray-500 truncate max-w-xs">{group.lastMessage}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 mb-1">{group.time}</div>
                    {group.unread > 0 && (
                      <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">{group.unread}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contacts View */}
        {currentView === 'contacts' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Direct Messages</h2>
                <p className="text-gray-500 mt-1">Chat privately with other students.</p>
              </div>
              <button 
                onClick={() => setShowNewDmModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center"
              >
                <Plus className="w-4 h-4 mr-1" />
                New Message
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {contacts.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  You don't have any direct messages yet.
                </div>
              ) : contacts.map((contact, idx) => (
                <div 
                  key={idx} 
                  onClick={() => { setActiveContact(contact); setCurrentView('dm-chat'); }}
                  className="p-4 hover:bg-blue-50 cursor-pointer transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{contact.name}</h3>
                      <p className="text-sm text-gray-500 truncate max-w-xs">{contact.lastMessage}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 mb-1">{contact.time}</div>
                    {contact.unread > 0 && (
                      <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">{contact.unread}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* New DM Modal */}
            {showNewDmModal && (
              <div className="absolute inset-0 bg-white z-10 flex flex-col">
                <div className="p-4 border-b border-gray-100 flex items-center">
                  <button 
                    onClick={() => setShowNewDmModal(false)}
                    className="p-2 mr-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h3 className="text-lg font-bold text-gray-900">New Message</h3>
                </div>
                <div className="p-4 border-b border-gray-100">
                  <div className="relative">
                    <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search students..." 
                      value={newDmSearch}
                      onChange={(e) => setNewDmSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2">
                  {allUsers.filter(u => u.name.toLowerCase().includes(newDmSearch.toLowerCase())).map(user => (
                    <div 
                      key={user.id}
                      onClick={() => handleStartNewDm(user)}
                      className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                    >
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <div className="font-medium text-gray-900">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.program}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* DM Chat View */}
        {currentView === 'dm-chat' && activeContact && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 rounded-t-xl">
              <div className="flex items-center">
                <button 
                  onClick={() => setCurrentView('contacts')}
                  className="p-2 mr-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <img src={activeContact.avatar} alt={activeContact.name} className="w-10 h-10 rounded-full object-cover mr-3" referrerPolicy="no-referrer" />
                <div>
                  <h2 className="font-bold text-gray-900">{activeContact.name}</h2>
                  <p className="text-xs text-green-600 font-medium flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span> Online
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => setActiveCall('audio')} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <Phone className="w-5 h-5" />
                </button>
                <button onClick={() => setActiveCall('video')} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <Video className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleToggleBlock(activeContact.name)}
                  className={`p-2 rounded-full transition-colors ${blockedUsers.includes(activeContact.name) ? 'text-red-600 bg-red-50 hover:bg-red-100' : 'text-gray-500 hover:text-red-600 hover:bg-red-50'}`}
                  title={blockedUsers.includes(activeContact.name) ? "Unblock User" : "Block User"}
                >
                  <Ban className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50/50 space-y-4">
              {(dmMessages[activeContact.name] || []).map((msg) => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${msg.isMe ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white border border-gray-100 text-gray-900 rounded-bl-sm shadow-sm'}`}>
                    {!msg.isMe && <div className="text-xs font-bold mb-1 text-blue-600">{msg.sender}</div>}
                    
                    {msg.type === 'file' ? (
                      <div className="flex items-center space-x-3 bg-black/5 p-2 rounded-lg">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{msg.text}</p>
                          <p className="text-xs opacity-70">{msg.size}</p>
                        </div>
                        <button className="p-1 hover:bg-black/10 rounded">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ) : msg.type === 'audio' ? (
                      <div className={`flex items-center space-x-3 p-2 rounded-lg mt-1 ${msg.isMe ? 'bg-blue-700/50' : 'bg-gray-50 border border-gray-100'}`}>
                        <button className={`p-2 rounded-full ${msg.isMe ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>
                          <Play className="w-4 h-4" />
                        </button>
                        <div className="flex-1">
                          <div className={`h-1 w-24 rounded-full ${msg.isMe ? 'bg-blue-400' : 'bg-gray-200'}`}>
                            <div className={`h-1 w-1/3 rounded-full ${msg.isMe ? 'bg-white' : 'bg-blue-600'}`}></div>
                          </div>
                        </div>
                        <span className="text-xs font-medium">{msg.duration}</span>
                      </div>
                    ) : msg.type === 'schedule' ? (
                      <div className={`p-3 rounded-lg mt-1 ${msg.isMe ? 'bg-blue-700/50' : 'bg-gray-50 border border-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <CalendarDays className="w-5 h-5" />
                          <span className="font-bold">{msg.scheduleDetails?.title}</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 opacity-70" />
                            <span>{msg.scheduleDetails?.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 opacity-70" />
                            <span>{msg.scheduleDetails?.time}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm">{msg.text}</p>
                    )}
                    
                    <div className={`text-[10px] mt-1 text-right ${msg.isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-100 bg-white rounded-b-xl">
              {blockedUsers.includes(activeContact.name) ? (
                <div className="text-center text-red-500 py-2 font-medium">
                  You have blocked this user. Unblock to send messages.
                </div>
              ) : (
                <form onSubmit={handleSendDmMessage} className="flex space-x-2 items-center">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    className="hidden" 
                  />
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowScheduleModal(true)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    title="Schedule Session"
                  >
                    <Calendar className="w-5 h-5" />
                  </button>
                  
                  {isRecording ? (
                    <div className="flex-1 flex items-center bg-red-50 rounded-full px-4 py-2 border border-red-100">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
                      <span className="text-red-600 font-medium text-sm flex-1">
                        Recording... {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                      </span>
                      <button type="button" onClick={cancelRecording} className="p-1 text-gray-500 hover:text-red-600 mr-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={stopRecording} className="p-1 text-blue-600 hover:text-blue-800">
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      {newMessage.trim() ? (
                        <button 
                          type="submit"
                          className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      ) : (
                        <button 
                          type="button"
                          onClick={startRecording}
                          className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                        >
                          <Mic className="w-5 h-5" />
                        </button>
                      )}
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        )}

        {/* Chat View */}
        {currentView === 'chat' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 rounded-t-xl">
              <div className="flex items-center">
                <button 
                  onClick={() => setCurrentView('messages')}
                  className="p-2 mr-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-3">
                  {activeChatGroup.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{activeChatGroup}</h2>
                  <p className="text-xs text-green-600 font-medium">3 members online</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <button onClick={() => setActiveCall('audio')} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors" title="Start Audio Call">
                  <Phone className="w-5 h-5" />
                </button>
                <button onClick={() => setActiveCall('video')} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors" title="Start Video Call">
                  <Video className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Active Call UI */}
            {activeCall !== 'none' && (
              <div className="bg-gray-900 text-white p-6 flex flex-col items-center justify-center relative border-b border-gray-800 shadow-inner">
                <div className="absolute top-4 right-4">
                  <button onClick={() => setActiveCall('none')} className="bg-red-500 hover:bg-red-600 p-3 rounded-full transition-colors shadow-lg">
                    <Phone className="w-5 h-5 transform rotate-[135deg]" />
                  </button>
                </div>
                <div className="flex items-center justify-center space-x-6 mb-6">
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-blue-500 mb-2 overflow-hidden relative">
                      {activeCall === 'video' ? (
                        <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
                          <UserCircle className="w-12 h-12 text-gray-500" />
                          <div className="absolute bottom-1 left-1 bg-black/50 px-1.5 rounded text-[10px]">You</div>
                        </div>
                      ) : (
                        <UserCircle className="w-12 h-12 text-blue-500" />
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-gray-700 mb-2 overflow-hidden relative">
                      {activeCall === 'video' ? (
                        <div className="absolute inset-0 bg-gray-700 flex items-center justify-center">
                          <UserCircle className="w-12 h-12 text-gray-500" />
                          <div className="absolute bottom-1 left-1 bg-black/50 px-1.5 rounded text-[10px]">Grace</div>
                        </div>
                      ) : (
                        <UserCircle className="w-12 h-12 text-gray-500" />
                      )}
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{activeChatGroup}</h3>
                <p className="text-sm text-gray-400 mt-1 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                  {activeCall === 'video' ? 'Video call in progress...' : 'Audio call in progress...'} 00:12
                </p>
              </div>
            )}

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
              {(groupMessages[activeChatGroup] || []).map((msg) => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} group`}>
                  {!msg.isMe && (userRole === 'admin' || userRole === 'moderator') && (
                    <button onClick={() => handleDeleteMessage(msg.id)} className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-opacity self-center mr-2" title="Delete Message">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${msg.isMe ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-white border border-gray-200 text-gray-900 rounded-tl-sm shadow-sm'}`}>
                    {!msg.isMe && (
                      <div 
                        className="text-xs font-bold text-blue-600 mb-1 cursor-pointer hover:underline"
                        onClick={() => {
                          const user = allUsers.find(u => u.name === msg.sender) || { id: Date.now(), name: msg.sender, avatar: `https://picsum.photos/seed/${msg.sender.replace(' ', '')}/150/150`, program: 'Student' };
                          handleStartNewDm(user);
                        }}
                        title="Send Direct Message"
                      >
                        {msg.sender}
                      </div>
                    )}
                    
                    {msg.type === 'file' ? (
                      <div className={`flex items-center space-x-3 p-2 rounded-lg mt-1 ${msg.isMe ? 'bg-blue-700/50' : 'bg-gray-50 border border-gray-100'}`}>
                        <div className={`p-2 rounded-lg ${msg.isMe ? 'bg-blue-500' : 'bg-blue-100 text-blue-600'}`}>
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0 pr-4">
                          <p className="text-sm font-medium truncate">{msg.text}</p>
                          <p className={`text-xs ${msg.isMe ? 'text-blue-200' : 'text-gray-500'}`}>{msg.size}</p>
                        </div>
                        <button className={`p-1.5 rounded-full hover:bg-opacity-80 transition-colors ${msg.isMe ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`} title="Download File">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ) : msg.type === 'audio' ? (
                      <div className={`flex items-center space-x-3 p-2 rounded-lg mt-1 ${msg.isMe ? 'bg-blue-700/50' : 'bg-gray-50 border border-gray-100'}`}>
                        <button className={`p-2 rounded-full ${msg.isMe ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>
                          <Play className="w-4 h-4" />
                        </button>
                        <div className="flex-1">
                          <div className={`h-1 w-24 rounded-full ${msg.isMe ? 'bg-blue-400' : 'bg-gray-200'}`}>
                            <div className={`h-1 w-1/3 rounded-full ${msg.isMe ? 'bg-white' : 'bg-blue-600'}`}></div>
                          </div>
                        </div>
                        <span className="text-xs font-medium">{msg.duration}</span>
                      </div>
                    ) : msg.type === 'schedule' ? (
                      <div className={`p-3 rounded-lg mt-1 ${msg.isMe ? 'bg-blue-700/50' : 'bg-gray-50 border border-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <CalendarDays className="w-5 h-5" />
                          <span className="font-bold">{msg.scheduleDetails?.title}</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 opacity-70" />
                            <span>{msg.scheduleDetails?.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 opacity-70" />
                            <span>{msg.scheduleDetails?.time}</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm">{msg.text}</div>
                    )}
                    
                    <div className={`text-[10px] mt-1 text-right ${msg.isMe ? 'text-blue-200' : 'text-gray-400'}`}>{msg.time}</div>
                  </div>
                  {(msg.isMe || userRole === 'admin' || userRole === 'moderator') && (
                    <button onClick={() => handleDeleteMessage(msg.id)} className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-600 transition-opacity self-center ml-2" title="Delete Message">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-100 bg-white rounded-b-xl">
              <form onSubmit={handleSendMessage} className="flex space-x-2 items-center">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  title="Attach File"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  type="button"
                  onClick={() => setShowScheduleModal(true)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  title="Schedule Session"
                >
                  <Calendar className="w-5 h-5" />
                </button>
                
                {isRecording ? (
                  <div className="flex-1 flex items-center bg-red-50 rounded-full px-4 py-2 border border-red-100">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
                    <span className="text-red-600 font-medium text-sm flex-1">
                      Recording... {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                    </span>
                    <button type="button" onClick={cancelRecording} className="p-1 text-gray-500 hover:text-red-600 mr-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button type="button" onClick={stopRecording} className="p-1 text-blue-600 hover:text-blue-800">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <input 
                      type="text" 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..." 
                      className="flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-full px-4 py-2 outline-none transition-all text-sm"
                    />
                    {newMessage.trim() ? (
                      <button 
                        type="submit"
                        className="p-2 rounded-full flex items-center justify-center transition-colors bg-blue-600 text-white hover:bg-blue-700"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    ) : (
                      <button 
                        type="button"
                        onClick={startRecording}
                        className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                      >
                        <Mic className="w-5 h-5" />
                      </button>
                    )}
                  </>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Lectures View */}
        {currentView === 'lectures' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Video Lectures</h2>
              <div className="flex space-x-2">
                <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option>All Courses</option>
                  <option>EDU111</option>
                  <option>MAT111</option>
                  <option>CHE111</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Introduction to Educational Psychology', course: 'EDU111', duration: '45:20', date: 'Oct 12, 2026', thumbnail: 'https://picsum.photos/seed/lecture1/400/225' },
                { title: 'Linear Equations and Functions', course: 'MAT111', duration: '52:10', date: 'Oct 14, 2026', thumbnail: 'https://picsum.photos/seed/lecture2/400/225' },
                { title: 'Atomic Structure and Periodicity', course: 'CHE111', duration: '1:05:30', date: 'Oct 15, 2026', thumbnail: 'https://picsum.photos/seed/lecture3/400/225' },
                { title: 'Cognitive Development Theories', course: 'EDU111', duration: '48:15', date: 'Oct 19, 2026', thumbnail: 'https://picsum.photos/seed/lecture4/400/225' },
                { title: 'Polynomials and Rational Functions', course: 'MAT111', duration: '55:40', date: 'Oct 21, 2026', thumbnail: 'https://picsum.photos/seed/lecture5/400/225' },
                { title: 'Chemical Bonding and Molecular Structure', course: 'CHE111', duration: '1:12:00', date: 'Oct 22, 2026', thumbnail: 'https://picsum.photos/seed/lecture6/400/225' },
              ].map((lecture, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow group cursor-pointer">
                  <div className="relative">
                    <img src={lecture.thumbnail} alt={lecture.title} className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <MonitorPlay className="w-6 h-6 text-blue-600 ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-medium">
                      {lecture.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded">{lecture.course}</span>
                      <span className="text-xs text-gray-500">{lecture.date}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">{lecture.title}</h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <UserCircle className="w-4 h-4 mr-1" />
                      <span>Prof. Smith</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Admin Dashboard View */}
        {currentView === 'admin' && (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Sidebar */}
            <div className="w-full md:w-64 space-y-2">
              <button onClick={() => setAdminTab('overview')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${adminTab === 'overview' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                <Settings className="w-5 h-5" />
                <span>Overview</span>
              </button>
              {userRole === 'admin' && (
                <>
                  <button onClick={() => setAdminTab('users')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${adminTab === 'users' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                    <Users className="w-5 h-5" />
                    <span>Manage Users</span>
                  </button>
                  <button onClick={() => setAdminTab('courses')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${adminTab === 'courses' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                    <BookOpen className="w-5 h-5" />
                    <span>Manage Courses</span>
                  </button>
                </>
              )}
              <button onClick={() => setAdminTab('groups')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors ${adminTab === 'groups' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
                <Layers className="w-5 h-5" />
                <span>Study Groups</span>
              </button>
            </div>

            {/* Main Admin Content */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 overflow-hidden">
              {adminTab === 'overview' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {userRole === 'admin' ? 'Admin' : 'Moderator'} Dashboard - System Overview
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                      <div className="text-blue-600 text-sm font-bold uppercase tracking-wider mb-1">Total Users</div>
                      <div className="text-3xl font-bold text-gray-900">1,248</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                      <div className="text-green-600 text-sm font-bold uppercase tracking-wider mb-1">Active Groups</div>
                      <div className="text-3xl font-bold text-gray-900">156</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                      <div className="text-purple-600 text-sm font-bold uppercase tracking-wider mb-1">Courses</div>
                      <div className="text-3xl font-bold text-gray-900">42</div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      'New user registered: sarah.m@nalikule.ac.mw',
                      'Study group "Hostel B Study Group" created for EDU111',
                      'Course CHE111 reached 200 enrolled students',
                      'User reported issue in group "Nalikule Science Circle"'
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center text-sm text-gray-600 border-b border-gray-50 pb-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                        {activity}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'users' && userRole === 'admin' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Manage Users</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Add User</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-100 text-sm text-gray-500">
                          <th className="pb-3 font-medium">Name</th>
                          <th className="pb-3 font-medium">Email</th>
                          <th className="pb-3 font-medium">Program</th>
                          <th className="pb-3 font-medium">Status</th>
                          <th className="pb-3 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {[
                          { name: 'Alex Student', email: 'alex@nalikule.ac.mw', prog: 'BEd (Science)', status: 'Active' },
                          { name: 'Grace Phiri', email: 'g.phiri@nalikule.ac.mw', prog: 'BEd (Language Arts)', status: 'Active' },
                          { name: 'John Banda', email: 'jbanda@nalikule.ac.mw', prog: 'BEd (Science)', status: 'Suspended' },
                        ].map((u, i) => (
                          <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                            <td className="py-3 font-medium text-gray-900">{u.name}</td>
                            <td className="py-3 text-gray-500">{u.email}</td>
                            <td className="py-3 text-gray-500">{u.prog}</td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{u.status}</span>
                            </td>
                            <td className="py-3 text-right">
                              <button 
                                onClick={() => {
                                  const user = allUsers.find(user => user.name === u.name) || { id: Date.now(), name: u.name, avatar: `https://picsum.photos/seed/${u.name.replace(' ', '')}/150/150`, program: u.prog };
                                  handleStartNewDm(user);
                                }}
                                className="text-green-600 hover:text-green-800 mr-3"
                                title="Message User"
                              >
                                <MessageSquare className="w-4 h-4 inline" />
                              </button>
                              <button className="text-blue-600 hover:text-blue-800 mr-3"><Edit className="w-4 h-4 inline" /></button>
                              <button className="text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4 inline" /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === 'courses' && userRole === 'admin' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Manage Courses</h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Add Course</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-100 text-sm text-gray-500">
                          <th className="pb-3 font-medium">Code</th>
                          <th className="pb-3 font-medium">Course Name</th>
                          <th className="pb-3 font-medium">Students</th>
                          <th className="pb-3 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {[
                          { code: 'EDU111', name: 'Foundations of Education', students: 450 },
                          { code: 'MAT111', name: 'College Algebra', students: 320 },
                          { code: 'CHE111', name: 'General Chemistry', students: 150 },
                        ].map((c, i) => (
                          <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                            <td className="py-3 font-bold text-gray-900">{c.code}</td>
                            <td className="py-3 text-gray-600">{c.name}</td>
                            <td className="py-3 text-gray-500">{c.students} enrolled</td>
                            <td className="py-3 text-right">
                              <button className="text-blue-600 hover:text-blue-800 mr-3"><Edit className="w-4 h-4 inline" /></button>
                              <button className="text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4 inline" /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === 'groups' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Study Groups</h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b-2 border-gray-100 text-sm text-gray-500">
                          <th className="pb-3 font-medium">Group Name</th>
                          <th className="pb-3 font-medium">Course</th>
                          <th className="pb-3 font-medium">Members</th>
                          <th className="pb-3 font-medium text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {[
                          { name: 'Nalikule Science Circle', course: 'EDU111', members: 5 },
                          { name: 'Hostel A Math Geniuses', course: 'MAT111', members: 3 },
                          { name: 'Future Chemistry Teachers', course: 'CHE111', members: 8 },
                        ].map((g, i) => (
                          <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                            <td className="py-3 font-medium text-gray-900">{g.name}</td>
                            <td className="py-3 text-gray-600"><span className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">{g.course}</span></td>
                            <td className="py-3 text-gray-500">{g.members} / 10</td>
                            <td className="py-3 text-right">
                              <button className="text-blue-600 hover:text-blue-800 mr-3"><Edit className="w-4 h-4 inline" /></button>
                              <button className="text-red-600 hover:text-red-800"><Trash2 className="w-4 h-4 inline" /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>

    {/* Schedule Modal */}
    {showScheduleModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900">Schedule Session</h3>
                <button onClick={() => setShowScheduleModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleScheduleSession} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Session Title</label>
                  <input 
                    type="text" 
                    value={scheduleForm.title}
                    onChange={(e) => setScheduleForm({...scheduleForm, title: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="e.g., Exam Prep, Assignment Review"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input 
                      type="date" 
                      value={scheduleForm.date}
                      onChange={(e) => setScheduleForm({...scheduleForm, date: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input 
                      type="time" 
                      value={scheduleForm.time}
                      onChange={(e) => setScheduleForm({...scheduleForm, time: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>
                </div>
                <div className="pt-4 flex justify-end space-x-3">
                  <button 
                    type="button" 
                    onClick={() => setShowScheduleModal(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Schedule
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
    </>
  );
}
