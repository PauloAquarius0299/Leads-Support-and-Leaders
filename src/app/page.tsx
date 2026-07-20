import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary to-background dark:from-background dark:to-secondary">
      <div className="max-w-4xl w-full mx-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-primary to-yellow-600 bg-clip-text text-transparent">
            LeadSale Helpdesk
          </h1>
          <p className="text-xl text-muted-foreground">
            Escolha a plataforma que você deseja acessar
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Link href="/support">
            <div className="group bg-card rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border hover:-translate-y-2">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <div className="text-4xl">👨‍💼</div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-3 text-card-foreground">
                LEAD SUPPORT
              </h2>
              <p className="text-center text-muted-foreground">
                Portal dos colaboradores para abertura de chamados
              </p>
            </div>
          </Link>
          <Link href="/leaders">
            <div className="group bg-card rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border hover:-translate-y-2">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <div className="text-4xl">⚙️</div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-3 text-card-foreground">
                LEAD LEADERS
              </h2>
              <p className="text-center text-muted-foreground">
                Portal Administrativo para desenvolvedores e gestores
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}