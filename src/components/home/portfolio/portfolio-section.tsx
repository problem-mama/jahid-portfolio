"use client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { HeadingText } from "@/components/shared/heading-text";
import type { SiteContent } from "@/lib/content/schema";
import VideoPlayer from "./video-player";

export default function PortfolioSection({
  content,
}: {
  content: SiteContent["portfolio"];
}) {
  const { categories } = content;
  const [activeTab, setActiveTab] = useState(categories[0]?.id ?? "");

  return (
    <div id="portfolio">
      <div className="container mx-auto px-4 flex flex-col gap-y-10 py-10 md:py-15">
        <h2 className="text-5xl font-extrabold uppercase text-center">
          <HeadingText heading={content.heading} />
        </h2>

        <Tabs
          value={activeTab}
          onValueChange={(v: string) => setActiveTab(v)}
          className="w-full "
        >
          <div className="flex justify-center">
            <TabsList className="flex flex-wrap gap-2 items-center h-auto min-h-12 mb-2 bg-brand-secondary/10 rounded-lg border border-brand-secondary/20 p-1">
              {categories.map((cat) => (
                <TabsTrigger
                  className=" data-[state=active]:bg-brand-secondary data-[state=active]:text-brand-inverse data-[state=active]:shadow-md hover:bg-brand-secondary/20 rounded-lg transition-all uppercase h-9 text-xs md:text-sm font-medium duration-200"
                  key={cat.id}
                  value={cat.id}
                >
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2  gap-6">
                {cat.videos.map((video) => (
                  <VideoPlayer
                    key={video.id}
                    src={video.src}
                    // only preload videos for the active tab
                    shouldPreload={cat.id === activeTab}
                    // optional: pass a poster (cloudinary thumbnail) or title
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
