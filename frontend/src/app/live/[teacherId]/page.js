"use client";

import { useCallback, useEffect, useState } from "react";
import { Radio, Clock, FileText } from "lucide-react";
import { getLiveContent } from "@/services/content.service";
import Image from "next/image";

export default function LivePage({ params }) {
  const [content, setContent] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const fetchContent = useCallback(async () => {
    try {
      const data = await getLiveContent(params.teacherId);
      setContent(data);
      setCurrentIndex(0);
    } catch (error) {
      console.log(error);
    }
  }, [params.teacherId]);

 useEffect(() => {
  const loadContent = async () => {
    await fetchContent();
  };

    const refreshInterval = setInterval(() => {
      fetchContent();
    }, 5000);

    return () => clearInterval(refreshInterval);
  }, [fetchContent]);

  useEffect(() => {
    if (content.length === 0) return;

    const rotationTime =
      (content[currentIndex]?.rotationDuration || 10) * 1000;

    const rotationInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % content.length);
    }, rotationTime);

    return () => clearInterval(rotationInterval);
  }, [content, currentIndex]);

  if (content.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-6">
            <FileText size={42} />
          </div>

          <h1 className="text-5xl font-bold">No Active Content</h1>

          <p className="text-gray-400 mt-4 text-lg">
            Approved broadcasting content will appear here.
          </p>
        </div>
      </div>
    );
  }

  const item = content[currentIndex];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-red-500 font-bold flex items-center gap-2">
            <Radio size={18} />
            LIVE BROADCASTING
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Content Broadcasting System
          </h1>
        </div>

        <div className="bg-white/10 px-5 py-3 rounded-2xl text-sm flex items-center gap-2">
          <Clock size={18} />
          Auto refresh every 5 sec
        </div>
      </div>

      <div className="bg-zinc-900 rounded-4xl border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/10">
          <h2 className="text-5xl font-bold">{item.title}</h2>

          <p className="text-2xl text-gray-400 mt-3">{item.subject}</p>

          <p className="text-gray-300 text-lg mt-5">
            {item.description || "No description provided."}
          </p>
        </div>

        <div className="p-8">
          {item.fileUrl?.match(/\.(jpg|jpeg|png|webp)$/i) && (
            <div className="relative w-full h-[65vh] rounded-3xl bg-black overflow-hidden">
              <Image
                src={`http://localhost:5000${item.fileUrl}`}
                alt={item.title}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          )}

          {item.fileUrl?.match(/\.(mp4)$/i) && (
            <video
              autoPlay
              muted
              controls
              className="w-full max-h-[65vh] rounded-3xl bg-black"
            >
              <source src={`http://localhost:5000${item.fileUrl}`} />
            </video>
          )}

          {item.fileUrl?.match(/\.(pdf|ppt|pptx)$/i) && (
            <div className="bg-white text-black p-10 rounded-3xl text-center">
              <FileText size={60} className="mx-auto mb-4" />

              <h3 className="text-3xl font-bold mb-4">
                Document Content
              </h3>

              <a
                href={`http://localhost:5000${item.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-white px-6 py-3 rounded-xl font-semibold"
              >
                Open Document
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {content.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? "w-10 bg-white" : "w-2 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}