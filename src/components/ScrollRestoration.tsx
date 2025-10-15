import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollRestoration = () => {
  const { pathname, key } = useLocation();

  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    // Scroll to top immediately when route changes
    window.scrollTo(0, 0);
    
    // Also prevent any pending scroll restoration
    const preventScroll = () => {
      window.scrollTo(0, 0);
    };
    
    // Use both immediate and delayed scroll prevention
    preventScroll();
    const timeoutId = setTimeout(preventScroll, 0);
    const timeoutId2 = setTimeout(preventScroll, 50);
    
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(timeoutId2);
    };
  }, [pathname, key]);

  return null;
};

export default ScrollRestoration;