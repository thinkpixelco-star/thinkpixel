const splineViewer = document.querySelector('spline-viewer');
if (splineViewer) {
    // Wait for the shadow root to be populated and logo to appear
    const observer = new MutationObserver((mutations, obs) => {
        if (splineViewer.shadowRoot) {
            const logo = splineViewer.shadowRoot.querySelector('#logo');
            if (logo) {
                logo.remove();
                obs.disconnect(); // Stop observing once it's removed
            }
        }
    });

    observer.observe(splineViewer, { childList: true, subtree: true });
    
    // Also try checking immediately and on load
    const tryRemove = () => {
        if (splineViewer.shadowRoot) {
            const logo = splineViewer.shadowRoot.querySelector('#logo');
            if (logo) logo.remove();
        }
    };
    tryRemove();
    setTimeout(tryRemove, 1000);
    setTimeout(tryRemove, 3000);
    
    // Some newer spline viewers have an anchor tag for the logo
    const tryRemoveAnchor = () => {
        if (splineViewer.shadowRoot) {
            const logoLink = splineViewer.shadowRoot.querySelector('a');
            if (logoLink && logoLink.href.includes('spline.design')) {
                logoLink.remove();
            }
        }
    };
    setInterval(tryRemoveAnchor, 1000); 
}
