"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CldUploadWidget } from "next-cloudinary";
import { X, Trash2, Video, Image as ImageIcon } from "lucide-react";

interface IPhoto {
  publicId: string;
  url: string;
}

interface Album {
  _id: string;
  couplesNames: string;
  location: string;
  eventType: string;
  coverPhotoUrl: string;
  photosUrls: IPhoto[];
  createdAt: string;
}

interface Film {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  createdAt: string;
}

const EVENT_TYPES = [
  "Marriage",
  "Engagement",
  "Baby Shower",
  "Couple Portrait",
  "Anniversary",
  "Maternity",
  "Corporate Event",
  "Pre-Wedding Shoot",
  "Graduation",
  "Other"
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"albums" | "films">("albums");
  
  // Album State
  const [albums, setAlbums] = useState<Album[]>([]);
  const [isAlbumsLoading, setIsAlbumsLoading] = useState(true);
  const [albumFormData, setAlbumFormData] = useState({
    couplesNames: "",
    location: "",
    eventType: "Marriage",
  });
  const [uploadedPhotos, setUploadedPhotos] = useState<IPhoto[]>([]);
  const [coverPhotoUrl, setCoverPhotoUrl] = useState<string>("");
  const [isSavingAlbum, setIsSavingAlbum] = useState(false);
  const [uploadKey, setUploadKey] = useState(0);

  // Film State
  const [films, setFilms] = useState<Film[]>([]);
  const [isFilmsLoading, setIsFilmsLoading] = useState(true);
  const [filmFormData, setFilmFormData] = useState({
    title: "",
    description: "",
    videoUrl: "",
    thumbnailUrl: "",
  });
  const [isSavingFilm, setIsSavingFilm] = useState(false);
  const [filmUploadKey, setFilmUploadKey] = useState(0);

  // Fetch data on mount
  useEffect(() => {
    fetchAlbums();
    fetchFilms();
  }, []);

  const fetchAlbums = async () => {
    try {
      const res = await fetch("/api/albums");
      if (res.ok) {
        const data = await res.json();
        setAlbums(data);
      }
    } catch (error) {
      console.error("Failed to fetch albums:", error);
    } finally {
      setIsAlbumsLoading(false);
    }
  };

  const fetchFilms = async () => {
    try {
      const res = await fetch("/api/films");
      if (res.ok) {
        const data = await res.json();
        setFilms(data);
      }
    } catch (error) {
      console.error("Failed to fetch films:", error);
    } finally {
      setIsFilmsLoading(false);
    }
  };

  const handleAlbumInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAlbumFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilmInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFilmFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumFormData.couplesNames || !albumFormData.location || !albumFormData.eventType || uploadedPhotos.length === 0) {
      alert("Please fill in all fields and upload at least one photo.");
      return;
    }
    const coverPhoto = coverPhotoUrl || uploadedPhotos[0]?.url;
    setIsSavingAlbum(true);
    try {
      const res = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...albumFormData,
          coverPhotoUrl: coverPhoto,
          photosUrls: uploadedPhotos
        }),
      });
      if (res.ok) {
        setAlbumFormData({ couplesNames: "", location: "", eventType: "Marriage" });
        setUploadedPhotos([]);
        setCoverPhotoUrl("");
        setUploadKey(prev => prev + 1);
        fetchAlbums();
      } else {
        const errorData = await res.json();
        alert(`Failed to save album: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Save error:", error);
    } finally {
      setIsSavingAlbum(false);
    }
  };

  const handleSaveFilm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filmFormData.title || !filmFormData.description || !filmFormData.videoUrl) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSavingFilm(true);
    try {
      const res = await fetch("/api/films", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(filmFormData),
      });
      if (res.ok) {
        setFilmFormData({ title: "", description: "", videoUrl: "", thumbnailUrl: "" });
        setFilmUploadKey(prev => prev + 1);
        fetchFilms();
      } else {
        const errorData = await res.json();
        alert(`Failed to save film: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Save error:", error);
    } finally {
      setIsSavingFilm(false);
    }
  };

  const handleDeleteAlbum = async (id: string) => {
    if (!confirm("Are you sure you want to delete this album?")) return;
    try {
      const res = await fetch(`/api/albums/${id}`, { method: "DELETE" });
      if (res.ok) fetchAlbums();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleDeleteFilm = async (id: string) => {
    if (!confirm("Are you sure you want to delete this film?")) return;
    try {
      const res = await fetch(`/api/films/${id}`, { method: "DELETE" });
      if (res.ok) fetchFilms();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="min-h-screen flex bg-secondary/20">
      {/* Sidebar */}
      <aside className="w-64 bg-background border-r border-border flex-col p-6 hidden md:flex h-screen sticky top-0">
        <div className="mb-10">
          <Link href="/" className="font-heading text-xl font-bold tracking-widest uppercase text-foreground">
            Golden Aura
          </Link>
          <span className="block text-xs font-sans text-muted-foreground uppercase tracking-widest mt-1">Admin Panel</span>
        </div>
        <nav className="flex flex-col space-y-2 flex-grow">
          <button 
            onClick={() => setActiveTab("albums")}
            className={`flex items-center gap-3 font-sans text-sm px-4 py-3 rounded-md transition-all ${
              activeTab === "albums" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            }`}
          >
            <ImageIcon size={18} /> Manage Albums
          </button>
          <button 
            onClick={() => setActiveTab("films")}
            className={`flex items-center gap-3 font-sans text-sm px-4 py-3 rounded-md transition-all ${
              activeTab === "films" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            }`}
          >
            <Video size={18} /> Manage Films
          </button>
          <div className="pt-8 border-t border-border mt-4">
            <Link href="/photography" className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2">
              View Photography
            </Link>
            <Link href="/films" className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2">
              View Films
            </Link>
            <Link href="/" className="flex items-center gap-3 font-sans text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 mt-4">
              Back to Home
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto min-h-screen">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8 md:hidden">
            <h1 className="font-heading text-2xl text-foreground">Admin Panel</h1>
            <div className="flex gap-4">
              <button onClick={() => setActiveTab("albums")} className={activeTab === "albums" ? "text-primary font-bold" : ""}>Albums</button>
              <button onClick={() => setActiveTab("films")} className={activeTab === "films" ? "text-primary font-bold" : ""}>Films</button>
            </div>
          </div>
          
          <h1 className="font-heading text-3xl md:text-4xl mb-8 hidden md:block text-foreground">
            {activeTab === "albums" ? "Manage Albums" : "Manage Films"}
          </h1>

          {activeTab === "albums" ? (
            <>
              {/* Album Upload Form */}
              <section className="bg-background rounded-2xl shadow-sm border border-border p-6 md:p-8 mb-12">
                <h2 className="font-sans text-xl font-medium mb-6 text-foreground">Create New Album</h2>
                <form onSubmit={handleSaveAlbum} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Couple's Names / Title</label>
                    <input type="text" name="couplesNames" value={albumFormData.couplesNames} onChange={handleAlbumInputChange} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" placeholder="e.g. Emma & James" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Location</label>
                    <input type="text" name="location" value={albumFormData.location} onChange={handleAlbumInputChange} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" placeholder="e.g. Lake Como, Italy" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Event Type</label>
                    <select name="eventType" value={albumFormData.eventType} onChange={handleAlbumInputChange} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground appearance-none">
                      {EVENT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Photos</label>
                    <CldUploadWidget 
                      key={uploadKey}
                      uploadPreset="golden_aura_uploads" 
                        options={{ 
                          multiple: true, 
                          maxFiles: 50,
                          sources: ["local", "url", "camera"],
                        clientAllowedFormats: ["jpg", "png", "jpeg", "webp", "heic"]
                      }} 
                      onSuccess={(result: any) => {
                        if (result.info) {
                          const newPhoto = { 
                            publicId: result.info.public_id, 
                            url: result.info.secure_url 
                          };
                          setUploadedPhotos(prev => {
                            if (prev.some(p => p.publicId === newPhoto.publicId)) return prev;
                            return [...prev, newPhoto];
                          });
                          if (!coverPhotoUrl) setCoverPhotoUrl(newPhoto.url);
                        }
                      }}
                      onQueuesEnd={(result, { widget }) => {
                        widget.close();
                      }}
                    >
                      {({ open }) => (
                        <button type="button" onClick={() => open()} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 hover:bg-secondary/50 text-foreground font-medium transition-all">
                          Upload Photos to Gallery
                        </button>
                      )}
                    </CldUploadWidget>
                  </div>

                  {uploadedPhotos.length > 0 && (
                    <div className="md:col-span-2 mt-4">
                      <p className="font-sans text-sm text-foreground mb-3">Select Cover Photo:</p>
                      <div className="flex overflow-x-auto gap-4 pb-4">
                        {uploadedPhotos.map((photo) => (
                          <div key={photo.publicId} className="relative flex-shrink-0 group">
                            <div onClick={() => setCoverPhotoUrl(photo.url)} className={`relative w-24 h-32 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${coverPhotoUrl === photo.url ? "border-primary shadow-md" : "border-transparent opacity-70"}`}>
                              <img src={photo.url} alt="Uploaded" className="w-full h-full object-cover" />
                              {coverPhotoUrl === photo.url && <div className="absolute inset-0 bg-primary/20 flex items-center justify-center"><span className="bg-primary text-primary-foreground text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">Cover</span></div>}
                            </div>
                            <button type="button" onClick={(e) => { e.stopPropagation(); const newPhotos = uploadedPhotos.filter(p => p.publicId !== photo.publicId); setUploadedPhotos(newPhotos); if (coverPhotoUrl === photo.url) setCoverPhotoUrl(newPhotos[0]?.url || ""); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"><X size={14} /></button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="md:col-span-2 pt-4 flex justify-end">
                    <button type="submit" disabled={isSavingAlbum} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg transition-colors disabled:opacity-50">
                      {isSavingAlbum ? "Saving..." : "Save Album"}
                    </button>
                  </div>
                </form>
              </section>

              {/* Album List */}
              <section>
                <h2 className="font-sans text-xl font-medium mb-6 text-foreground">Saved Albums</h2>
                {isAlbumsLoading ? <p>Loading albums...</p> : albums.length === 0 ? <p className="text-muted-foreground italic">No albums yet.</p> : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {albums.map((album) => (
                      <div key={album._id} className="bg-background rounded-2xl border border-border overflow-hidden shadow-sm flex flex-col group">
                        <div className="relative aspect-[4/3]"><img src={album.coverPhotoUrl} alt={album.couplesNames} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                        <div className="p-5 flex-1 flex flex-col">
                          <h3 className="font-heading text-lg font-semibold mb-1">{album.couplesNames}</h3>
                          <p className="font-sans text-xs font-medium text-primary uppercase tracking-widest mb-1">{album.eventType}</p>
                          <p className="font-sans text-sm text-muted-foreground mb-4">{album.location}</p>
                          <button onClick={() => handleDeleteAlbum(album._id)} className="mt-auto text-red-500 hover:bg-red-500 hover:text-white border border-red-200 py-2 rounded-md transition-all">Delete Album</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          ) : (
            <>
              {/* Film Upload Form */}
              <section className="bg-background rounded-2xl shadow-sm border border-border p-6 md:p-8 mb-12">
                <h2 className="font-sans text-xl font-medium mb-6 text-foreground">Add New Film</h2>
                <form onSubmit={handleSaveFilm} className="grid grid-cols-1 gap-6">
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Film Title</label>
                    <input type="text" name="title" value={filmFormData.title} onChange={handleFilmInputChange} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" placeholder="e.g. Eternity in a Moment" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="font-sans text-sm text-foreground">Description</label>
                    <textarea name="description" value={filmFormData.description} onChange={handleFilmInputChange} className="border border-border rounded-lg px-4 py-3 bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground min-h-[100px]" placeholder="A short description of the film..." />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col space-y-2">
                      <label className="font-sans text-sm text-foreground">Film Video</label>
                      <CldUploadWidget 
                        key={`video-${filmUploadKey}`}
                        uploadPreset="golden_aura_uploads" 
                        options={{ 
                          sources: ["local"],
                          resourceType: "video",
                          clientAllowedFormats: ["mp4", "mov", "avi", "webm"],
                          maxFiles: 1
                        }} 
                        onSuccess={(result: any) => {
                          if (result.info) {
                            setFilmFormData(prev => ({ ...prev, videoUrl: result.info.secure_url }));
                          }
                        }}
                      >
                        {({ open }) => (
                          <button 
                            type="button" 
                            onClick={() => open()} 
                            className={`border border-border rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                              filmFormData.videoUrl ? "bg-green-50 text-green-700 border-green-200" : "bg-secondary/30 hover:bg-secondary/50 text-foreground"
                            }`}
                          >
                            {filmFormData.videoUrl ? "Video Uploaded ✓" : "Upload Film Video"}
                          </button>
                        )}
                      </CldUploadWidget>
                      {filmFormData.videoUrl && <p className="text-[10px] text-muted-foreground truncate">{filmFormData.videoUrl}</p>}
                    </div>

                    <div className="flex flex-col space-y-2">
                      <label className="font-sans text-sm text-foreground">Thumbnail Image (Optional)</label>
                      <CldUploadWidget 
                        key={`thumb-${filmUploadKey}`}
                        uploadPreset="golden_aura_uploads" 
                        options={{ 
                          sources: ["local", "url", "camera"],
                          resourceType: "image",
                          clientAllowedFormats: ["jpg", "png", "jpeg", "webp"],
                          maxFiles: 1
                        }} 
                        onSuccess={(result: any) => {
                          if (result.info) {
                            setFilmFormData(prev => ({ ...prev, thumbnailUrl: result.info.secure_url }));
                          }
                        }}
                      >
                        {({ open }) => (
                          <button 
                            type="button" 
                            onClick={() => open()} 
                            className={`border border-border rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                              filmFormData.thumbnailUrl ? "bg-green-50 text-green-700 border-green-200" : "bg-secondary/30 hover:bg-secondary/50 text-foreground"
                            }`}
                          >
                            {filmFormData.thumbnailUrl ? "Thumbnail Uploaded ✓" : "Upload Thumbnail"}
                          </button>
                        )}
                      </CldUploadWidget>
                      {filmFormData.thumbnailUrl && <p className="text-[10px] text-muted-foreground truncate">{filmFormData.thumbnailUrl}</p>}
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <button type="submit" disabled={isSavingFilm} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg transition-colors disabled:opacity-50">
                      {isSavingFilm ? "Saving..." : "Save Film"}
                    </button>
                  </div>
                </form>
              </section>

              {/* Film List */}
              <section>
                <h2 className="font-sans text-xl font-medium mb-6 text-foreground">Saved Films</h2>
                {isFilmsLoading ? <p>Loading films...</p> : films.length === 0 ? <p className="text-muted-foreground italic">No films yet.</p> : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {films.map((film) => (
                      <div key={film._id} className="bg-background rounded-2xl border border-border overflow-hidden shadow-sm flex flex-col group">
                        <div className="relative aspect-video bg-black">
                          {film.videoUrl.endsWith('.mp4') ? (
                            <video src={film.videoUrl} className="w-full h-full object-cover opacity-80" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-secondary/20"><Video className="text-muted-foreground" size={48} /></div>
                          )}
                        </div>
                        <div className="p-6">
                          <h3 className="font-heading text-xl font-semibold mb-2">{film.title}</h3>
                          <p className="font-sans text-sm text-muted-foreground mb-6 line-clamp-2">{film.description}</p>
                          <button onClick={() => handleDeleteFilm(film._id)} className="w-full text-red-500 hover:bg-red-500 hover:text-white border border-red-200 py-2 rounded-md transition-all flex items-center justify-center gap-2">
                            <Trash2 size={16} /> Delete Film
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
