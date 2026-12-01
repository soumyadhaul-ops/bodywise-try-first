import React, { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProductDetailModal from './components/ProductDetailModal';
import HomePage from './pages/HomePage';
import KitBuilderPage from './pages/KitBuilderPage';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import StorePage from './pages/StorePage';
import TrialsPage from './pages/TrialsPage';
import { getTodayISO, loadFromStorage, saveToStorage } from './utils/storage';

const DEFAULT_QUIZ_ANSWERS = {
  category: 'face',
  skinType: 'combination',
  concerns: ['acne'],
  budget: '299-499',
  packType: 'sample',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [storeCategory, setStoreCategory] = useState('all');
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [activeBundleName, setActiveBundleName] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const [kitItems, setKitItems] = useState(() => loadFromStorage('kit', []));
  const [trials, setTrials] = useState(() => loadFromStorage('trials', []));
  const [quizAnswers, setQuizAnswers] = useState(() =>
    loadFromStorage('quizAnswers', DEFAULT_QUIZ_ANSWERS)
  );

  useEffect(() => {
    saveToStorage('kit', kitItems);
  }, [kitItems]);

  useEffect(() => {
    saveToStorage('trials', trials);
  }, [trials]);

  useEffect(() => {
    saveToStorage('quizAnswers', quizAnswers);
  }, [quizAnswers]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStoreCategory = (catId) => {
    setStoreCategory(catId);
    navigateTo('store');
  };

  // Add or update a single product in the custom kit (never duplicates productId)
  const addToKit = (productId, size = 'sample') => {
    setActiveBundleName(null);
    setKitItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, size } : item
        );
      }
      return [...prev, { productId, size }];
    });
    setToastMessage('Kit updated');
  };

  const updateKitSize = (productId, size) => {
    setKitItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, size } : item
      )
    );
  };

  const removeFromKit = (productId) => {
    setKitItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearKit = () => {
    setActiveBundleName(null);
    setKitItems([]);
  };

  const loadBundleIntoKit = (bundle) => {
    setKitItems(bundle.items.map((item) => ({ ...item })));
    setActiveBundleName(bundle.name);
    navigateTo('kit');
    setToastMessage(`Loaded ${bundle.name}`);
  };

  const addRoutineToKit = (routineItems) => {
    setActiveBundleName('Personalised Quiz Routine');
    setKitItems((prev) => {
      const merged = [...prev];
      for (const entry of routineItems) {
        const idx = merged.findIndex((m) => m.productId === entry.productId);
        if (idx >= 0) {
          merged[idx] = { ...entry };
        } else {
          merged.push({ ...entry });
        }
      }
      return merged;
    });
    setToastMessage('Recommended routine added to your kit');
  };

  const addToTrials = (productId, size = 'sample') => {
    setTrials((prev) => {
      if (prev.some((t) => t.productId === productId)) {
        return prev;
      }
      return [
        ...prev,
        {
          productId,
          size,
          startDate: getTodayISO(),
          textureRating: null,
          comfortRating: null,
          suitability: 'testing',
          note: '',
          readyForFullSize: false,
        },
      ];
    });
    setToastMessage('Saved to My Trials');
  };

  const saveKitToTrials = () => {
    if (kitItems.length === 0) return;
    setTrials((prev) => {
      const next = [...prev];
      for (const item of kitItems) {
        if (!next.some((t) => t.productId === item.productId)) {
          next.push({
            productId: item.productId,
            size: item.size,
            startDate: getTodayISO(),
            textureRating: null,
            comfortRating: null,
            suitability: 'testing',
            note: '',
            readyForFullSize: false,
          });
        }
      }
      return next;
    });
    setToastMessage('Kit items saved to My Trials');
  };

  const updateTrial = (productId, patch) => {
    setTrials((prev) =>
      prev.map((t) => (t.productId === productId ? { ...t, ...patch } : t))
    );
  };

  const removeTrial = (productId) => {
    setTrials((prev) => prev.filter((t) => t.productId !== productId));
  };

  const clearAllTrials = () => {
    setTrials([]);
  };

  const handleQuizComplete = (answers) => {
    setQuizAnswers(answers);
    navigateTo('results');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#242424]">
      <Navbar
        currentPage={currentPage}
        storeCategory={storeCategory}
        kitCount={kitItems.length}
        trialsCount={trials.length}
        onNavigate={navigateTo}
        onOpenStoreCategory={openStoreCategory}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onStartQuiz={() => navigateTo('quiz')}
            onExploreMinis={openStoreCategory}
            onLoadBundle={loadBundleIntoKit}
            onInspectProduct={setInspectedProduct}
          />
        )}

        {currentPage === 'quiz' && (
          <QuizPage initialAnswers={quizAnswers} onComplete={handleQuizComplete} />
        )}

        {currentPage === 'results' && (
          <ResultsPage
            answers={quizAnswers}
            kitItems={kitItems}
            trials={trials}
            onRetakeQuiz={() => navigateTo('quiz')}
            onAddRoutineToKit={addRoutineToKit}
            onAddToKit={addToKit}
            onAddToTrials={addToTrials}
            onInspectProduct={setInspectedProduct}
            onOpenKitBuilder={() => navigateTo('kit')}
          />
        )}

        {currentPage === 'store' && (
          <StorePage
            activeCategory={storeCategory}
            kitItems={kitItems}
            onSelectCategory={setStoreCategory}
            onAddToKit={addToKit}
            onInspectProduct={setInspectedProduct}
            onOpenKitBuilder={() => navigateTo('kit')}
          />
        )}

        {currentPage === 'kit' && (
          <KitBuilderPage
            kitItems={kitItems}
            activeBundleName={activeBundleName}
            onLoadBundle={loadBundleIntoKit}
            onAddToKit={addToKit}
            onUpdateKitSize={updateKitSize}
            onRemoveFromKit={removeFromKit}
            onClearKit={clearKit}
            onSaveKitToTrials={saveKitToTrials}
            onInspectProduct={setInspectedProduct}
            onOpenTrials={() => navigateTo('trials')}
          />
        )}

        {currentPage === 'trials' && (
          <TrialsPage
            trials={trials}
            onAddTrial={addToTrials}
            onUpdateTrial={updateTrial}
            onRemoveTrial={removeTrial}
            onResetDemoTrials={clearAllTrials}
            onInspectProduct={setInspectedProduct}
            onGoToStore={() => openStoreCategory('all')}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} onOpenStoreCategory={openStoreCategory} />

      <ProductDetailModal
        product={inspectedProduct}
        inKitItem={
          inspectedProduct
            ? kitItems.find((k) => k.productId === inspectedProduct.id)
            : null
        }
        inTrials={
          inspectedProduct
            ? trials.some((t) => t.productId === inspectedProduct.id)
            : false
        }
        onClose={() => setInspectedProduct(null)}
        onAddToKit={addToKit}
        onAddToTrials={addToTrials}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 border border-[#242424] bg-[#242424] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF9F6]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
