import React, { useState, useEffect } from 'react';
import { BlogPost, BlogComment, User, UserRole } from '../types';
import { storage } from '../services/storage';
import { generateBlogTopic } from '../services/geminiService';

interface BlogSectionProps {
  currentUser: User | null;
}

const CATEGORIES = ["Allgemein", "Methoden", "Erfahrungen", "Literatur", "Fragen"];

const BlogSection: React.FC<BlogSectionProps> = ({ currentUser }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState('');
  const [guestName, setGuestName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  
  // Filter States
  const [filterCategory, setFilterCategory] = useState('Alle');
  const [searchQuery, setSearchQuery] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Comment State Map: postId -> comment text
  const [commentInputs, setCommentInputs] = useState<{[key: string]: string}>({});
  const [commentNameInputs, setCommentNameInputs] = useState<{[key: string]: string}>({});
  const [visibleComments, setVisibleComments] = useState<{[key: string]: boolean}>({});

  const loadPosts = async () => {
    setIsLoading(true);
    try {
        const loadedPosts = await storage.getPosts();
        setPosts(loadedPosts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    } catch (e) {
        console.error("Failed to load posts", e);
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    setIsSubmitting(true);
    // Determine author name
    let authorName = 'Anonym';
    let role = UserRole.GUEST;

    if (currentUser?.role === UserRole.ADMIN) {
      authorName = currentUser.name;
      role = UserRole.ADMIN;
    } else if (guestName.trim()) {
      authorName = guestName.trim();
    }

    const newPost: BlogPost = {
      id: Date.now().toString(),
      author: authorName,
      role: role,
      content: newPostContent,
      timestamp: new Date().toISOString(),
      category: selectedCategory,
      likes: 0,
      comments: []
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts); // Optimistic UI update
    await storage.savePosts(updatedPosts);
    
    setNewPostContent('');
    if (!currentUser) setGuestName('');
    setIsSubmitting(false);
  };

  const handleAiIdea = async () => {
    setIsGenerating(true);
    const idea = await generateBlogTopic();
    setNewPostContent(idea);
    setIsGenerating(false);
  };

  const handleLike = async (postId: string) => {
    const updatedPosts = posts.map(p => {
        if (p.id === postId) {
            return { ...p, likes: (p.likes || 0) + 1 };
        }
        return p;
    });
    setPosts(updatedPosts);
    // Silent background save
    await storage.savePosts(updatedPosts);
  };

  const toggleComments = (postId: string) => {
    setVisibleComments(prev => ({
        ...prev,
        [postId]: !prev[postId]
    }));
  };

  const handleCommentSubmit = async (e: React.FormEvent, postId: string) => {
      e.preventDefault();
      const content = commentInputs[postId];
      if (!content || !content.trim()) return;

      let authorName = 'Anonym';
      let role = UserRole.GUEST;

      if (currentUser?.role === UserRole.ADMIN) {
        authorName = currentUser.name;
        role = UserRole.ADMIN;
      } else if (commentNameInputs[postId]?.trim()) {
        authorName = commentNameInputs[postId].trim();
      }

      const newComment: BlogComment = {
          id: Date.now().toString(),
          author: authorName,
          content: content,
          timestamp: new Date().toISOString(),
          role: role
      };

      const updatedPosts = posts.map(p => {
          if (p.id === postId) {
              return { ...p, comments: [...(p.comments || []), newComment] };
          }
          return p;
      });

      setPosts(updatedPosts); // Optimistic update
      
      // Clear inputs immediately
      setCommentInputs(prev => ({ ...prev, [postId]: '' }));
      if (!currentUser) {
        setCommentNameInputs(prev => ({ ...prev, [postId]: '' }));
      }
      // Ensure comments are visible
      setVisibleComments(prev => ({ ...prev, [postId]: true }));

      await storage.savePosts(updatedPosts);
  };

  const filteredPosts = posts.filter(p => {
    const matchesCategory = filterCategory === 'Alle' || p.category === filterCategory;
    const matchesSearch = searchQuery.trim() === '' || 
                          p.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (isLoading) {
      return <div className="p-8 text-center text-gray-500">Lade Community Beiträge...</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="mb-8 border-b pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 className="text-2xl font-bold text-secondary mb-2">Community Austausch</h2>
            <p className="text-gray-600">Diskutieren Sie hier über systemische Ansätze.</p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
                <input 
                    type="text"
                    placeholder="Suchen..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-primary outline-none w-full sm:w-auto"
                />
                <span className="absolute left-2.5 top-2.5 text-xs opacity-50">🔍</span>
            </div>

            {/* Category Select */}
            <div className="flex items-center gap-2">
                <select 
                    value={filterCategory} 
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="border border-gray-300 rounded-md p-2 text-sm bg-gray-50 focus:ring-1 focus:ring-primary outline-none cursor-pointer hover:bg-white transition"
                >
                    <option value="Alle">Alle Themen</option>
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
        </div>
      </div>

      <form onSubmit={handlePostSubmit} className="mb-10 bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Neuen Beitrag verfassen</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            {currentUser?.role === UserRole.ADMIN ? (
            <div className="text-sm text-primary font-medium py-2">
                Posting als: {currentUser.name} (Admin)
            </div>
            ) : (
            <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Ihr Name (Optional)</label>
                <input 
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-primary outline-none text-sm"
                    placeholder="Name eingeben..."
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    disabled={isSubmitting}
                />
            </div>
            )}

            <div>
                 <label className="block text-xs font-medium text-gray-500 mb-1">Kategorie</label>
                 <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-primary outline-none text-sm bg-white"
                    disabled={isSubmitting}
                 >
                     {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                 </select>
            </div>
        </div>

        <textarea
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-24 resize-none text-gray-800"
          placeholder="Teilen Sie Ihre Gedanken, Fragen oder Erfahrungen..."
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          disabled={isSubmitting}
        />
        <div className="flex justify-between items-center mt-3">
          {currentUser?.role === UserRole.ADMIN && (
             <button
             type="button"
             onClick={handleAiIdea}
             disabled={isGenerating || isSubmitting}
             className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1 bg-purple-50 px-2 py-1 rounded"
           >
             {isGenerating ? '✨ AI denkt nach...' : '✨ AI Themen-Idee'}
           </button>
          )}
          <div className="flex-grow"></div>
          <button
            type="submit"
            disabled={!newPostContent.trim() || isSubmitting}
            className="bg-secondary text-white px-6 py-2 rounded-md hover:bg-opacity-90 transition disabled:opacity-50 font-medium flex items-center gap-2"
          >
            {isSubmitting ? 'Veröffentliche...' : 'Veröffentlichen'}
          </button>
        </div>
      </form>

      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <div key={post.id} className={`flex flex-col gap-2 p-4 rounded-lg transition-colors shadow-sm ${post.role === UserRole.ADMIN ? 'bg-teal-50 border border-teal-100' : 'bg-white border border-gray-100'}`}>
            <div className="flex gap-4">
                <div className="flex-shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${post.role === UserRole.ADMIN ? 'bg-primary' : 'bg-gray-400'}`}>
                        {post.author.charAt(0).toUpperCase()}
                    </div>
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-baseline mb-1">
                        <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-gray-900">
                                {post.author} 
                                {post.role === UserRole.ADMIN && <span className="ml-2 text-[10px] uppercase bg-primary text-white px-2 py-0.5 rounded-full tracking-wider">Beraterin</span>}
                            </h4>
                            <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{post.category}</span>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(post.timestamp).toLocaleString('de-DE')}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-3">{post.content}</p>
                    
                    {/* Actions Bar */}
                    <div className="flex items-center gap-4 border-t pt-2 border-gray-100">
                        <button 
                            onClick={() => handleLike(post.id)}
                            className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 transition"
                        >
                            <span>👍</span>
                            <span>{post.likes || 0}</span>
                        </button>
                        <button 
                            onClick={() => toggleComments(post.id)}
                            className="flex items-center gap-1 text-sm text-gray-500 hover:text-secondary transition"
                        >
                            <span>💬</span>
                            <span>Kommentare ({post.comments?.length || 0})</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Comments Section */}
            {visibleComments[post.id] && (
                <div className="ml-14 mt-2 bg-gray-50/50 rounded-lg p-3">
                    <div className="space-y-3 mb-4">
                        {(post.comments || [])
                            .slice() // Create a copy to sort safely
                            .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                            .map(comment => (
                            <div key={comment.id} className="text-sm bg-white p-2 rounded border border-gray-100">
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`font-bold ${comment.role === UserRole.ADMIN ? 'text-primary' : 'text-gray-700'}`}>
                                        {comment.author}
                                        {comment.role === UserRole.ADMIN && " (Team)"}
                                    </span>
                                    <span className="text-xs text-gray-400">{new Date(comment.timestamp).toLocaleDateString() + ' ' + new Date(comment.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                </div>
                                <p className="text-gray-600">{comment.content}</p>
                            </div>
                        ))}
                        {(!post.comments || post.comments.length === 0) && (
                            <p className="text-xs text-gray-400 italic">Keine Kommentare bisher.</p>
                        )}
                    </div>
                    
                    {/* Add Comment Form */}
                    <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className="flex flex-col gap-2">
                         {!currentUser && (
                            <input 
                                type="text"
                                placeholder="Ihr Name (Optional)"
                                className="text-xs p-2 border border-gray-200 rounded focus:border-primary outline-none w-1/2"
                                value={commentNameInputs[post.id] || ''}
                                onChange={(e) => setCommentNameInputs(prev => ({...prev, [post.id]: e.target.value}))}
                            />
                         )}
                         <div className="flex gap-2">
                            <input 
                                type="text"
                                placeholder="Kommentar schreiben..."
                                className="flex-grow text-sm p-2 border border-gray-200 rounded focus:border-primary outline-none"
                                value={commentInputs[post.id] || ''}
                                onChange={(e) => setCommentInputs(prev => ({...prev, [post.id]: e.target.value}))}
                            />
                            <button 
                                type="submit" 
                                disabled={!commentInputs[post.id]?.trim()}
                                className="text-xs bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-gray-700 font-medium disabled:opacity-50"
                            >
                                Senden
                            </button>
                         </div>
                    </form>
                </div>
            )}
          </div>
        ))}
        {filteredPosts.length === 0 && <p className="text-center text-gray-400 py-8 italic">Keine Beiträge gefunden.</p>}
      </div>
    </div>
  );
};

export default BlogSection;