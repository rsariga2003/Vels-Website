"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { News } from "@/db/db";
import { Calendar, ArrowUpRight } from "lucide-react";

interface Props {
  newsData: News[];
}

const DynamicNewsTabs: React.FC<Props> = ({ newsData }) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabs = ["All", "Notification", "Circular", "Conference", "Event"];

  const filteredNews = activeTab === "All" 
    ? newsData 
    : newsData.filter(item => item.category === activeTab);

  return (
    <div>
      {/* Tabs list */}
      <div className="flex flex-wrap gap-1.5 border-b border-vels-blue/15 pb-4 mb-6">
        {tabs.map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === tab 
                ? "bg-vels-blue text-white shadow-sm" 
                : "bg-vels-blue/5 text-vels-blue hover:bg-vels-blue/10"
            }`}
          >
            {tab === "All" ? "All Updates" : tab + "s"}
          </button>
        ))}
      </div>

      {/* List content */}
      <div className="flex flex-col gap-4">
        {filteredNews.length > 0 ? (
          filteredNews.map((item) => {
            const title = language === "ta" && item.titleTa ? item.titleTa : item.title;
            const content = language === "ta" && item.contentTa ? item.contentTa : item.content;

            return (
              <div 
                key={item.id} 
                className={`bg-white border-2 rounded-2xl p-5 hover:shadow-[0_0_14px_rgba(245,158,11,0.2)] hover:border-vels-gold transition-all duration-300 relative ${
                  item.isImportant ? "border-vels-gold bg-vels-gold/5" : "border-vels-blue"
                }`}
              >
                {item.isImportant && (
                  <span className="absolute top-4 right-4 bg-vels-gold text-vels-blue font-bold px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">
                    IMPORTANT
                  </span>
                )}
                
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-vels-gold uppercase">
                  <span>{item.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {item.date}
                  </span>
                </div>
                
                <h3 className="font-bold text-sm md:text-base text-vels-blue mt-2 leading-snug">
                  {title}
                </h3>
                
                <p className="text-vels-slate text-xs mt-2 leading-relaxed">
                  {content}
                </p>

                <div className="mt-4 flex justify-end">
                  <button className="flex items-center gap-1 text-[10px] font-bold text-vels-blue hover:text-vels-gold transition-colors">
                    <span>Read Full Circular</span>
                    <ArrowUpRight size={12} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-10 bg-white border-2 border-vels-blue hover:border-vels-gold hover:shadow-[0_0_14px_rgba(245,158,11,0.2)] rounded-2xl text-vels-slate text-xs font-semibold transition-all duration-300">
            No updates in this category.
          </div>
        )}
      </div>
    </div>
  );
};

export default DynamicNewsTabs;
