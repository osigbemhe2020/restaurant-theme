'use client';

import { useState } from 'react';
import { jollofArticle } from '@/data/blog-article';

export default function BlogStoryTools() {
  const [message, setMessage] = useState('');
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setMessage('Link copied.'); }
    catch { setMessage('Copy this page address to share the story.'); }
  };
  const share = (network: 'whatsapp' | 'facebook') => {
    const text = encodeURIComponent(`${jollofArticle.authorName}: A little smoke. A lot of soul. ${window.location.href}`);
    const url = network === 'whatsapp' ? `https://wa.me/?text=${text}` : `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return <div className="blog-story-tools"><p>Share this story</p>
    <button type="button" onClick={() => share('whatsapp')}>WhatsApp ↗</button>
    <button type="button" onClick={() => share('facebook')}>Facebook ↗</button>
    <button type="button" onClick={copyLink}>Copy link ↗</button>
    {message && <span role="status">{message}</span>}
  </div>;
}
