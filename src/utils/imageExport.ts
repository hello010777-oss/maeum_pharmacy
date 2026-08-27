import html2canvas from 'html2canvas';
import { toPng } from 'html-to-image';

export interface ImageExportOptions {
  fileName?: string;
  backgroundColor?: string;
  pixelRatio?: number;
}

/**
 * Downloads a DOM element as a high-quality PNG image.
 * Safely handles zoom/scale transforms and guarantees sharp, unclipped export.
 */
export async function downloadElementAsImage(
  element: HTMLElement,
  fileName: string = '마음약봉투.png',
  options: ImageExportOptions = {}
): Promise<{ success: boolean; dataUrl?: string; error?: any }> {
  const pixelRatio = options.pixelRatio || 2;
  const backgroundColor = options.backgroundColor || '#ffffff';

  // Find the exact printable target if wrapped
  const targetElement = (element.querySelector('#envelope-net-print-area') as HTMLElement) || 
                        (element.querySelector('#prescription-card-print-area') as HTMLElement) || 
                        (element.querySelector('.envelope-net-print-area') as HTMLElement) || 
                        (element.querySelector('.prescription-card-print-area') as HTMLElement) || 
                        (element.querySelector('.print-container') as HTMLElement) || 
                        element;

  // Save original style properties to restore after capture
  const originalTransform = targetElement.style.transform;
  const originalTransformOrigin = targetElement.style.transformOrigin;
  const originalMaxWidth = targetElement.style.maxWidth;

  try {
    // 1. Wait for fonts if available
    if (typeof document !== 'undefined' && document.fonts) {
      try {
        await document.fonts.ready;
      } catch (fontErr) {
        console.warn('Font loading wait ignored:', fontErr);
      }
    }

    // 2. Temporarily normalize transform so capture is 1:1 crisp without clipping
    targetElement.style.transform = 'none';
    targetElement.style.transformOrigin = 'top left';

    // Allow browser a tiny frame to recalculate layout
    await new Promise((resolve) => setTimeout(resolve, 50));

    let finalDataUrl: string | undefined = undefined;
    let blob: Blob | null = null;

    // 3. Try html2canvas first (most reliable for exact dimensions & canvas rendering)
    try {
      const canvas = await html2canvas(targetElement, {
        scale: pixelRatio,
        useCORS: true,
        allowTaint: true,
        backgroundColor,
        logging: false,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 1280,
      });

      finalDataUrl = canvas.toDataURL('image/png');
      if (finalDataUrl && finalDataUrl.startsWith('data:image/png')) {
        const res = await fetch(finalDataUrl);
        blob = await res.blob();
      }
    } catch (h2cErr) {
      console.warn('html2canvas capture failed, trying html-to-image fallback...', h2cErr);
    }

    // 4. Fallback to html-to-image if html2canvas didn't produce a blob
    if (!blob) {
      try {
        finalDataUrl = await toPng(targetElement, {
          quality: 0.98,
          pixelRatio,
          backgroundColor,
          cacheBust: true,
          filter: (node) => {
            if (node instanceof HTMLElement && node.classList.contains('no-export')) {
              return false;
            }
            return true;
          },
        });

        if (finalDataUrl) {
          const res = await fetch(finalDataUrl);
          blob = await res.blob();
        }
      } catch (e1) {
        console.warn('html-to-image also failed:', e1);
      }
    }

    // Restore original element styles immediately
    targetElement.style.transform = originalTransform;
    targetElement.style.transformOrigin = originalTransformOrigin;
    targetElement.style.maxWidth = originalMaxWidth;

    if (!blob || !finalDataUrl) {
      throw new Error('이미지 캡처 생성에 실패했습니다.');
    }

    // 5. Trigger download
    const safeFileName = fileName.endsWith('.png') ? fileName : `${fileName}.png`;
    try {
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = safeFileName;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();

      setTimeout(() => {
        try {
          if (document.body.contains(link)) {
            document.body.removeChild(link);
          }
          URL.revokeObjectURL(objectUrl);
        } catch (_) {}
      }, 2000);
    } catch (dlErr) {
      console.warn('Direct blob click fallback to dataUrl...', dlErr);
      const link = document.createElement('a');
      link.href = finalDataUrl;
      link.download = safeFileName;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) document.body.removeChild(link);
      }, 2000);
    }

    return { success: true, dataUrl: finalDataUrl };
  } catch (error) {
    // Ensure styles are restored on error
    targetElement.style.transform = originalTransform;
    targetElement.style.transformOrigin = originalTransformOrigin;
    targetElement.style.maxWidth = originalMaxWidth;

    console.error('downloadElementAsImage Error:', error);
    return { success: false, error };
  }
}
