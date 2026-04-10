import { useState, useEffect } from "react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { Eye, Edit, Trash2, Check, X, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  category: string | null;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  meta_title: string | null;
  meta_description: string | null;
}

interface EditForm {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string;
  meta_title: string;
  meta_description: string;
}

export default function BlogAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isPostsLoading, setIsPostsLoading] = useState(false);
  const [postsError, setPostsError] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [deletePostId, setDeletePostId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [editForm, setEditForm] = useState<EditForm>({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    cover_image: "",
    meta_title: "",
    meta_description: "",
  });

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Check Supabase auth session
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
      setIsAuthLoading(false);
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch posts when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    fetchPosts();
  }, [isAuthenticated]);

  const fetchPosts = async () => {
    setIsPostsLoading(true);
    setPostsError(null);
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setPostsError("Błąd podczas ładowania artykułów.");
    } else {
      setPosts(data as BlogPost[]);
    }
    setIsPostsLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      showToast("Nieprawidłowy email lub hasło", "error");
    } else {
      showToast("Zalogowano pomyślnie");
    }
    setIsAuthLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setPosts([]);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setEditForm({
      title: post.title,
      excerpt: post.excerpt || "",
      content: post.content,
      category: post.category || "",
      cover_image: post.cover_image || "",
      meta_title: post.meta_title || "",
      meta_description: post.meta_description || "",
    });
  };

  const handleSaveEdit = async () => {
    if (!editingPost) return;
    setIsSaving(true);

    const { error } = await supabase
      .from("blog_posts")
      .update(editForm)
      .eq("id", editingPost.id);

    if (error) {
      showToast("Błąd podczas zapisywania", "error");
    } else {
      showToast("Artykuł zaktualizowany");
      setEditingPost(null);
      await fetchPosts();
    }
    setIsSaving(false);
  };

  const handleTogglePublish = async (post: BlogPost) => {
    const { error } = await supabase
      .from("blog_posts")
      .update({ is_published: !post.is_published })
      .eq("id", post.id);

    if (error) {
      showToast("Błąd podczas zmiany statusu", "error");
    } else {
      showToast(post.is_published ? "Artykuł wycofany" : "Artykuł opublikowany");
      await fetchPosts();
    }
  };

  const handleDelete = async () => {
    if (!deletePostId) return;
    setIsDeleting(true);

    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", deletePostId);

    if (error) {
      showToast("Błąd podczas usuwania", "error");
    } else {
      showToast("Artykuł usunięty");
      setDeletePostId(null);
      await fetchPosts();
    }
    setIsDeleting(false);
  };

  // Loading auth state
  if (isAuthLoading && !isAuthenticated) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-background">
        <div className="h-64 w-full max-w-md bg-muted animate-pulse rounded-lg" />
      </main>
    );
  }

  // Login screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center bg-background">
        {toast && (
          <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === "error" ? "bg-red-600" : "bg-green-600"}`}>
            {toast.message}
          </div>
        )}
        <div className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-sm">
          <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-foreground">
            <Lock className="h-5 w-5" />
            Panel Admina
          </h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <input
              type="password"
              placeholder="Hasło"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={isAuthLoading}
              className="w-full bg-accent text-white py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              {isAuthLoading ? "Logowanie..." : "Zaloguj"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 bg-background">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === "error" ? "bg-red-600" : "bg-green-600"}`}>
          {toast.message}
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Panel Admina - Blog</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-border rounded-lg text-secondary hover:text-foreground hover:border-foreground transition-colors"
          >
            Wyloguj
          </button>
        </div>

        {/* Stats */}
        {posts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-2xl font-bold text-foreground">{posts.length}</div>
              <p className="text-secondary text-sm mt-1">Wszystkie artykuły</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-2xl font-bold text-green-600">{posts.filter((p) => p.is_published).length}</div>
              <p className="text-secondary text-sm mt-1">Opublikowane</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="text-2xl font-bold text-yellow-600">{posts.filter((p) => !p.is_published).length}</div>
              <p className="text-secondary text-sm mt-1">Wersje robocze</p>
            </div>
          </div>
        )}

        {/* Posts list */}
        {isPostsLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 w-full bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : postsError ? (
          <div className="text-center py-12">
            <p className="text-red-600">{postsError}</p>
            <button onClick={fetchPosts} className="mt-4 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
              Spróbuj ponownie
            </button>
          </div>
        ) : posts.length > 0 ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-card border border-border rounded-xl p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${post.is_published ? "bg-green-100 text-green-700" : "bg-muted text-secondary"}`}>
                        {post.is_published ? "Opublikowany" : "Wersja robocza"}
                      </span>
                      {post.category && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-border text-secondary">
                          {post.category}
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">{post.title}</h3>
                    <p className="text-sm text-secondary">
                      Utworzono:{" "}
                      {format(new Date(post.created_at), "d MMM yyyy, HH:mm", { locale: pl })}
                      {post.published_at && (
                        <>
                          {" | "}Opublikowano:{" "}
                          {format(new Date(post.published_at), "d MMM yyyy, HH:mm", { locale: pl })}
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {post.is_published && (
                      <a
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-border rounded-lg text-secondary hover:text-foreground hover:border-foreground transition-colors"
                      >
                        <Eye className="h-4 w-4" />
                        Zobacz
                      </a>
                    )}
                    <button
                      onClick={() => handleEdit(post)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-border rounded-lg text-secondary hover:text-foreground hover:border-foreground transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                      Edytuj
                    </button>
                    <button
                      onClick={() => handleTogglePublish(post)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg transition-colors ${post.is_published ? "bg-muted text-secondary hover:bg-muted/80" : "bg-accent text-white hover:bg-accent/90"}`}
                    >
                      {post.is_published ? (
                        <><X className="h-4 w-4" />Wycofaj</>
                      ) : (
                        <><Check className="h-4 w-4" />Publikuj</>
                      )}
                    </button>
                    <button
                      onClick={() => setDeletePostId(post.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-secondary">
              Brak artykułów. Skonfiguruj workflow n8n aby automatycznie generować treści.
            </p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Edytuj artykuł</h2>
                  <p className="text-sm text-secondary">Wprowadź zmiany w artykule przed publikacją.</p>
                </div>
                <button onClick={() => setEditingPost(null)} className="text-secondary hover:text-foreground transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Tytuł</label>
                  <input
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Kategoria</label>
                  <input
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    placeholder="np. Poradniki, Aktualności"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Zajawka (excerpt)</label>
                  <textarea
                    value={editForm.excerpt}
                    onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Treść (Markdown)</label>
                  <textarea
                    value={editForm.content}
                    onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                    rows={15}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">URL obrazka głównego</label>
                  <input
                    value={editForm.cover_image}
                    onChange={(e) => setEditForm({ ...editForm, cover_image: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1">Meta Title (SEO)</label>
                    <input
                      value={editForm.meta_title}
                      onChange={(e) => setEditForm({ ...editForm, meta_title: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1">Meta Description (SEO)</label>
                    <input
                      value={editForm.meta_description}
                      onChange={(e) => setEditForm({ ...editForm, meta_description: e.target.value })}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setEditingPost(null)}
                  className="px-4 py-2 border border-border rounded-lg text-secondary hover:text-foreground hover:border-foreground transition-colors"
                >
                  Anuluj
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={isSaving}
                  className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
                >
                  {isSaving ? "Zapisywanie..." : "Zapisz zmiany"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deletePostId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-md shadow-xl p-6">
            <h2 className="text-lg font-bold text-foreground mb-2">Czy na pewno chcesz usunąć ten artykuł?</h2>
            <p className="text-secondary text-sm mb-6">Ta akcja jest nieodwracalna. Artykuł zostanie trwale usunięty.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletePostId(null)}
                className="px-4 py-2 border border-border rounded-lg text-secondary hover:text-foreground hover:border-foreground transition-colors"
              >
                Anuluj
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {isDeleting ? "Usuwanie..." : "Usuń"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
