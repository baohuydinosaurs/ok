export function detectCapabilities() {
  const canvas = document.createElement('canvas');
  let gl = null;
  try { gl = canvas.getContext('webgl2') || canvas.getContext('webgl'); } catch { /* Restricted WebGL is a supported fallback state. */ }
  let gpu = gl ? 'GPU details restricted by browser' : 'WebGL unavailable';

  if (gl) {
    try {
      const extension = gl.getExtension('WEBGL_debug_renderer_info');
      if (extension) gpu = gl.getParameter(extension.UNMASKED_RENDERER_WEBGL);
    } catch {
      // GPU identification is optional and may be blocked by privacy settings.
    } finally {
      // Release this probe context before the actual scene renderer is created.
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  }

  const cores = navigator.hardwareConcurrency || 0;
  const memory = navigator.deviceMemory || 0;
  const mobile = matchMedia('(pointer:coarse)').matches ||
    /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);

  let recommendation = 'MEDIUM';
  if (!gl || mobile || (cores && cores <= 4) || (memory && memory <= 4)) {
    recommendation = 'LIGHT';
  } else if (cores >= 16 && memory >= 12) {
    recommendation = 'SUPER ULTRA';
  } else if (cores >= 12 && memory >= 8) {
    recommendation = 'ULTRA';
  } else if (cores >= 8 && memory >= 8) {
    recommendation = 'STRONG';
  }

  return { gpu, cores, memory, mobile, recommendation };
}
