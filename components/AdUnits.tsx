
import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Zap } from 'lucide-react';

// --- Helper to inject script safely ---
const useAdsterraScript = (ref: React.RefObject<HTMLDivElement>, options: any, scriptSrc: string, delay: number = 2000) => {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (ref.current && !loaded) {
                // Clear container first
                ref.current.innerHTML = '';

                // Create Config Script
                const confScript = document.createElement('script');
                confScript.type = 'text/javascript';
                confScript.innerHTML = `
                    atOptions = ${JSON.stringify(options)};
                `;
                ref.current.appendChild(confScript);

                // Create Invoke Script
                const script = document.createElement('script');
                script.type = 'text/javascript';
                script.src = scriptSrc;
                script.async = true;
                ref.current.appendChild(script);

                setLoaded(true);
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [ref, loaded, options, scriptSrc, delay]);
};

// --- 1. Global Ads (Popunder + Social Bar) ---
export const GlobalAds: React.FC = () => {
    useEffect(() => {
        // Popunder - 30 seconds delay as requested
        const popTimer = setTimeout(() => {
            const script = document.createElement('script');
            script.src = "https://judicialimpatientgenerator.com/3b/cd/15/3bcd1586eb19be747260ac776663aa5c.js";
            script.async = true;
            document.body.appendChild(script);
        }, 30000); // 30 seconds delay

        // Social Bar - 10 seconds delay
        const socialTimer = setTimeout(() => {
            const script = document.createElement('script');
            script.src = "https://judicialimpatientgenerator.com/e2/3c/85/e23c85e4b2d985cea116f25118ab5f80.js";
            script.async = true;
            document.body.appendChild(script);
        }, 10000); // 10 seconds delay

        return () => {
            clearTimeout(popTimer);
            clearTimeout(socialTimer);
        };
    }, []);

    return null;
};

// --- 2. Mobile Banner (468x60) ---
export const AdBannerMobile: React.FC = () => {
    const adRef = useRef<HTMLDivElement>(null);
    
    useAdsterraScript(adRef, {
        'key' : 'a350b712ade78212e1ca7d23a1e4cce5',
        'format' : 'iframe',
        'height' : 60,
        'width' : 468,
        'params' : {}
    }, "https://judicialimpatientgenerator.com/a350b712ade78212e1ca7d23a1e4cce5/invoke.js", 5000);

    return (
        <div className="flex lg:hidden justify-center items-center my-6 min-h-[60px] overflow-hidden">
            <div ref={adRef} className="flex justify-center"></div>
        </div>
    );
};

// --- 3. Desktop Banner (728x90) ---
export const AdBannerDesktop: React.FC = () => {
    const adRef = useRef<HTMLDivElement>(null);
    
    useAdsterraScript(adRef, {
        'key' : '51cc4cf7f2b857f508040d73b3f07198',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
    }, "https://judicialimpatientgenerator.com/51cc4cf7f2b857f508040d73b3f07198/invoke.js", 5000);

    return (
        <div className="hidden lg:flex justify-center items-center my-8 min-h-[90px] overflow-hidden">
             <div ref={adRef} className="flex justify-center"></div>
        </div>
    );
};

// --- 4. Native Banner ---
export const AdNative: React.FC = () => {
    const adRef = useRef<HTMLDivElement>(null);
    const containerId = "container-3a8827eb3f5c4ff530f4b8ee4efbd298";

    useEffect(() => {
        const timer = setTimeout(() => {
            if (adRef.current && !document.getElementById(containerId)) {
                // Native ads often require a specific ID in the DOM
                const div = document.createElement('div');
                div.id = containerId;
                adRef.current.appendChild(div);

                const script = document.createElement('script');
                script.async = true;
                script.dataset.cfasync = "false";
                script.src = "https://judicialimpatientgenerator.com/3a8827eb3f5c4ff530f4b8ee4efbd298/invoke.js";
                adRef.current.appendChild(script);
            }
        }, 8000); // 8 seconds delay

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="my-8 flex justify-center">
            <div ref={adRef} className="w-full max-w-2xl"></div>
        </div>
    );
};

// --- 5. Smart Link Widget ---
export const SmartLinkWidget: React.FC = () => {
    return (
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl p-1 shadow-lg my-6 animate-fade-in">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-500 rounded-full animate-pulse">
                        <Zap className="w-5 h-5 text-black fill-black" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-sm">عروض حصرية للاعبين</h4>
                        <p className="text-gray-300 text-xs">احصل على جوائز ومكافآت خاصة الآن</p>
                    </div>
                </div>
                <a 
                    href="https://judicialimpatientgenerator.com/p9ps0fn2?key=980c341ec50fdfd4354af8a77ab683b3" 
                    target="_blank" 
                    rel="nofollow noreferrer"
                    className="bg-white text-indigo-900 px-4 py-2 rounded-lg font-black text-xs hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                    شاهد العرض <ExternalLink size={12} />
                </a>
            </div>
        </div>
    );
};
