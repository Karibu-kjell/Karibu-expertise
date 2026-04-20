
import React from 'react';
import { ReuseIdea } from '../types';

interface Props {
  idea: ReuseIdea;
  customImageUrl?: string;
}

const IdeaCard: React.FC<Props> = ({ idea, customImageUrl }) => {
  const getPlaceholderImg = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('brick') || t.includes('masonry')) return 'https://images.unsplash.com/photo-1518005020250-6859b28c6981?auto=format&fit=crop&q=80&w=1200';
    if (t.includes('timber') || t.includes('wood')) return 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1200';
    if (t.includes('concrete')) return 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=1200';
    return 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=1200';
  };

  const imgSrc = customImageUrl || getPlaceholderImg(idea.title);

  return (
    <div className="bg-white border-b border-slate-100 group w-full overflow-hidden">
      <div className="w-full">
        <div className="aspect-video overflow-hidden">
          <img 
            src={imgSrc} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
            alt={idea.title} 
          />
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;
