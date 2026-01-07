import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { faFile } from "@fortawesome/free-solid-svg-icons";


export default function Home() {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔌 PLACEHOLDER API IA
    // Ici tu enverras :
    // - text
    // - file
    // - image
    // vers ton backend ou service IA
    // Exemple : FormData + fetch()

    navigate("/result", {
      state: {
        text,
        file,
        image,
      },
    });
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm p-6 md:p-10">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-black">
            ClearText
          </h1>
          <p className="mt-2 text-neutral-600 text-sm md:text-base">
            Simplifiez instantanément vos textes et documents complexes
          </p>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex space-x-5">
            {/* File upload */}
            <label htmlFor="file" className="grid w-12 h-12 bg-gray-500 rounded-lg hover:scale-110 duration-300 text-neutral-700">
              <FontAwesomeIcon icon={faFile} className="place-self-center"/>
            </label>
            <input
              id="file"
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />

            {/* Camera / Image upload */}
            <label htmlFor="camera" className="grid w-12 h-12 bg-gray-500 rounded-lg hover:scale-110 duration-300 text-neutral-700">
              <FontAwesomeIcon icon={faCamera} className="place-self-center"/>
            </label>
            <input
              id="camera"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => setImage(e.target.files[0])}
              className="hidden"
            />

            {/* Text input */}
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Collez ou saisissez votre texte ici..."
              className="w-10/12 h-16 rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-3 text-sm text-black"
            />            
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!text && !file && !image}
            className="w-full rounded-xl bg-black py-3 text-white font-medium transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Simplifier le contenu
          </button>
        </form>

        {/* Footer */}
        <footer className="mt-10 text-center text-xs text-neutral-500">
          ClearText — simplicité, clarté, efficacité
        </footer>
      </div>
    </div>
  );
}
