import { useEffect, useRef } from "react";
import GA from "react-ga4";

const MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;

export const AnalyticsListener = () => {
  useGoogleAnalytics();
  return null;
};

export const useGoogleAnalytics = () => {
    const initializedRef = useRef(false);

    useEffect(() => {
        if(!MEASUREMENT_ID) return;
        if(initializedRef.current) return;
        
        if(window.location.hostname === "localhost") return; // 로컬 비활성화
        GA.initialize([
            {
                trackingId: MEASUREMENT_ID,
                gaOptions: { send_page_view: false },

            }
        ]);
        initializedRef.current = true;
    }, []);

    return null;
}