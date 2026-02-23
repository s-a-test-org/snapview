import BottomNav from "../components/BottomNav";
import PostCard from "../components/PostCard";
import StoryCarousel from "../components/StoryCarousel";
import React from "react";

export default function Home() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-0 py-4 flex flex-col gap-6">
          <section>
      <StoryCarousel stories={[
      { name: "Alex", avatar: "https://i.pravatar.cc/80?img=5" },
      { name: "Taylor", avatar: "https://i.pravatar.cc/80?img=6" },
      { name: "Jordan", avatar: "https://i.pravatar.cc/80?img=7" },
      { name: "Sam", avatar: "https://i.pravatar.cc/80?img=8" },
      { name: "Casey", avatar: "https://i.pravatar.cc/80?img=9" },
      { name: "Riley", avatar: "https://i.pravatar.cc/80?img=10" }
      ]} />
      </section>
  <section>
      <div className="flex flex-col gap-6">
      {[1,2,3].map((i) => (
      <PostCard key={i} post={{
      author: { name: i === 1 ? "Alex Lee" : i === 2 ? "Taylor" : "Jordan", avatar: `https://i.pravatar.cc/80?img=${i+2}` },
      image: `https://picsum.photos/seed/feed${i}/900/600`,
      caption: i === 2 ? "Fresh air and city lights." : "Chasing golden hour.",
      likes: 64 * i,
      comments: 12 * i,
      }} />
      ))}
      </div>
      </section>
  <section>
      <BottomNav />
      </section>
      </div>
    </div>
  );
}
