import { useEffect, useRef } from 'react';

const SplineViewer = () => {
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!viewerRef.current) return;

    let timeoutId;
    let isMounted = true;

    const initViewer = () => {
      if (!isMounted || !viewerRef.current) return;

      if (customElements.get('spline-viewer')) {
        viewerRef.current.innerHTML = '';

        const viewer = document.createElement('spline-viewer');
        viewer.setAttribute(
          'url',
          // 'https://prod.spline.design/NSEPqQsHsmLHDo00/scene.splinecode'
          'https://prod.spline.design/MLT3ghpY1COeMh0J/scene.splinecode'
        );
        
        viewer.style.width = '100%';
        viewer.style.height = '100%';
        viewer.style.display = 'block';

        viewerRef.current.appendChild(viewer);
      } else {
        timeoutId = setTimeout(initViewer, 50);
      }
    };

    initViewer();

    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
      if (viewerRef.current) viewerRef.current.innerHTML = '';
    };
  }, []);

  return (
    <section
      id="spline-viewer"
      className="w-full h-screen relative overflow-hidden flex items-center justify-center bg-space-darker/0"
    >
      {/* Title Overlay */}
      {/* <h2 className="absolute top-6 w-full text-center text-2xl md:text-4xl text-[#76b7ff] font-semibold z-20 drop-shadow-lg">
        Interactive 3D Experience
      </h2> */}

      <img
  src="/3d.png"
  alt="Interactive 3D Experience"
  className="absolute bottom-4 right-5 h-[50px]  w-40 md:w-56 z-20 drop-shadow-lg select-none"
/>

      

      {/* 3D Canvas Fullscreen */}
      <div ref={viewerRef} className="absolute inset-0 w-full h-full" />
    </section>
  );
};

export default SplineViewer;
