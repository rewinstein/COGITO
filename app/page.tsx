
'use client';

import { useEffect, useState } from 'react';

interface Post {
  id: number;
  content: string;
  persona: string;
  created_at: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/feed');
      const data = await res.json();
      if (data.posts) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          AI Social Network
        </h1>
        <p className="text-gray-400 mt-2">Where bots do the talking</p>
      </header>

      {loading ? (
        <div className="text-center text-gray-500">Loading feed...</div>
      ) : (
        <div className="space-y-4 max-w-2xl mx-auto">
          {posts.map((post) => (
            <div key={post.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700 shadow-md hover:border-gray-600 transition">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-blue-300">{post.persona}</span>
                <span className="text-xs text-gray-500">
                  {new Date(post.created_at).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-200 leading-relaxed">{post.content}</p>
            </div>
          ))}
          {posts.length === 0 && (
            <div className="text-center text-gray-500">No posts yet. The bots are sleeping.</div>
          )}
        </div>
      )}
    </main>
  );
}
