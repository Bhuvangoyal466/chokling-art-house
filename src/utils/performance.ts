/**
 * Performance monitoring utilities for website optimization
 */

// Type definitions for performance APIs
interface LayoutShiftEntry extends PerformanceEntry {
  hadRecentInput: boolean;
  value: number;
}

interface LCPEntry extends PerformanceEntry {
  element?: Element;
  url?: string;
}

interface MemoryInfo {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: MemoryInfo;
}

// Web Vitals tracking (simplified version without external dependency)
export const trackWebVitals = () => {
  console.log('Web Vitals tracking initialized (install web-vitals package for full functionality)');
};

// Performance observer for navigation timing
export const observeNavigationTiming = () => {
  if ('performance' in window && 'PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'navigation') {
          const nav = entry as PerformanceNavigationTiming;
          console.log('Navigation Timing:', {
            'DNS Lookup': nav.domainLookupEnd - nav.domainLookupStart,
            'TCP Connection': nav.connectEnd - nav.connectStart,
            'Request': nav.responseStart - nav.requestStart,
            'Response': nav.responseEnd - nav.responseStart,
            'DOM Processing': nav.domContentLoadedEventEnd - nav.responseEnd,
            'Load Complete': nav.loadEventEnd - nav.loadEventStart,
          });
        }
      });
    });
    
    observer.observe({ entryTypes: ['navigation'] });
  }
};

// Monitor resource loading performance
export const observeResourceTiming = () => {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'resource') {
          const resource = entry as PerformanceResourceTiming;
          
          // Log slow resources (>2 seconds)
          if (resource.duration > 2000) {
            console.warn('Slow Resource:', {
              name: resource.name,
              duration: `${resource.duration.toFixed(2)}ms`,
              size: resource.transferSize,
              type: getResourceType(resource.name),
            });
          }
        }
      });
    });
    
    observer.observe({ entryTypes: ['resource'] });
  }
};

// Monitor largest contentful paint
export const observeLCP = () => {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      
      const lcpEntry = lastEntry as LCPEntry;
      console.log('LCP:', {
        time: `${lcpEntry.startTime.toFixed(2)}ms`,
        element: lcpEntry.element?.tagName || 'Unknown',
        url: lcpEntry.url || 'N/A',
      });
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }
};

// Monitor layout shifts
export const observeCLS = () => {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      let clsScore = 0;
      
      list.getEntries().forEach((entry) => {
        const layoutShiftEntry = entry as LayoutShiftEntry;
        if (!layoutShiftEntry.hadRecentInput) {
          clsScore += layoutShiftEntry.value;
        }
      });
      
      if (clsScore > 0.1) {
        console.warn('Layout Shift detected:', {
          score: clsScore.toFixed(4),
          threshold: 'Poor (>0.1)',
        });
      }
    });
    
    observer.observe({ entryTypes: ['layout-shift'] });
  }
};

// Memory usage monitoring
export const monitorMemoryUsage = () => {
  if ('memory' in performance) {
    const memory = (performance as PerformanceWithMemory).memory;
    
    setInterval(() => {
      const memoryInfo = {
        used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)}MB`,
        total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)}MB`,
        limit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)}MB`,
      };
      
      console.log('Memory Usage:', memoryInfo);
      
      // Warn if memory usage is getting high
      const usagePercentage = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
      if (usagePercentage > 80) {
        console.warn('High memory usage detected:', `${usagePercentage.toFixed(2)}%`);
      }
    }, 30000); // Check every 30 seconds
  }
};

// Frame rate monitoring
export const monitorFrameRate = () => {
  let frames = 0;
  let lastTime = performance.now();
  
  const countFrame = () => {
    frames++;
    const currentTime = performance.now();
    
    if (currentTime >= lastTime + 1000) {
      const fps = Math.round((frames * 1000) / (currentTime - lastTime));
      
      if (fps < 30) {
        console.warn('Low FPS detected:', `${fps} FPS`);
      }
      
      frames = 0;
      lastTime = currentTime;
    }
    
    requestAnimationFrame(countFrame);
  };
  
  requestAnimationFrame(countFrame);
};

// Image loading performance
export const trackImageLoading = () => {
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'resource' && isImageResource(entry.name)) {
        const resource = entry as PerformanceResourceTiming;
        
        if (resource.duration > 1000) {
          console.warn('Slow image loading:', {
            url: resource.name,
            duration: `${resource.duration.toFixed(2)}ms`,
            size: resource.transferSize,
          });
        }
      }
    });
  });
  
  observer.observe({ entryTypes: ['resource'] });
};

// Utility functions
const getResourceType = (url: string): string => {
  if (/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i.test(url)) return 'image';
  if (/\.(js)$/i.test(url)) return 'script';
  if (/\.(css)$/i.test(url)) return 'stylesheet';
  if (/\.(woff|woff2|ttf|otf)$/i.test(url)) return 'font';
  return 'other';
};

const isImageResource = (url: string): boolean => {
  return /\.(jpg|jpeg|png|gif|webp|avif|svg)$/i.test(url);
};

// Initialize all performance monitoring
export const initPerformanceMonitoring = () => {
  if (process.env.NODE_ENV === 'development') {
    trackWebVitals();
    observeNavigationTiming();
    observeResourceTiming();
    observeLCP();
    observeCLS();
    monitorMemoryUsage();
    monitorFrameRate();
    trackImageLoading();
    
    console.log('Performance monitoring initialized');
  }
};

// Performance budget checker
export const checkPerformanceBudget = () => {
  const budgets = {
    LCP: 2500, // ms
    FID: 100,  // ms
    CLS: 0.1,  // score
    FCP: 1800, // ms
  };
  
  // This would integrate with Web Vitals API
  console.log('Performance budgets:', budgets);
};