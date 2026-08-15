// Certificate Exporter to high-res PNG image
import { toPng } from 'html-to-image';

export async function exportCertificateAsPng(elementId, filename = "ForeverUs-Milestone-Certificate.png") {
  const node = document.getElementById(elementId);
  if (!node) {
    console.error("Certificate element not found:", elementId);
    return false;
  }

  try {
    // Generate image with high pixel density for sharp printing & sharing
    const dataUrl = await toPng(node, {
      quality: 0.98,
      pixelRatio: 2.5,
      cacheBust: true,
      style: {
        borderRadius: '16px'
      }
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (error) {
    console.error('Error exporting certificate as PNG:', error);
    return false;
  }
}
