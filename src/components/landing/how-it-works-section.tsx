import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function HowItWorksSection() {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          É simples como <span className="text-primary">contar até 2</span>
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="bg-card border-border/50 shadow-lg text-foreground hover:border-primary/50 hover:-translate-y-1 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-4 text-xl">
                <span className="flex items-center justify-center size-10 bg-primary text-primary-foreground rounded-full text-xl font-bold flex-shrink-0">1</span>
                VOCÊ RECEBE O LINK
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-base">
                Você receberá no e-mail o link para baixar as 100 Receitas para Disco.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border/50 shadow-lg text-foreground hover:border-primary/50 hover:-translate-y-1 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-4 text-xl">
                <span className="flex items-center justify-center size-10 bg-primary text-primary-foreground rounded-full text-xl font-bold flex-shrink-0">2</span>
                BAIXA NA HORA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-base">
                Abra o e-mail, clique em ‘Baixar’ e faça o download direto no seu celular, computador ou tablet.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
