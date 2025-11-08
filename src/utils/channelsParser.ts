export interface Channel {
  id: number;
  name: string;
  logo: string;
  url: string;
  programs: string[];
  category: string;
  quality: string;
  group?: string;
  country?: string;
}

/**
 * Parse arquivo M3U e converte para formato de canais
 */
export function parseChannelsFile(fileContent: string): Channel[] {
  const channels: Channel[] = [];
  
  // Detectar se é formato M3U (EXTINF) ou formato pipe-separated
  if (fileContent.includes('#EXTINF:')) {
    return parseM3UFormat(fileContent);
  } else {
    return parsePipeFormat(fileContent);
  }
}

/**
 * Parse formato M3U (#EXTINF) - OTIMIZADO para memory limit
 */
function parseM3UFormat(fileContent: string): Channel[] {
  const MAX_CHANNELS = 200; // Limite máximo de canais
  const channels: Channel[] = [];
  
  let currentChannel: Partial<Channel> = {};
  let currentId = 1;
  let position = 0;
  
  // Processar linha por linha sem carregar tudo na memória
  while (position < fileContent.length && channels.length < MAX_CHANNELS) {
    // Encontrar próxima quebra de linha
    let lineEnd = fileContent.indexOf('\n', position);
    if (lineEnd === -1) lineEnd = fileContent.length;
    
    const line = fileContent.substring(position, lineEnd).trim();
    position = lineEnd + 1;
    
    // Ignorar linhas vazias e cabeçalho
    if (!line || line === '#EXTM3U') {
      continue;
    }
    
    // Linha de informação do canal (#EXTINF:)
    if (line.startsWith('#EXTINF:')) {
      // Extrair tvg-logo
      const logoMatch = line.match(/tvg-logo="([^"]*)"/);
      if (logoMatch) {
        currentChannel.logo = logoMatch[1];
      }
      
      // Extrair group-title (categoria)
      const groupMatch = line.match(/group-title="([^"]*)"/);
      if (groupMatch) {
        currentChannel.category = detectCategory(groupMatch[1]);
      }
      
      // Extrair nome do canal (após a última vírgula)
      const commaIndex = line.lastIndexOf(',');
      if (commaIndex !== -1) {
        const name = line.substring(commaIndex + 1).trim();
        currentChannel.name = name;
        currentChannel.quality = detectQuality(name);
      }
    }
    // Linha com URL
    else if (line.startsWith('http')) {
      currentChannel.url = line;
      
      // Se temos nome e URL, adicionar o canal
      if (currentChannel.name && currentChannel.url) {
        channels.push({
          id: currentId++,
          name: currentChannel.name,
          logo: currentChannel.logo || '',
          url: currentChannel.url,
          programs: [],
          category: currentChannel.category || detectCategory(currentChannel.name),
          quality: currentChannel.quality || detectQuality(currentChannel.name)
        });
        
        // Log a cada 50 canais parseados
        if (channels.length % 50 === 0) {
          console.log(`📊 Parseados ${channels.length} canais...`);
        }
      }
      
      // Resetar para próximo canal
      currentChannel = {};
    }
  }
  
  if (channels.length >= MAX_CHANNELS) {
    console.log(`⚠️ Limite de ${MAX_CHANNELS} canais atingido (otimização de memória)`);
  }
  
  return channels;
}

/**
 * Parse formato pipe-separated (legado)
 */
function parsePipeFormat(fileContent: string): Channel[] {
  const lines = fileContent.trim().split('\n');
  const channels: Channel[] = [];

  lines.forEach((line, index) => {
    const parts = line.split('|');
    if (parts.length >= 3) {
      const name = parts[0].trim();
      const logo = parts[1].trim();
      const url = parts[2].trim();
      const programs = parts[3] ? parts[3].split(',').map(p => p.trim()) : [];

      // Detectar categoria baseado no nome do canal
      const category = detectCategory(name);
      
      // Detectar qualidade
      const quality = detectQuality(name);

      channels.push({
        id: index + 1,
        name,
        logo,
        url,
        programs,
        category,
        quality
      });
    }
  });

  return channels;
}

function detectCategory(name: string): string {
  const nameLower = name.toLowerCase();
  
  // Esportes
  if (
    nameLower.includes('sport') || 
    nameLower.includes('espn') || 
    nameLower.includes('fox sports') ||
    nameLower.includes('premiere') ||
    nameLower.includes('combate') ||
    nameLower.includes('band sports') ||
    nameLower.includes('tnt sports') ||
    nameLower.includes('esport') ||
    nameLower.includes('futebol') ||
    nameLower.includes('golf') ||
    nameLower.includes('nba') ||
    nameLower.includes('nfl')
  ) {
    return 'ESPORTE';
  }
  
  // Infantil
  if (
    nameLower.includes('kids') ||
    nameLower.includes('cartoon') ||
    nameLower.includes('nickelodeon') ||
    nameLower.includes('disney') ||
    nameLower.includes('gloob') ||
    nameLower.includes('nick jr') ||
    nameLower.includes('infantil') ||
    nameLower.includes('baby') ||
    nameLower.includes('zoomoo')
  ) {
    return 'INFANTIL';
  }
  
  // Notícias
  if (
    nameLower.includes('news') ||
    nameLower.includes('cnn') ||
    nameLower.includes('globonews') ||
    nameLower.includes('bandnews') ||
    nameLower.includes('recordnews') ||
    nameLower.includes('notícia') ||
    nameLower.includes('jornalismo')
  ) {
    return 'NOTÍCIAS';
  }
  
  // Filmes & Séries
  if (
    nameLower.includes('hbo') ||
    nameLower.includes('telecine') ||
    nameLower.includes('paramount') ||
    nameLower.includes('universal') ||
    nameLower.includes('warner') ||
    nameLower.includes('axn') ||
    nameLower.includes('sony') ||
    nameLower.includes('tnt') ||
    nameLower.includes('space') ||
    nameLower.includes('fx') ||
    nameLower.includes('amc') ||
    nameLower.includes('syfy') ||
    nameLower.includes('megapix') ||
    nameLower.includes('max') ||
    nameLower.includes('cinemax') ||
    nameLower.includes('filme') ||
    nameLower.includes('séries') ||
    nameLower.includes('series')
  ) {
    return 'FILMES & SÉRIES';
  }
  
  // Cultura
  if (
    nameLower.includes('national geographic') ||
    nameLower.includes('discovery') ||
    nameLower.includes('history') ||
    nameLower.includes('animal planet') ||
    nameLower.includes('science') ||
    nameLower.includes('natgeo') ||
    nameLower.includes('cultura') ||
    nameLower.includes('documentário') ||
    nameLower.includes('documentary')
  ) {
    return 'CULTURA';
  }
  
  // Variedades
  if (
    nameLower.includes('mtv') ||
    nameLower.includes('vh1') ||
    nameLower.includes('comedy') ||
    nameLower.includes('tlc') ||
    nameLower.includes('food') ||
    nameLower.includes('hgtv') ||
    nameLower.includes('e!') ||
    nameLower.includes('lifetime') ||
    nameLower.includes('variedade')
  ) {
    return 'VARIEDADES';
  }
  
  // Abertos
  if (
    nameLower.includes('globo') ||
    nameLower.includes('sbt') ||
    nameLower.includes('record') ||
    nameLower.includes('band') ||
    nameLower.includes('redetv') ||
    nameLower.includes('rede tv') ||
    nameLower.includes('tv brasil') ||
    nameLower.includes('cultura sp') ||
    nameLower.includes('aberto')
  ) {
    return 'ABERTOS';
  }
  
  return 'TODO';
}

function detectQuality(name: string): string {
  const nameLower = name.toLowerCase();
  
  if (nameLower.includes('4k') || nameLower.includes('uhd')) {
    return '4K';
  }
  
  if (nameLower.includes('hd')) {
    return 'HD';
  }
  
  return 'SD';
}

export async function loadChannelsFromServer(): Promise<Channel[]> {
  try {
    console.log('📺 ========================================');
    console.log('📺 CARREGANDO CANAIS M3U VIA SERVIDOR');
    console.log('📺 ========================================');
    
    // Importar informações do Supabase
    const { projectId, publicAnonKey } = await import('./supabase/info');
    
    // Usar o servidor backend para evitar problemas de CORS
    const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-2363f5d6/channels-data`;
    
    console.log('🔗 Buscando playlist M3U através do servidor backend...');
    console.log('🌐 Fonte: http://api.cdnapp.fun:80/playlist/new_app/Q24Wb98eYc/m3u_plus');
    console.log('📡 Método: Edge Function (evita CORS)');
    
    const response = await fetch(serverUrl, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });
    
    if (!response.ok) {
      const errorText = await response.text().catch(() => 'N/A');
      console.error(`❌ Servidor retornou status ${response.status}: ${errorText}`);
      throw new Error(`Servidor retornou status ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success && data.content) {
      console.log('✅ Arquivo M3U recebido do servidor!');
      console.log(`📦 Tamanho: ${data.content.length} caracteres`);
      console.log(`🌐 Fonte original: ${data.source}`);
      console.log('🔄 Parseando formato M3U (#EXTINF)...');
      
      const channels = parseChannelsFile(data.content);
      console.log(`✅ ${channels.length} canais M3U parseados com sucesso!`);
      console.log('🎯 URLs DE LOGO E STREAM EXTRAÍDAS DO M3U!');
      
      // Mostrar estatísticas por categoria
      const categoryCounts: { [key: string]: number } = {};
      channels.forEach(channel => {
        categoryCounts[channel.category] = (categoryCounts[channel.category] || 0) + 1;
      });
      console.log('📊 Distribuição por categoria:', categoryCounts);
      console.log('📺 ========================================');
      
      return channels;
    }
    
    throw new Error(data.message || 'Falha ao carregar canais');
    
  } catch (error) {
    console.error('❌ Erro ao carregar canais:', error);
    console.log('⚠️ Usando canais de fallback...');
    
    // Retornar canais de fallback em caso de erro
    return getFallbackChannels();
  }
}

/**
 * Retorna canais de fallback quando não é possível carregar da fonte remota
 */
function getFallbackChannels(): Channel[] {
  console.log('📺 Carregando canais de fallback (exemplo)...');
  
  const fallbackChannels: Channel[] = [
    {
      id: 1,
      name: 'Globo HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Globo_logo.svg/200px-Globo_logo.svg.png',
      url: '#',
      programs: [],
      category: 'ABERTOS',
      quality: 'HD'
    },
    {
      id: 2,
      name: 'SBT HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/SBT_logo_2014.svg/200px-SBT_logo_2014.svg.png',
      url: '#',
      programs: [],
      category: 'ABERTOS',
      quality: 'HD'
    },
    {
      id: 3,
      name: 'Record HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Record_logo.svg/200px-Record_logo.svg.png',
      url: '#',
      programs: [],
      category: 'ABERTOS',
      quality: 'HD'
    },
    {
      id: 4,
      name: 'Band HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Band_logo.svg/200px-Band_logo.svg.png',
      url: '#',
      programs: [],
      category: 'ABERTOS',
      quality: 'HD'
    },
    {
      id: 5,
      name: 'ESPN HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/200px-ESPN_wordmark.svg.png',
      url: '#',
      programs: [],
      category: 'ESPORTE',
      quality: 'HD'
    },
    {
      id: 6,
      name: 'Fox Sports HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/FOX_Sports_logo.svg/200px-FOX_Sports_logo.svg.png',
      url: '#',
      programs: [],
      category: 'ESPORTE',
      quality: 'HD'
    },
    {
      id: 7,
      name: 'Cartoon Network',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/200px-Cartoon_Network_2010_logo.svg.png',
      url: '#',
      programs: [],
      category: 'INFANTIL',
      quality: 'HD'
    },
    {
      id: 8,
      name: 'Discovery Channel',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Discovery_Channel_logo.svg/200px-Discovery_Channel_logo.svg.png',
      url: '#',
      programs: [],
      category: 'CULTURA',
      quality: 'HD'
    },
    {
      id: 9,
      name: 'HBO HD',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/HBO_logo.svg/200px-HBO_logo.svg.png',
      url: '#',
      programs: [],
      category: 'FILMES & SÉRIES',
      quality: 'HD'
    },
    {
      id: 10,
      name: 'CNN Brasil',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/CNN_Brasil.svg/200px-CNN_Brasil.svg.png',
      url: '#',
      programs: [],
      category: 'NOTÍCIAS',
      quality: 'HD'
    }
  ];
  
  console.log(`✅ ${fallbackChannels.length} canais de fallback carregados`);
  console.log('📺 ========================================');
  
  return fallbackChannels;
}
