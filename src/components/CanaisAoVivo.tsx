import { useEffect, useState } from "react";

interface Canal {
  name: string;
  logo: string;
  url: string;
  group: string;
}

export default function CanaisAoVivo() {
  const [canais, setCanais] = useState<Canal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selecionado, setSelecionado] = useState<Canal | null>(null);

  useEffect(() => {
    const carregarCanais = async () => {
      try {
        const res = await fetch("http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus");
        const texto = await res.text();

        const canaisExtraidos: Canal[] = [];
        const linhas = texto.split("\n");

        for (let i = 0; i < linhas.length; i++) {
          if (linhas[i].includes("#EXTINF")) {
            const info = linhas[i];
            const logoMatch = info.match(/tvg-logo="(.*?)"/);
            const grupoMatch = info.match(/group-title="(.*?)"/);
            const nome = info.split(",").pop()?.trim() || "Canal sem nome";
            const url = linhas[i + 1]?.trim();

            if (url && url.startsWith("http")) {
              canaisExtraidos.push({
                name: nome,
                logo: logoMatch ? logoMatch[1] : "",
                group: grupoMatch ? grupoMatch[1] : "Outros",
                url,
              });
            }
          }
        }

        setCanais(canaisExtraidos);
      } catch (err) {
        console.error("Erro ao carregar lista M3U:", err);
      } finally {
        setLoading(false);
      }
    };

    carregarCanais();
  }, []);

  if (loading)
    return (
      <div className="text-center text-white mt-20 text-xl animate-pulse">
        Carregando canais ao vivo...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      {!selecionado ? (
        <>
          <h1 className="text-3xl font-bold mb-8 text-center">📡 Canais Ao Vivo</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {canais.map((canal, i) => (
              <div
                key={i}
                onClick={() => setSelecionado(canal)}
                className="cursor-pointer group relative transition-transform hover:scale-105"
              >
                <div className="aspect-square bg-[#111] rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
                  {canal.logo ? (
                    <img
                      src={canal.logo}
                      alt={canal.name}
                      className="w-full h-full object-contain transition-all duration-300 group-hover:opacity-60"
                    />
                  ) : (
                    <span className="text-gray-500 text-xs text-center px-2">
                      Sem logo
                    </span>
                  )}
                </div>
                <p className="text-center mt-2 text-sm text-gray-300 line-clamp-2">
                  {canal.name}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 p-4">
          <video
            src={selecionado.url}
            controls
            autoPlay
            className="w-full max-w-5xl aspect-video rounded-lg"
          />
          <h2 className="text-xl font-semibold mt-4">{selecionado.name}</h2>
          <button
            onClick={() => setSelecionado(null)}
            className="mt-6 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold"
          >
            ⏹️ Fechar
          </button>
        </div>
      )}
    </div>
  );
}
