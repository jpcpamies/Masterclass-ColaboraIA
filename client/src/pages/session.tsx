import { Link, useParams } from "wouter";
import { sessions } from "../data/content";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowLeft, Play, Clock, ChevronRight, ExternalLink } from "lucide-react";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";
import logoImg from "@assets/Logo Masterclasss_1761301274573.png";

const sessionMainVideos: Record<string, Array<{ title: string; duration: string; videoId: string }>> = {
  "session-1": [
    { title: "Sesión 1 - Parte 1", duration: "30 min", videoId: "sZvjBFbsQa8" },
    { title: "Sesión 1 - Parte 2", duration: "30 min", videoId: "xG2WcqM0z04" },
    { title: "Sesión 1 - Parte 3", duration: "33:30 min", videoId: "xIaRbCWwvaQ" }
  ],
  "session-2": [
    { title: "Sesión 2 - Parte 1", duration: "30 min", videoId: "BxII4eEu2rg" },
    { title: "Sesión 2 - Parte 2", duration: "30:19 min", videoId: "sTVtSomkY8w" },
    { title: "Sesión 2 - Parte 3", duration: "30:50 min", videoId: "gp4aE6HQ4J8" }
  ],
  "session-3": [
    { title: "Sesión 3 - Parte 1", duration: "30 min", videoId: "5fRxlylz9Nc" },
    { title: "Sesión 3 - Parte 2", duration: "30 min", videoId: "zudUnHwnDLQ" },
    { title: "Sesión 3 - Parte 3", duration: "35:40 min", videoId: "6msneAJAIHc" }
  ],
  "session-4": [
    { title: "Sesión 4 - Parte 1", duration: "30 min", videoId: "PLACEHOLDER1" },
    { title: "Sesión 4 - Parte 2", duration: "30 min", videoId: "PLACEHOLDER2" },
    { title: "Sesión 4 - Parte 3", duration: "30 min", videoId: "PLACEHOLDER3" }
  ]
};

const tutorialVideos = [
  {
    block: "Bloque 1: El Escriba",
    videos: [
      { title: "Desbloquear el Escriba Windows", duration: "1:15", videoId: "Fmofg-akMYQ" },
      { title: "Desbloquear el Escriba Mac", duration: "1:09", videoId: "Fmofg-akMYQ" }
    ]
  },
  {
    block: "Bloque 2: El Observador",
    videos: [
      { title: "Desbloquear el Observador Mac", duration: "1:43", videoId: "5We-SuNGhrQ" },
      { title: "Desbloquear el Observador Windows", duration: "2:04", videoId: "g7-QMcjz8Hw" },
      { title: "Capturas de página completa Mac", duration: "2:50", videoId: "b2rSBDu3aaI" },
      { title: "Capturas de página completa Windows", duration: "2:37", videoId: "nS56z0_PpMc" }
    ]
  },
  {
    block: "Bloque 3: La Memoria Extendida",
    videos: [
      { title: "Desbloquear Memoria Extendida Mac", duration: "3:20", videoId: "ajusSknMfbE" },
      { title: "Desbloquear Memoria Extendida Windows", duration: "3:15", videoId: "7uSQSr5_hpA" }
    ]
  },
  {
    block: "Bloque 4: El Intérprete",
    videos: [
      { title: "Whisper desde la Web", duration: "3:23", videoId: "Oxs_ZX6SRsY" },
      { title: "Transcripción con Gemini 2.5 Pro", duration: "6:11", videoId: "arx2mJCEiS8" }
    ]
  }
];

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id;
  const [selectedVideo, setSelectedVideo] = useState<{ title: string; videoId: string } | null>(null);
  
  const session = sessions.find((s) => s.id === sessionId);

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold mb-2">Sesión no encontrada</h1>
          <Link href="/">
            <Button variant="outline" className="gap-2 mt-4 min-h-11">
              <ArrowLeft className="w-4 h-4" />
              Volver a Programas
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/95 z-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden flex items-center justify-center cursor-pointer hover-elevate active-elevate-2">
                <img src={logoImg} alt="Masterclass IA" className="w-full h-full object-cover" />
              </div>
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-bold">Masterclass IA</h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 lg:py-12">
        <div className="mb-6 sm:mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 sm:mb-6">
            <ArrowLeft className="w-4 h-4" />
            Volver a Programas
          </Link>
        </div>

        <div className="mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 text-foreground" data-testid="text-session-title">{session.title}</h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {session.status === "active" 
              ? sessionId === "session-1" 
                ? "Domina las herramientas esenciales de IA para potenciar tu trabajo diario"
                : sessionId === "session-2"
                ? "De herramienta a colega experto: crea colaboradores IA especializados en tu forma de trabajar"
                : sessionId === "session-3"
                ? "De consumidor a creador: genera y edita contenido visual profesional sin software especializado"
                : sessionId === "session-4"
                ? "De la idea al producto: construye un flujo completo desde el concepto hasta tener una herramienta funcional lista para usar"
                : "Aprende a dominar las herramientas esenciales de IA"
              : "Este programa estará disponible próximamente"}
          </p>
        </div>

        {session.status === "coming-soon" ? (
          <div className="text-center py-12 sm:py-20">
            <p className="text-lg sm:text-xl text-muted-foreground">Próximamente</p>
          </div>
        ) : (
          <div>
            <div className="mb-10 sm:mb-12 lg:mb-16">
              <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Grabación completa de la sesión</h3>
              <div className="flex flex-wrap gap-4 items-start">
                {sessionId && sessionMainVideos[sessionId]?.map((video, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedVideo({ title: video.title, videoId: video.videoId })}
                    className="group cursor-pointer text-left w-[calc(50%-0.5rem)] sm:w-[170px]"
                    data-testid={`button-session-part-${idx + 1}`}
                  >
                    <div className="w-full sm:w-[170px] h-[170px] rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105 shadow-lg group-hover:shadow-xl">
                      <div className="w-14 h-14 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-black/30">
                        <Play className="w-7 h-7 text-white fill-white" />
                      </div>
                    </div>
                    <h5 className="font-semibold text-sm mb-2 text-foreground max-w-[170px]">Parte {idx + 1}</h5>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {sessionId === "session-2" && (
              <div className="mb-10 sm:mb-12 lg:mb-16">
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Recursos de la sesión</h3>
                <a
                  href="https://claude.ai/public/artifacts/e70e6ec2-d80b-4542-894d-1858139ce82f?fullscreen=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full sm:w-1/2"
                  data-testid="link-session-resources"
                >
                  <Card className="transition-all hover:shadow-md hover-elevate active-elevate-2 cursor-pointer">
                    <CardHeader className="p-4 sm:p-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base sm:text-lg mb-1">Guía rápida</CardTitle>
                          <p className="text-xs sm:text-sm text-muted-foreground">Recursos externos</p>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </a>
              </div>
            )}

            {sessionId === "session-3" && (
              <div className="mb-10 sm:mb-12 lg:mb-16">
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Recursos de la sesión</h3>
                <a
                  href="https://claude.ai/public/artifacts/51b8e3ff-110b-4754-a14d-636de85cc989?fullscreen=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full sm:w-1/2"
                  data-testid="link-session-resources"
                >
                  <Card className="transition-all hover:shadow-md hover-elevate active-elevate-2 cursor-pointer">
                    <CardHeader className="p-4 sm:p-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base sm:text-lg mb-1">Guía rápida</CardTitle>
                          <p className="text-xs sm:text-sm text-muted-foreground">Recursos externos</p>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </a>
              </div>
            )}

            {sessionId === "session-4" && (
              <div className="mb-10 sm:mb-12 lg:mb-16">
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Recursos de la sesión</h3>
                <a
                  href="https://claude.ai/public/artifacts/9d6752b2-52f4-48f1-ab97-3beb158de477?fullscreen=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full sm:w-1/2"
                  data-testid="link-session-resources"
                >
                  <Card className="transition-all hover:shadow-md hover-elevate active-elevate-2 cursor-pointer">
                    <CardHeader className="p-4 sm:p-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base sm:text-lg mb-1">Guía rápida</CardTitle>
                          <p className="text-xs sm:text-sm text-muted-foreground">Recursos externos</p>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </a>
              </div>
            )}

            {sessionId === "session-1" && (
              <div className="mb-10 sm:mb-12 lg:mb-16">
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Tutoriales rápidos</h3>
                <div className="space-y-8">
                  {tutorialVideos.map((blockGroup, idx) => (
                    <div key={idx}>
                      <h4 className="text-base sm:text-lg font-semibold mb-4 text-foreground">{blockGroup.block}</h4>
                      <div className="flex flex-wrap gap-4 items-start">
                        {blockGroup.videos.map((video, videoIdx) => (
                          <button
                            key={videoIdx}
                            onClick={() => setSelectedVideo({ title: video.title, videoId: video.videoId })}
                            className="group cursor-pointer text-left w-[calc(50%-0.5rem)] sm:w-[170px]"
                            data-testid={`button-tutorial-${idx}-${videoIdx}`}
                          >
                            <div className="w-full sm:w-[170px] h-[170px] rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105 shadow-lg group-hover:shadow-xl">
                              <div className="w-14 h-14 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-black/30">
                                <Play className="w-7 h-7 text-white fill-white" />
                              </div>
                            </div>
                            <h5 className="font-semibold text-sm mb-2 text-foreground line-clamp-2 max-w-[170px]">{video.title}</h5>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {video.duration} min
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Contenido del Programa</h3>
            <div className="space-y-3 sm:space-y-4">
              {session.blocks.map((block, index) => (
                <Link key={block.id} href={`/session/${sessionId}/block/${block.id}`} className="block">
                  <Card className="transition-all hover:shadow-md hover-elevate active-elevate-2 cursor-pointer w-full" data-testid={`card-block-${block.id}`}>
                    <CardHeader className="p-4 sm:p-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <span className="text-base sm:text-lg font-bold text-primary-foreground">{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base sm:text-lg">{block.title}</CardTitle>
                        </div>
                        <ChevronRight className="w-6 h-6 text-primary flex-shrink-0" />
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedVideo?.title}</DialogTitle>
            <DialogDescription>Tutorial en vídeo paso a paso</DialogDescription>
          </DialogHeader>
          {selectedVideo && (
            <div className="mt-4">
              <YouTubeEmbed videoId={selectedVideo.videoId} title={selectedVideo.title} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
