'use client';

import React, { useState } from 'react';
import { Megaphone, Plus, Pin, Send, CheckCircle, ThumbsUp, Heart, Sparkles, Rocket } from 'lucide-react';
import { useRole } from '@/context/RoleContext';

interface Reaction {
  emoji: string;
  count: number;
  userReacted?: boolean;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  isPinned: boolean;
  reactions: Record<string, Reaction>;
  acknowledgedBy: string[];
}

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'High Tide & Speed Control Alert - Herengracht',
    content: 'All dock crew and skippers please note high water levels along Herengracht today. Ensure boat bumpers are properly lowered before docking at Zandhoek.',
    author: 'Sanne de Jong',
    authorRole: 'Operations Manager',
    date: 'Today at 09:30 AM',
    isPinned: true,
    reactions: {
      '👍': { emoji: '👍', count: 5 },
      '🚀': { emoji: '🚀', count: 2 },
    },
    acknowledgedBy: ['Richmond Aning'],
  },
  {
    id: '2',
    title: 'New Electric Battery Charging Protocol',
    content: 'Effective immediately, plug in all EcoBoats to the fast chargers immediately after docking return if battery level is under 40%.',
    author: 'Lars van Dijk',
    authorRole: 'Management Lead',
    date: 'Yesterday at 16:45 PM',
    isPinned: false,
    reactions: {
      '❤️': { emoji: '❤️', count: 4 },
      '🎉': { emoji: '🎉', count: 3 },
    },
    acknowledgedBy: [],
  },
];

export default function AnnouncementsPage() {
  const { role } = useRole();
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  const canCreate = role === 'operations' || role === 'management';

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const item: Announcement = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      author: 'Richmond Aning',
      authorRole: role === 'management' ? 'Management' : 'Operations',
      date: 'Just now',
      isPinned: isPinned,
      reactions: {
        '👍': { emoji: '👍', count: 0 },
        '❤️': { emoji: '❤️', count: 0 },
        '🚀': { emoji: '🚀', count: 0 },
      },
      acknowledgedBy: [],
    };

    setAnnouncements([item, ...announcements]);
    setNewTitle('');
    setNewContent('');
    setIsPinned(false);
    setShowCreateModal(false);
  };

  const handleToggleReaction = (announcementId: string, emoji: string) => {
    setAnnouncements((prev) =>
      prev.map((ann) => {
        if (ann.id !== announcementId) return ann;
        const currentReaction = ann.reactions[emoji] || { emoji, count: 0, userReacted: false };
        const userReacted = currentReaction.userReacted;

        return {
          ...ann,
          reactions: {
            ...ann.reactions,
            [emoji]: {
              ...currentReaction,
              count: userReacted ? currentReaction.count - 1 : currentReaction.count + 1,
              userReacted: !userReacted,
            },
          },
        };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#0B3B24] text-white rounded-3xl p-6 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-[#8FC73E]/20 text-[#8FC73E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Team Communications
          </span>
          <h1 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#8FC73E]" /> Staff Announcements
          </h1>
          <p className="text-xs text-slate-300 mt-1">Official updates, safety briefings, and dock guidelines.</p>
        </div>

        {canCreate && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-[#8FC73E] hover:bg-[#7CB331] text-[#0B3B24] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" /> New Announcement
          </button>
        )}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-3xl p-6 shadow-sm transition-all ${
              item.isPinned ? 'border-[#8FC73E] ring-1 ring-[#8FC73E]/20' : 'border-slate-200'
            }`}
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <div className="flex items-center gap-2">
                  {item.isPinned && (
                    <span className="bg-[#EBF4DD] text-[#0B3B24] text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1 uppercase">
                      <Pin className="w-3 h-3 fill-[#0B3B24]" /> Pinned
                    </span>
                  )}
                  <h2 className="text-base font-black text-slate-900">{item.title}</h2>
                </div>
                <p className="text-[11px] text-slate-500 font-bold mt-1">
                  Posted by <span className="text-[#0B3B24]">{item.author}</span> ({item.authorRole}) • {item.date}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed mt-3">{item.content}</p>

            {/* Reactions Bar */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {['👍', '❤️', '🚀', '🎉'].map((emoji) => {
                  const reaction = item.reactions[emoji] || { emoji, count: 0, userReacted: false };
                  return (
                    <button
                      key={emoji}
                      onClick={() => handleToggleReaction(item.id, emoji)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        reaction.userReacted
                          ? 'bg-[#EBF4DD] text-[#0B3B24] border border-[#8FC73E]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>{emoji}</span>
                      <span>{reaction.count}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Acknowledged by Crew
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateAnnouncement}
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4"
          >
            <h3 className="text-base font-black text-slate-900">Post New Announcement</h3>

            <div>
              <label className="text-xs font-bold text-slate-700">Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Announcement headline..."
                className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#8FC73E] mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Content</label>
              <textarea
                required
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write operational details or news..."
                className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#8FC73E] mt-1 h-24"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isPinned}
                onChange={(e) => setIsPinned(e.target.checked)}
                className="rounded accent-[#0B3B24]"
              />
              Pin to top of feed
            </label>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex-1 bg-slate-100 text-slate-700 font-bold text-xs py-2.5 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0B3B24] text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 text-[#8FC73E]" /> Publish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}