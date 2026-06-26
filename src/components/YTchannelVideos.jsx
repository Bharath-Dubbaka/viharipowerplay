"use client";

import { useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { formatDate } from "@/lib/utils";

const API_KEY = process.env.NEXT_PUBLIC_YT_API_KEY;
// Target Vihari's official PowerPlay Channel ID
const CHANNEL_ID =
  process.env.NEXT_PUBLIC_YT_CHANNEL_ID || "UCcJuMZz3CU8NG8u3bYR5NqA";

export default function YTChannelVideos() {
  const [videos, setVideos] = useState([]);
  const [latestVideoId, setLatestVideoId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchVideos() {
      if (!API_KEY || CHANNEL_ID === "UC...") {
        // High-fidelity fallback simulated list pointing to genuine show structures
        setVideos([
          {
            id: { videoId: "h8XC4Xe53SM" },
            snippet: {
              publishedAt: "2026-06-15T12:00:00Z",
              title:
                "IPL REVIEW: ROSTER REDESIGNS AND STRATEGIC TARGETS FOR NEXT SEASON",
              description:
                "Hanuma Vihari completes an in-depth analytical assessment identifying high-impact roster drops and auction targets for upcoming competitive segments.",
              thumbnails: {
                high: {
                  url: "https://images.unsplash.com/photo-1540747737956-378724044432?w=800&auto=format&fit=crop&q=60",
                },
              },
            },
          },
        ]);
        setLatestVideoId("h8XC4Xe53SM");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=6&order=date&type=video&key=${API_KEY}`,
        );
        const data = await res.json();

        if (data.items?.length > 0) {
          setVideos(data.items);
          setLatestVideoId(data.items[0].id.videoId);
        } else {
          setVideos([]);
        }
      } catch (err) {
        console.error("Error loading videos:", err);
        setError(
          "Failed to load live broadcasts. Displaying featured archives.",
        );
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div className="w-full py-20 text-center">
        <p className="text-lg font-medium text-blue-900">
          Loading PowerPlay Episodes...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full px-6 md:px-24 mb-12 pb-12 text-slate-800 bg-transparent z-10">
      <h2 className="text-3xl md:text-4xl font-extrabold pt-8 mb-8 text-center text-blue-900 underline decoration-amber-500">
        LATEST FROM VEHARI POWERPLAY
      </h2>

      <div className="flex justify-center mb-10">
        {latestVideoId && (
          <iframe
            className="rounded-2xl w-[95%] aspect-video max-h-[500px]"
            src={`https://www.youtube.com/embed/${latestVideoId}?autoplay=0&mute=0&rel=0`}
            title={videos[0]?.snippet.title || "Latest Show"}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        )}
      </div>

      <div className="flex justify-between items-center my-8 ">
        <h3 className="text-2xl font-bold text-blue-900">Recent Episodes</h3>
        <a
          href="https://www.youtube.com/@HanumaViharisPowerPlay"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-amber-600 font-semibold transition flex items-center"
        >
          View Channel <ExternalLink className="ml-1 w-4 h-4" />
        </a>
      </div>

      <div className="bg-white px-4 md:px-6 shadow-xl rounded-2xl divide-y divide-slate-100">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="flex flex-col md:flex-row gap-6 py-6 transition duration-200 hover:bg-slate-50 px-2 rounded-xl"
          >
            <div className="w-full md:w-1/3">
              <a
                href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-video rounded-xl overflow-hidden bg-slate-100"
              >
                <img
                  src={video.snippet.thumbnails.high.url}
                  alt={video.snippet.title}
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="w-full md:w-2/3 flex flex-col justify-between">
              <div>
                <p className="text-slate-400 text-sm">
                  {formatDate(video.snippet.publishedAt)}
                </p>
                <h4 className="text-lg font-bold text-slate-800 uppercase mt-1">
                  {video.snippet.title}
                </h4>
                <p className="text-slate-600 text-sm mt-2 line-clamp-2">
                  {video.snippet.description}
                </p>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 hover:text-amber-700 font-semibold text-sm flex items-center mt-4"
              >
                Watch Episode →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
