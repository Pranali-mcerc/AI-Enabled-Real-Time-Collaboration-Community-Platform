import { useEffect, useState } from "react";
import {
  Home, MessageCircle, Hash, Users, Search,
  Bell, Plus, ThumbsUp, Send, TrendingUp,
  MessageSquare, Menu, X, Code, Cpu, Globe,
  Sparkles, ChevronRight, CircleUserRound
} from "lucide-react";
import "./App.css";

const initialPosts = [
  {
    id: 1,
    title: "What are the best programming languages to learn in 2027?",
    content: "I am exploring different programming languages. What would you recommend for someone interested in software development and AI?",
    category: "Programming",
    author: "Alex Morgan",
    time: "2 hours ago",
    votes: 24,
    comments: ["Python is a great starting point!", "JavaScript is also useful."]
  },
  {
    id: 2,
    title: "How is Artificial Intelligence changing software development?",
    content: "Let's discuss how AI tools are transforming the software development industry.",
    category: "Artificial Intelligence",
    author: "Sarah Wilson",
    time: "4 hours ago",
    votes: 42,
    comments: ["AI is improving developer productivity."]
  },
  {
    id: 3,
    title: "Share your latest projects and GitHub repositories!",
    content: "Let's create a community where developers can showcase their projects and learn from each other.",
    category: "Technology",
    author: "John Smith",
    time: "Yesterday",
    votes: 18,
    comments: ["Great initiative!"]
  }
];

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("communityPosts")) || initialPosts;
    } catch {
      return initialPosts;
    }
  });

  const [active, setActive] = useState("Home");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Programming");
  const [commentInputs, setCommentInputs] = useState({});
  const [messages, setMessages] = useState([
    { user: "Alex", text: "Hey everyone! Welcome to the community." },
    { user: "Sarah", text: "Excited to connect with developers!" }
  ]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("communityPosts", JSON.stringify(posts));
  }, [posts]);

  const categories = [
    { name: "Programming", icon: Code },
    { name: "Artificial Intelligence", icon: Cpu },
    { name: "Technology", icon: Globe }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      active === "Home" ||
      active === "Discussions" ||
      active === "Trending" ||
      active === "Chat" ||
      post.category === active;

    return matchesSearch && matchesCategory;
  });

  function createPost(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      category,
      author: "You",
      time: "Just now",
      votes: 0,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setTitle("");
    setContent("");
    setShowForm(false);
    setActive("Home");
  }

  function vote(id) {
    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, votes: post.votes + 1 }
        : post
    ));
  }

  function addComment(id) {
    const text = commentInputs[id];

    if (!text?.trim()) return;

    setPosts(posts.map(post =>
      post.id === id
        ? { ...post, comments: [...post.comments, text] }
        : post
    ));

    setCommentInputs({ ...commentInputs, [id]: "" });
  }

  function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages([...messages, { user: "You", text: message }]);
    setMessage("");
  }

  return (
    <div className="app">

      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><Users size={23} /></div>
          <span>Connect<span className="brand-highlight">Hub</span></span>
        </div>

        <div className="search-box">
          <Search size={19} />
          <input
            placeholder="Search discussions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span className="shortcut">⌘ K</span>
        </div>

        <div className="top-actions">
          <button className="icon-btn"><Bell size={20} /></button>
          <div className="avatar">Y</div>
          <span className="username">Your Profile</span>
        </div>
      </header>

      <div className="layout">

        <aside className="sidebar">
          <p className="side-label">MENU</p>

          {[
            { name: "Home", icon: Home },
            { name: "Discussions", icon: MessageSquare },
            { name: "Trending", icon: TrendingUp },
            { name: "Chat", icon: MessageCircle }
          ].map(item => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? "selected" : ""}`}
              onClick={() => setActive(item.name)}
            >
              <item.icon size={19} />
              {item.name}
            </button>
          ))}

          <p className="side-label category-label">CATEGORIES</p>

          {categories.map(item => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? "selected" : ""}`}
              onClick={() => setActive(item.name)}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </button>
          ))}

          <div className="sidebar-card">
            <Sparkles size={22} />
            <h3>Build together.</h3>
            <p>Share ideas, learn and grow with the community.</p>
            <button onClick={() => setShowForm(true)}>
              Create Post <Plus size={15} />
            </button>
          </div>
        </aside>

        <main className="main-content">

          {active === "Chat" ? (
            <section className="chat-section">
              <div className="section-heading">
                <div>
                  <h1>Community Chat</h1>
                  <p>Connect and communicate with members.</p>
                </div>
                <span className="online-badge">● Online</span>
              </div>

              <div className="chat-window">
                <div className="chat-header">
                  <Hash size={20} />
                  <div>
                    <h3>general</h3>
                    <p>Community conversation</p>
                  </div>
                </div>

                <div className="messages">
                  {messages.map((msg, index) => (
                    <div className="message-item" key={index}>
                      <div className="message-avatar">
                        {msg.user[0]}
                      </div>
                      <div>
                        <strong>{msg.user}</strong>
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form className="chat-input" onSubmit={sendMessage}>
                  <input
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Write a message..."
                  />
                  <button type="submit"><Send size={18} /></button>
                </form>
              </div>
            </section>
          ) : (
            <>
              <section className="welcome-banner">
                <div>
                  <span className="welcome-tag">
                    <Sparkles size={14} /> YOUR COMMUNITY SPACE
                  </span>
                  <h1>Discover. Discuss. <br />Connect.</h1>
                  <p>
                    A place where ideas meet innovation.
                    Share knowledge and connect with developers.
                  </p>
                  <button onClick={() => setShowForm(true)}>
                    Start a Discussion <Plus size={17} />
                  </button>
                </div>
                <div className="banner-graphic">
                  <Users size={105} strokeWidth={1.2} />
                </div>
              </section>

              <div className="stats-grid">
                <div className="stat-card">
                  <Users size={21} />
                  <div><h2>1,250+</h2><p>Community Members</p></div>
                </div>
                <div className="stat-card">
                  <MessageSquare size={21} />
                  <div><h2>{posts.length}</h2><p>Discussions</p></div>
                </div>
                <div className="stat-card">
                  <TrendingUp size={21} />
                  <div><h2>85+</h2><p>Active Today</p></div>
                </div>
              </div>

              <div className="feed-heading">
                <div>
                  <h2>
                    {active === "Trending" ? "Trending Discussions" : "Latest Discussions"}
                  </h2>
                  <p>Explore what the community is talking about.</p>
                </div>
                <button className="create-btn" onClick={() => setShowForm(true)}>
                  <Plus size={17} /> New Post
                </button>
              </div>

              {showForm && (
                <form className="create-form" onSubmit={createPost}>
                  <h2>Create a Discussion</h2>

                  <input
                    placeholder="Enter discussion title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                  />

                  <textarea
                    placeholder="Share your thoughts..."
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    required
                  />

                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    {categories.map(c => (
                      <option key={c.name}>{c.name}</option>
                    ))}
                  </select>

                  <div className="form-actions">
                    <button type="button" className="cancel-btn"
                      onClick={() => setShowForm(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="create-btn">
                      Publish Post
                    </button>
                  </div>
                </form>
              )}

              <div className="post-list">
                {filteredPosts
                  .slice()
                  .sort((a, b) =>
                    active === "Trending" ? b.votes - a.votes : b.id - a.id
                  )
                  .map(post => (
                    <article className="post-card" key={post.id}>
                      <div className="post-top">
                        <div className="post-avatar">
                          {post.author[0]}
                        </div>
                        <div className="post-author">
                          <strong>{post.author}</strong>
                          <span>{post.time}</span>
                        </div>
                        <span className="category-badge">{post.category}</span>
                      </div>

                      <h3>{post.title}</h3>
                      <p className="post-description">{post.content}</p>

                      <div className="post-footer">
                        <button onClick={() => vote(post.id)}>
                          <ThumbsUp size={17} /> {post.votes} Votes
                        </button>
                        <span>
                          <MessageCircle size={17} />
                          {post.comments.length} Comments
                        </span>
                      </div>

                      <div className="comments-area">
                        {post.comments.map((comment, index) => (
                          <p key={index}>💬 {comment}</p>
                        ))}

                        <div className="comment-input">
                          <input
                            placeholder="Write a comment..."
                            value={commentInputs[post.id] || ""}
                            onChange={e => setCommentInputs({
                              ...commentInputs,
                              [post.id]: e.target.value
                            })}
                            onKeyDown={e => {
                              if (e.key === "Enter") addComment(post.id);
                            }}
                          />
                          <button onClick={() => addComment(post.id)}>
                            <Send size={16} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}

                {filteredPosts.length === 0 && (
                  <div className="empty-state">
                    <Search size={35} />
                    <h3>No discussions found</h3>
                    <p>Try another search or create a new discussion.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </main>

        <aside className="right-sidebar">
          <div className="right-card">
            <h3>Popular Categories</h3>
            {categories.map(c => (
              <button key={c.name} onClick={() => setActive(c.name)}>
                <span>{c.name}</span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>

          <div className="right-card community-card">
            <div className="community-icon"><Users size={25} /></div>
            <h3>Community Guidelines</h3>
            <p>Be respectful, share knowledge and help others grow.</p>
            <span>Respect • Learn • Connect</span>
          </div>

          <div className="right-card">
            <h3>Community Status</h3>
            <p className="status-text">🟢 Community is active</p>
            <p className="status-text">💬 Open discussions</p>
          </div>

          <p className="copyright">© 2026 ConnectHub</p>
        </aside>

      </div>
    </div>
  );
}

export default App;