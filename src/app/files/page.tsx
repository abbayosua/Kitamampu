"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileIcon,
  Download,
  ExternalLink,
  RefreshCw,
  HardDrive,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import KitabisaLogo from "@/components/atoms/KitabisaLogo";

interface BlobFile {
  url: string;
  pathname: string;
  size: number;
  uploadedAt: string;
  contentType?: string;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function getFileExtension(pathname: string): string {
  const ext = pathname.split(".").pop()?.toLowerCase() || "";
  return ext;
}

function isImage(contentType?: string): boolean {
  return contentType?.startsWith("image/") || false;
}

export default function FilesPage() {
  const [files, setFiles] = useState<BlobFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFiles = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/files");
      const data = await res.json();
      if (data.files) {
        setFiles(data.files);
      } else {
        setError(data.error || "Gagal memuat file");
      }
    } catch {
      setError("Gagal menghubungi server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#00AEF0] text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-center justify-between h-[60px]">
            <div className="flex items-center gap-4">
              <Link href="/">
                <KitabisaLogo className="h-7" />
              </Link>
              <span className="text-sm font-medium text-white/70">
                / Admin
              </span>
            </div>
            <Link href="/">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/10 text-sm font-medium gap-2"
              >
                <ArrowLeft size={16} />
                Kembali
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        {/* Title */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#404040]">
              Uploaded Files
            </h1>
            <p className="text-sm text-[#999] mt-1">
              Daftar semua file yang diupload melalui Kitabisa
            </p>
          </div>
          <Button
            onClick={fetchFiles}
            disabled={loading}
            variant="outline"
            className="gap-2 text-sm"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && files.length === 0 && !error && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <HardDrive size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-[#404040] mb-2">
              Belum ada file
            </h3>
            <p className="text-sm text-[#999] max-w-md mx-auto">
              File akan muncul di sini setelah user upload melalui tombol
              &quot;Donasi Sekarang&quot; di halaman utama.
            </p>
            <Link href="/">
              <Button className="mt-4 bg-[#00AEF0] hover:bg-[#0099cc] text-white rounded-full text-sm">
                Ke Halaman Utama
              </Button>
            </Link>
          </div>
        )}

        {/* Loading */}
        {loading && files.length === 0 && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 h-16 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* File List */}
        {files.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-[#666] uppercase tracking-wide">
              <div className="col-span-5 md:col-span-5">File</div>
              <div className="col-span-2 hidden md:block">Tipe</div>
              <div className="col-span-2">Ukuran</div>
              <div className="col-span-3 md:col-span-2">Tanggal Upload</div>
              <div className="col-span-2">Aksi</div>
            </div>

            {/* File Rows */}
            {files.map((file) => {
              const ext = getFileExtension(file.pathname);
              return (
                <div
                  key={file.url}
                  className="grid grid-cols-12 gap-2 items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  {/* File name + preview */}
                  <div className="col-span-5 md:col-span-5 flex items-center gap-3 min-w-0">
                    {isImage(file.contentType) ? (
                      <img
                        src={file.url}
                        alt={file.pathname}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#eef9fd] flex items-center justify-center flex-shrink-0">
                        <FileIcon size={18} className="text-[#00AEF0]" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#404040] truncate">
                        {file.pathname}
                      </p>
                      <p className="text-xs text-[#999] truncate md:hidden">
                        {ext.toUpperCase()} &middot; {formatBytes(file.size)}
                      </p>
                    </div>
                  </div>

                  {/* Type */}
                  <div className="col-span-2 hidden md:block">
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-2 py-0.5 rounded">
                      {ext.toUpperCase() || "FILE"}
                    </span>
                  </div>

                  {/* Size */}
                  <div className="col-span-2 text-sm text-[#666]">
                    {formatBytes(file.size)}
                  </div>

                  {/* Date */}
                  <div className="col-span-3 md:col-span-2 text-sm text-[#999]">
                    {formatDate(file.uploadedAt)}
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 flex items-center gap-1">
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 hover:text-[#00AEF0] transition-colors"
                      title="Buka"
                    >
                      <ExternalLink size={15} />
                    </a>
                    <a
                      href={file.url}
                      download
                      className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 hover:text-[#00AEF0] transition-colors"
                      title="Download"
                    >
                      <Download size={15} />
                    </a>
                  </div>
                </div>
              );
            })}

            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-xs text-[#999]">
              Total: {files.length} file
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
