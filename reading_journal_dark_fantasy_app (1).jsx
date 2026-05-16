// CLOUD READY VERSION ✨
// Diese Version kann später mit Firebase, Supabase oder einer eigenen Datenbank verbunden werden,
// damit deine Bücher automatisch zwischen Handy, Tablet und PC synchronisiert werden.

import { useState, useEffect } from 'react';

export default function ReadingJournal() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: 'Fantasy',
    status: 'Gelesen',
    format: 'Paper',
    rating: 0,
    owned: false,
    notes: '',
    cover: '',
  });

  useEffect(() => {
    const savedBooks = localStorage.getItem('darkFantasyBooks');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkFantasyBooks', JSON.stringify(books));
  }, [books]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm({ ...form, cover: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const addBook = () => {
    if (!form.title || !form.author) return;

    setBooks([{ ...form }, ...books]);

    setForm({
      title: '',
      author: '',
      genre: 'Fantasy',
      status: 'Gelesen',
      format: 'Paper',
      rating: 0,
      owned: false,
      notes: '',
      cover: '',
    });
  };

  const readBooks = books.filter((b) => b.status === 'Gelesen').length;
  const readingBooks = books.filter((b) => b.status === 'Am Lesen').length;
  const ownedBooks = books.filter((b) => b.owned).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#120014] via-[#1b001f] to-[#2d011d] text-[#f7d38f] p-6 md:p-10 font-serif">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 bg-[#160016]/80 border border-[#7d4b62] rounded-[35px] p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h2 className="text-3xl font-bold text-[#f2c46d] mb-2">
                ☁ Cloud Sync & Benutzerkonto
              </h2>

              <p className="text-[#c28da5] max-w-2xl leading-relaxed">
                Diese App ist vorbereitet für automatische Synchronisierung zwischen Handy, Tablet und Desktop.
                Später kannst du dich mit E-Mail & Passwort anmelden und deine gesamte Bibliothek sicher online speichern.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button className="px-6 py-3 rounded-2xl bg-[#d4a85c] text-[#1b001f] font-bold shadow-xl hover:scale-105 transition-all">
                Login
              </button>

              <button className="px-6 py-3 rounded-2xl border border-[#7d4b62] hover:bg-white/5 transition-all">
                Konto erstellen
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-wide flex items-center gap-3">
              📖 Reading Journal
            </h1>
            <p className="mt-3 text-[#c792a7] text-lg">
              Dein persönliches Dark Romance & Fantasy Bücherarchiv.
            </p>
          </div>

          <div className="bg-[#1a001d]/80 border border-[#73415c] rounded-3xl px-6 py-4 shadow-2xl backdrop-blur-md">
            <p className="text-sm text-[#b07b92] uppercase tracking-widest">
              Gespeicherte Bücher
            </p>
            <h2 className="text-4xl font-bold mt-2">{books.length}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="bg-[#180018]/80 border border-[#6d3a53] rounded-3xl p-6 shadow-2xl">
            <p className="text-sm text-[#b07b92] uppercase tracking-widest">Gelesen</p>
            <h2 className="text-4xl font-bold mt-2">{readBooks}</h2>
          </div>

          <div className="bg-[#180018]/80 border border-[#6d3a53] rounded-3xl p-6 shadow-2xl">
            <p className="text-sm text-[#b07b92] uppercase tracking-widest">Am Lesen</p>
            <h2 className="text-4xl font-bold mt-2">{readingBooks}</h2>
          </div>

          <div className="bg-[#180018]/80 border border-[#6d3a53] rounded-3xl p-6 shadow-2xl">
            <p className="text-sm text-[#b07b92] uppercase tracking-widest">Im Besitz</p>
            <h2 className="text-4xl font-bold mt-2">{ownedBooks}</h2>
          </div>
        </div>

        <div className="bg-[#120012]/90 border border-[#7d4b62] rounded-[35px] p-8 md:p-10 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          <h2 className="text-4xl font-bold mb-10 text-[#f2c46d] tracking-wide">
            Neues Buch hinzufügen
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-[#dcb172]">Titel</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Titel des Buches"
                className="w-full bg-[#1b001f] border border-[#74405a] rounded-2xl px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#dcb172]">Autor/in</label>
              <input
                name="author"
                value={form.author}
                onChange={handleChange}
                placeholder="Autor/in"
                className="w-full bg-[#1b001f] border border-[#74405a] rounded-2xl px-4 py-3 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#dcb172]">Genre</label>
              <select
                name="genre"
                value={form.genre}
                onChange={handleChange}
                className="w-full bg-[#1b001f] border border-[#74405a] rounded-2xl px-4 py-3"
              >
                <option>Dark Romance</option>
                <option>Fantasy</option>
                <option>Grimdark Romance</option>
                <option>Reverse Harem</option>
                <option>Romantasy</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-[#dcb172]">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full bg-[#1b001f] border border-[#74405a] rounded-2xl px-4 py-3"
              >
                <option>Gelesen</option>
                <option>Am Lesen</option>
                <option>Wunschliste</option>
                <option>Abgebrochen</option>
              </select>
            </div>
          </div>

          <div className="mt-8">
            <label className="block mb-3 text-[#dcb172]">Format</label>

            <div className="flex flex-wrap gap-4">
              {['Paper', 'Kindle', 'Audio'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setForm({ ...form, format: item })}
                  className={`px-6 py-3 rounded-2xl border transition-all ${
                    form.format === item
                      ? 'bg-[#d4a85c] text-[#1b001f] border-[#d4a85c]'
                      : 'bg-[#1b001f] border-[#7b4f63]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <label className="block mb-3 text-[#dcb172]">Buchcover</label>

            <label className="border border-dashed border-[#7b4f63] rounded-3xl p-8 bg-[#160016] flex flex-col items-center justify-center cursor-pointer hover:bg-[#1c001f] transition-all">
              {form.cover ? (
                <img
                  src={form.cover}
                  alt="cover"
                  className="w-40 rounded-2xl shadow-2xl"
                />
              ) : (
                <>
                  <div className="text-5xl mb-4">🖼️</div>
                  <p>Bild auswählen</p>
                  <span className="text-sm text-[#b07b92] mt-2">
                    PNG oder JPG hochladen
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="hidden"
              />
            </label>
          </div>

          <div className="mt-8">
            <label className="block mb-3 text-[#dcb172]">Bewertung</label>

            <div className="flex gap-2 text-4xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setForm({ ...form, rating: star })}
                  className={star <= form.rating ? 'opacity-100' : 'opacity-30'}
                >
                  ⭐
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <input
              type="checkbox"
              name="owned"
              checked={form.owned}
              onChange={handleChange}
              className="w-6 h-6"
            />

            <label>Buch bereits in meinem Besitz</label>
          </div>

          <div className="mt-8">
            <label className="block mb-3 text-[#dcb172]">Notizen & Gedanken</label>

            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows={6}
              placeholder="Was hat dich emotional zerstört oder vollkommen begeistert?"
              className="w-full bg-[#1b001f] border border-[#74405a] rounded-3xl px-5 py-4 resize-none"
            />
          </div>

          <div className="flex justify-end mt-10">
            <button
              onClick={addBook}
              className="px-8 py-4 rounded-2xl bg-[#d4a85c] text-[#1b001f] font-bold text-lg hover:scale-105 transition-all shadow-2xl"
            >
              Buch speichern
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-14 mb-14">
          <div className="bg-[#160016]/90 border border-[#7d4b62] rounded-[30px] p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#f2c46d] mb-4">
              📊 Jahres-Challenge
            </h3>

            <div className="w-full bg-[#2a1026] rounded-full h-5 overflow-hidden">
              <div className="bg-[#d4a85c] h-full w-[42%]"></div>
            </div>

            <p className="mt-4 text-[#d8b6c3]">
              42 von 100 Büchern gelesen.
            </p>
          </div>

          <div className="bg-[#160016]/90 border border-[#7d4b62] rounded-[30px] p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#f2c46d] mb-4">
              🖤 Emotion Tracker
            </h3>

            <div className="flex flex-wrap gap-3">
              {['Zerstört', 'Besessen', 'Geheilt', 'Verliebt', 'Sprachlos'].map((emotion) => (
                <span
                  key={emotion}
                  className="px-4 py-2 rounded-full bg-[#2b0b2f] border border-[#7b4f63] text-sm"
                >
                  {emotion}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#160016]/90 border border-[#7d4b62] rounded-[30px] p-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#f2c46d] mb-4">
              🐉 Dragon Rider Theme
            </h3>

            <p className="text-[#d8b6c3] leading-relaxed">
              Mystisches Dark-Academia-Design inspiriert von Drachenreitern, Sturmhimmel und alten Bibliotheken.
            </p>
          </div>
        </div>

        <div className="bg-[#120012]/80 border border-[#7d4b62] rounded-[35px] p-8 shadow-2xl mb-14">
          <h2 className="text-4xl font-bold text-[#f2c46d] mb-8">
            ✨ Lieblingszitate
          </h2>

          <div className="grid gap-6">
            <div className="bg-[#1b001f] border border-[#5b3044] rounded-3xl p-6 italic text-[#e2c6d0] leading-relaxed">
              “A dragon without its rider is a tragedy. A rider without their dragon is dead.”
            </div>

            <textarea
              placeholder="Speichere deine liebsten Buchzitate..."
              rows={4}
              className="w-full bg-[#1b001f] border border-[#74405a] rounded-3xl px-5 py-4 resize-none"
            />
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-4xl font-bold mb-8 text-[#f2c46d]">
            Deine Bücher
          </h2>

          {books.length === 0 ? (
            <div className="bg-[#160016]/80 border border-[#7d4b62] rounded-3xl p-10 text-center text-[#b07b92] text-lg">
              Noch keine Bücher gespeichert.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {books.map((book, index) => (
                <div
                  key={index}
                  className="bg-[#160016]/90 border border-[#7d4b62] rounded-[32px] overflow-hidden shadow-2xl"
                >
                  <div className="h-[420px] bg-[#120012] overflow-hidden">
                    {book.cover ? (
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-7xl">
                        📚
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-3xl font-bold text-[#f7d38f] leading-tight">
                      {book.title}
                    </h3>

                    <p className="text-[#c28da5] mt-2 text-lg">
                      {book.author}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      <span className="px-3 py-1 rounded-full bg-[#2b0b2f] border border-[#7b4f63] text-sm">
                        {book.genre}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-[#2b0b2f] border border-[#7b4f63] text-sm">
                        {book.format}
                      </span>

                      <span className="px-3 py-1 rounded-full bg-[#2b0b2f] border border-[#7b4f63] text-sm">
                        {book.status}
                      </span>
                    </div>

                    <div className="mt-5 text-2xl">
                      {'⭐'.repeat(book.rating)}
                    </div>

                    <div className="mt-4 text-sm text-[#b07b92]">
                      {book.owned ? '✔ Bereits im Besitz' : '✖ Nicht im Besitz'}
                    </div>

                    {book.notes && (
                      <div className="mt-6 border-t border-[#442233] pt-4 text-[#d8b6c3] leading-relaxed">
                        {book.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
