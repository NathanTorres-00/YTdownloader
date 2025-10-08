import { useState } from 'react';
import { Download, AlertCircle, Loader2, Sparkles, Shield, Zap, Link2 } from 'lucide-react';

export default function YouTubeDownloader() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const extractVideoId = (url: string) => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (let pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleDownload = async () => {
    setError('');
    setSuccess('');
    
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      setError('Invalid YouTube URL. Please enter a valid YouTube video link.');
      return;
    }

    setLoading(true);

    try {
      // Using a third-party API service with CORS proxy
      const apiUrl = `https://corsproxy.io/?https://api.cobalt.tools/api/json`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: `https://www.youtube.com/watch?v=${videoId}`,
          vCodec: 'h264',
          vQuality: '720',
          aFormat: 'mp3',
          isAudioOnly: false
        })
      });

      const data = await response.json();

      if (data.status === 'redirect' || data.status === 'stream') {
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = data.url;
        link.download = `video_${videoId}.mp4`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        setSuccess('Download started! Check your downloads folder.');
      } else {
        setError(data.text || 'Unable to download video. The video might be private or restricted.');
      }
    } catch (err) {
      setError('Download service is currently unavailable. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 animate-gradient-xy"></div>

      {/* Floating Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      {/* Glassmorphic Card */}
      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 w-full max-w-2xl z-10 animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-full mb-4 shadow-lg animate-bounce-slow">
            <Download className="w-10 h-10 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">
            YouTube Downloader
          </h1>
          <p className="text-white/90 text-lg drop-shadow-md">
            Download your favorite videos in stunning quality ✨
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="url" className="block text-sm font-semibold text-white/90 mb-3">
              YouTube URL
            </label>
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                id="url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste your YouTube link here..."
                className="w-full pl-12 pr-4 py-4 backdrop-blur-md bg-white/20 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/60 focus:bg-white/25 transition-all duration-300 shadow-lg"
                disabled={loading}
              />
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 hover:from-red-600 hover:via-pink-600 hover:to-purple-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] group"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-lg">Processing...</span>
              </>
            ) : (
              <>
                <Download className="w-6 h-6 group-hover:animate-bounce" />
                <span className="text-lg">Download Video</span>
              </>
            )}
          </button>

          {error && (
            <div className="backdrop-blur-md bg-red-500/20 border-2 border-red-400/50 p-4 rounded-xl animate-slide-in">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-red-200 flex-shrink-0 mt-0.5" />
                <p className="text-white font-medium">{error}</p>
              </div>
            </div>
          )}

          {success && (
            <div className="backdrop-blur-md bg-green-500/20 border-2 border-green-400/50 p-4 rounded-xl animate-slide-in">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-green-200" />
                <p className="text-white font-medium">{success}</p>
              </div>
            </div>
          )}

          {/* Features Section */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
              <Zap className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">Lightning Fast</p>
            </div>
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
              <Sparkles className="w-8 h-8 text-purple-300 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">HD Quality</p>
            </div>
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300">
              <Shield className="w-8 h-8 text-green-300 mx-auto mb-2" />
              <p className="text-white font-semibold text-sm">100% Secure</p>
            </div>
          </div>

          {/* How to Use */}
          <div className="backdrop-blur-md bg-white/5 border border-white/20 rounded-xl p-5 mt-4">
            <h3 className="font-bold text-white mb-3 text-base flex items-center gap-2">
              <Download className="w-5 h-5" />
              How to use:
            </h3>
            <ol className="text-sm text-white/80 space-y-2 list-decimal list-inside">
              <li>Copy the YouTube video URL from your browser</li>
              <li>Paste it into the input field above</li>
              <li>Click "Download Video" and wait for processing</li>
              <li>Your download will start automatically</li>
            </ol>
          </div>

          <p className="text-xs text-white/60 text-center mt-6 italic">
            Note: Please respect copyright laws and only download videos you have permission to use.
          </p>
        </div>
      </div>
    </div>
  );
}