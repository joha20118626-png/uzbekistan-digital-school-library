import { useCallback, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { Dashboard } from '@/pages/Dashboard';
import { Textbooks } from '@/pages/Textbooks';
import { Library } from '@/pages/Library';
import { Reader } from '@/pages/Reader';
import { Notebook } from '@/pages/Notebook';
import { Profile } from '@/pages/Profile';
import { Login } from '@/pages/Login';
import { RouterContext } from '@/lib/router';
import type { Route } from '@/lib/router';
import { useAuth, useReadingProgress } from '@/lib/store';
import { books } from '@/lib/data';

function App() {
  const [route, setRoute] = useState<Route>({ name: 'dashboard' });
  const { user, signIn, signOut, update } = useAuth();
  const { progress, saveProgress } = useReadingProgress();

  const navigate = useCallback((r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0 });
  }, []);

  const handleProgress = useCallback(
    (bookId: string, page: number) => {
      const book = books.find((b) => b.id === bookId);
      if (!book) return;
      const current = progress[bookId];
      if (current?.page === page) return;
      saveProgress(bookId, page);
    },
    [progress, saveProgress]
  );

  const readerBook = route.name === 'reader' ? books.find((b) => b.id === route.bookId) : null;

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {route.name === 'login' ? (
        <Login onSignIn={signIn} />
      ) : route.name === 'reader' && readerBook ? (
        <Reader bookId={readerBook.id} onProgress={handleProgress} />
      ) : (
        <AppShell user={user}>
          {route.name === 'textbooks' ? (
            <Textbooks progress={progress} />
          ) : route.name === 'library' ? (
            <Library progress={progress} />
          ) : route.name === 'notebook' ? (
            <Notebook />
          ) : route.name === 'profile' && user ? (
            <Profile user={user} onUpdate={update} onSignOut={signOut} />
          ) : (
            <Dashboard user={user} progress={progress} />
          )}
        </AppShell>
      )}
    </RouterContext.Provider>
  );
}

export default App;
