interface AnalyticsEvent {
  event: string;
  page?: string;
  data?: Record<string, any>;
  timestamp: string;
}

class AnalyticsService {
  private events: AnalyticsEvent[] = [];

  track(event: string, data?: Record<string, any>): void {
    const analyticsEvent: AnalyticsEvent = {
      event,
      page: window.location.pathname,
      data,
      timestamp: new Date().toISOString(),
    };

    this.events.push(analyticsEvent);
    console.log('Analytics Event:', analyticsEvent);
  }

  pageView(page: string): void {
    this.track('page_view', { page });
  }

  getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  clearEvents(): void {
    this.events = [];
  }
}

export const analyticsService = new AnalyticsService();

export function withAnalytics<T extends Record<string, any>>(
  Component: any
): any {
  return function AnalyticsWrapper(props: T) {
    return Component(props);
  };
}

export function useAnalytics() {
  return {
    trackEvent: (event: string, data?: Record<string, any>) => {
      analyticsService.track(event, data);
    },
    trackPageView: (page: string) => {
      analyticsService.pageView(page);
    },
  };
}

