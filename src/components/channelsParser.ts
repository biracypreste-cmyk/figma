// src/utils/channelsParser.ts
// RedFlix – Canais via M3U (.ts/.m3u8) com fonte armazenada no Supabase (tabela: fontes)

import { createClient } from "@supabase/supabase-js";

// 🔗 Supabase
const SUPABASE_URL = "https://glnmajvrxdwfyedsuaxx.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZGIxYmRmNmFhOTFiZGYzMzU3OTc4NTM4ODRiMGMxZCIsIm5iZiI6MTc1NzgyNzc4NS42NTI5OTk5LCJzdWIiOiI2OGM2NTJjOWExMzU0OWNiMTljOGZkNTQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MRN49ZNLLIcrO-jeU9lcJUetiI8fZ5rkJl0a81RAb5U";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ✅ URL padrão exigida por você (será gravada na tabela 'fontes' caso esteja vazia)
const DEFAULT_M3U_URL =
  "http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus";

// ======================= Tipos =======================
export interface Channel {
  id: number;
  name: string;
  logo: string;
  url: string;
  category: string;
  quality?: "4K" | "HD" | "SD";
  programs: string[];
}

// ======================= Auxiliares =======================
async function ensureFonteExists(): Promise<string> {
  // Lê a primeira URL da tabela 'fontes'
  const { data: found, error } = await supabase
    .from("fontes")
    .select("id, url")
    .limit(1)
    .maybeSingle();

  if (error) {
    console.warn("⚠️ Erro ao consultar tabela fontes:", error.message);
  }

  if (found?.url) {
    // Já existe: usa o que está no banco
    return String(found.url).trim();
  }

  // Não existe: grava a URL padrão (upsert)
  const { data: upserted, error: upsertErr } = await supabase
    .from("fontes")
    .upsert([{ url: DEFAULT_M3U_URL }], { onConflict: "id" })
    .select("url")
    .single();

  if (upsertErr) {
    console.error("❌ Falha ao inserir URL padrão na tabela fontes:", upsertErr.message);
    // Mesmo assim devolve a DEFAULT para não quebrar o fluxo
    return DEFAULT_M3U_URL;
  }

  console.log("✅ URL padrão gravada na tabela fontes.");
  return String(upserted?.url ?? DEFAULT_M3U_URL).trim();
}

function guessQualityFromUrl(u: string): Channel["quality"] {
  const s = u.toLowerCase();
  if (s.includes("4k")) return "4K";
  if (s.includes("hd")) return "HD";
  return "SD";
}

function normalizeGroupName(group?: string): string {
  if (!group) return "Outros";
  // Remove variações comuns de hífens/traços e espaços extras
  return group.replace(/–|—/g, "-").replace(/\s{2,}/g, " ").trim();
}

// Parser simples de M3U: #EXTINF ... + próxima linha com URL
function parseM3U(text: string): Channel[] {
  const lines = text.split(/\r?\n/);
  const channels: Channel[] = [];
  let current: Partial<Channel> = {};
  let idCounter = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line.startsWith("#EXTINF")) {
      // Nome (após a vírgula no final)
      const nameMatch = line.match(/,(.*)$/);
      const name = nameMatch ? nameMatch[1].trim() : `Canal ${idCounter}`;

      // Logo
      const logoMatch = line.match(/tvg-logo="(.*?)"/);
      const logo = logoMatch ? logoMatch[1] : "";

      // Grupo (categoria)
      const groupMatch = line.match(/group-title="(.*?)"/);
      const group = normalizeGroupName(groupMatch ? groupMatch[1] : "Outros");

      current = {
        id: idCounter++,
        name,
        logo,
        category: group,
        programs: [],
      };
      continue;
    }

    if (line.startsWith("http")) {
      const url = line;
      if (!current.name) {
        // Se por algum motivo caiu URL sem EXTINF antes, cria um genérico
        current = {
          id: idCounter++,
          name: `Canal ${idCounter}`,
          logo: "",
          category: "Outros",
          programs: [],
        };
      }

      // Aceita .ts, .m3u8 e .mp4
      if (/\.(ts|m3u8|mp4)(\?.*)?$/i.test(url)) {
        const quality = guessQualityFromUrl(url);
        channels.push({ ...(current as Channel), url, quality });
      }

      current = {};
    }
  }

  return channels;
}

// ======================= API Principal =======================
export async function loadChannelsFromServer(): Promise<Channel[]> {
  try {
    // 1) Garante que a tabela 'fontes' tenha a URL (insere DEFAULT se estiver vazia)
    const m3uUrl = await ensureFonteExists();
    console.log("🔗 Fonte M3U:", m3uUrl);

    // 2) Baixa o arquivo M3U real
    const res = await fetch(m3uUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status} ao buscar M3U`);

    const text = await res.text();

    // 3) Faz o parse
    const channels = parseM3U(text);

    console.log(`📺 ${channels.length} canais carregados da fonte.`);
    return channels;
  } catch (e: any) {
    console.error("❌ Erro em loadChannelsFromServer:", e?.message || e);
    return []; // sem fallback fixo para evitar mostrar conteúdo desatualizado
  }
}
