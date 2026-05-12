/*
========================================
CHAX SÉCURITÉ & SÛRETÉ S.A.
PROJET COMPLET PRÊT À PUBLIER
========================================

INSTALLATION :

1. Créer le projet
----------------------------------------
npx create-next-app@latest chax-securite

2. Entrer dans le dossier
----------------------------------------
cd chax-securite

3. Installer Tailwind CSS
----------------------------------------
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

4. Remplacer le contenu de :
----------------------------------------
app/page.js

par ce fichier.

5. Dans app/globals.css ajouter :
----------------------------------------
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  background: #ffffff;
}

6. Lancer le projet
----------------------------------------
npm run dev

7. Publication
----------------------------------------
Publier sur :
https://vercel.com

========================================
FICHIERS CONSEILLÉS
========================================

/public/logo.png
/public/qrcode.png
/public/favicon.ico

========================================
LOGIN ADMIN
========================================
Mot de passe : CHAX2026

========================================
*/

import { useState } from 'react';

export default function ChaxSecuriteSite() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [password, setPassword] = useState('');
  const logoUrl = 'https://files.catbox.moe/chax-logo.png';
  const qrCodeUrl = 'https://files.catbox.moe/chax-qr.png';
  const services = [
    {
      title: 'Gardiennage Professionnel',
      description:
        'Agents qualifiés pour la protection des entreprises, résidences, institutions et événements.',
    },
    {
      title: 'Surveillance 24/7',
      description:
        'Contrôle permanent et interventions rapides pour assurer votre sécurité à tout moment.',
    },
    {
      title: 'Sécurité Événementielle',
      description:
        'Gestion de foules, contrôle d’accès et sécurité complète pour vos événements publics et privés.',
    },
    {
      title: 'Transport Sécurisé',
      description:
        'Solutions de transport sécurisé pour personnes, biens sensibles et équipements.',
    },
  ];

  const values = [
    'Professionnalisme',
    'Discrétion',
    'Réactivité',
    'Confiance',
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src={logoUrl}
              alt="CHAX Logo"
              className="h-16 w-auto object-contain"
            />

            <div>
              <h1 className="text-xl font-black tracking-wide">CHAX SÉCURITÉ & SÛRETÉ S.A.</h1>
              <p className="text-sm text-slate-500">Protection • Surveillance • Intervention</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 font-semibold text-slate-700">
            <button
              onClick={() => setShowAdmin(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
            >
              Administration
            </button>
            <a href="#" className="hover:text-blue-600 transition">Accueil</a>
            <a href="#" className="hover:text-blue-600 transition">À propos</a>
            <a href="#" className="hover:text-blue-600 transition">Services</a>
            <a href="#" className="hover:text-blue-600 transition">Contact</a>
          </nav>
        </div>
      </header>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#3b82f6,_transparent_40%)]"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              <span className="text-sm tracking-wide">Protection • Sécurité • Surveillance</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              CHAX
              <span className="block text-blue-400">SÉCURITÉ & SÛRETÉ</span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
              Votre partenaire de confiance pour des solutions de sécurité modernes, efficaces et adaptées à vos besoins.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
                Demander un devis
              </button>

              <button className="border border-white/30 hover:bg-white/10 transition px-6 py-3 rounded-2xl font-semibold">
                Nos services
              </button>
            </div>
          </div>

          <div className="relative space-y-6">
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                alt="Sécurité"
                className="rounded-2xl w-full h-[420px] object-cover"
              />
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm ml-auto border border-slate-200">
              <h3 className="text-2xl font-black text-slate-900 mb-4 text-center">
                Contact Rapide
              </h3>

              <img
                src={qrCodeUrl}
                alt="QR Code CHAX"
                className="w-full rounded-2xl border border-slate-200"
              />

              <p className="text-center text-slate-600 mt-4 text-sm leading-relaxed">
                Scannez le QR Code pour nous contacter directement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">À propos de nous</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              CHAX SÉCURITÉ & SÛRETÉ est une entreprise spécialisée dans les services de sécurité privée,
              de surveillance et de protection. Nous mettons à disposition des agents qualifiés,
              formés et équipés pour répondre aux exigences des particuliers, entreprises et institutions.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value}
                  className="bg-slate-100 border border-slate-200 rounded-2xl p-4 text-center font-semibold"
                >
                  {value}
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop"
              alt="Agent de sécurité"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">Nos Services</h2>
            <p className="text-gray-600 mt-4 text-lg">
              Des solutions complètes pour votre sécurité et votre tranquillité.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition border border-gray-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 text-2xl mb-5">
                  🛡️
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-5xl font-black">24/7</h3>
            <p className="mt-3 text-slate-300">Disponibilité Permanente</p>
          </div>

          <div>
            <h3 className="text-5xl font-black">100%</h3>
            <p className="mt-3 text-slate-300">Engagement Sécurité</p>
          </div>

          <div>
            <h3 className="text-5xl font-black">+50</h3>
            <p className="mt-3 text-slate-300">Agents Qualifiés</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 text-white rounded-[32px] p-10 lg:p-16 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Contactez-nous</h2>
              <p className="text-slate-300 leading-relaxed">
                Besoin d’un service de sécurité fiable ? Notre équipe est prête à vous accompagner.
              </p>

              <div className="mt-8 space-y-4 text-slate-200">
                <p>📍 3, petite place cazeau, Port-au-Prince, Haïti</p>
                <p>📞 +509 3632 2148 / 4117 4659 / 2810 4007 / 3346 0909</p>
                <p>✉️ contact@chaxsecurite.com</p>
              </div>
            </div>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full rounded-2xl bg-white/10 border border-white/10 px-5 py-4 outline-none focus:border-blue-400"
              />

              <input
                type="email"
                placeholder="Voter Email"
                className="w-full rounded-2xl bg-white/10 border border-white/10 px-5 py-4 outline-none focus:border-blue-400"
              />

              <textarea
                placeholder="Votre message"
                rows={5}
                className="w-full rounded-2xl bg-white/10 border border-white/10 px-5 py-4 outline-none focus:border-blue-400"
              ></textarea>

              <button className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-2xl py-4 font-bold">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Admin Space */}
      {showAdmin && (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-5xl rounded-[32px] shadow-2xl overflow-hidden">
            {!isLogged ? (
              <div className="grid lg:grid-cols-2 min-h-[650px]">
                <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 text-white p-12 flex flex-col justify-center">
                  <h2 className="text-5xl font-black leading-tight">
                    Espace
                    <span className="block text-blue-300">Administrateur</span>
                  </h2>

                  <p className="mt-6 text-slate-300 text-lg leading-relaxed">
                    Gérez vos agents, clients, opérations et demandes directement depuis votre tableau de bord sécurisé.
                  </p>

                  <div className="mt-10 space-y-4 text-slate-200">
                    <p>✔ Gestion des agents</p>
                    <p>✔ Contrôle des opérations</p>
                    <p>✔ Gestion des clients</p>
                    <p>✔ Surveillance des activités</p>
                  </div>
                </div>

                <div className="p-12 flex flex-col justify-center">
                  <div className="max-w-md mx-auto w-full">
                    <h3 className="text-3xl font-black text-slate-900 mb-2">
                      Connexion Admin
                    </h3>

                    <p className="text-slate-500 mb-8">
                      Connectez-vous pour accéder au tableau de bord.
                    </p>

                    <div className="space-y-5">
                      <input
                        type="text"
                        placeholder="Nom d'utilisateur"
                        className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                      />

                      <input
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                      />

                      <button
                        onClick={() => {
                          if (password === 'CHAX2026') {
                            setIsLogged(true);
                          } else {
                            alert('Mot de passe incorrect');
                          }
                        }}
                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-2xl font-bold"
                      >
                        Se connecter
                      </button>

                      <button
                        onClick={() => setShowAdmin(false)}
                        className="w-full border border-slate-300 py-4 rounded-2xl font-semibold hover:bg-slate-100 transition"
                      >
                        Fermer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="min-h-[700px] bg-slate-100">
                <div className="bg-slate-950 text-white p-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-black">Dashboard Administrateur</h2>
                    <p className="text-slate-400 mt-1">CHAX Sécurité & Sûreté S.A.</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsLogged(false);
                      setShowAdmin(false);
                    }}
                    className="bg-red-600 hover:bg-red-700 transition px-5 py-3 rounded-2xl font-semibold"
                  >
                    Déconnexion
                  </button>
                </div>

                <div className="p-8 grid lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-3xl p-6 shadow-lg">
                    <h3 className="text-slate-500 font-semibold">Agents actifs</h3>
                    <p className="text-5xl font-black mt-4 text-blue-700">58</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 shadow-lg">
                    <h3 className="text-slate-500 font-semibold">Clients</h3>
                    <p className="text-5xl font-black mt-4 text-green-600">124</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 shadow-lg">
                    <h3 className="text-slate-500 font-semibold">Interventions</h3>
                    <p className="text-5xl font-black mt-4 text-orange-500">37</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 shadow-lg">
                    <h3 className="text-slate-500 font-semibold">Sites protégés</h3>
                    <p className="text-5xl font-black mt-4 text-purple-600">89</p>
                  </div>
                </div>

                <div className="px-8 pb-8 grid lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-3xl p-8 shadow-lg">
                    <h3 className="text-2xl font-black mb-6">Dernières Activités</h3>

                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-2xl p-4">
                        <p className="font-semibold">✔ Intervention terminée — Zone Delmas</p>
                        <span className="text-sm text-slate-500">Il y a 12 minutes</span>
                      </div>

                      <div className="border border-slate-200 rounded-2xl p-4">
                        <p className="font-semibold">✔ Nouveau client enregistré</p>
                        <span className="text-sm text-slate-500">Il y a 30 minutes</span>
                      </div>

                      <div className="border border-slate-200 rounded-2xl p-4">
                        <p className="font-semibold">✔ Rapport de surveillance envoyé</p>
                        <span className="text-sm text-slate-500">Aujourd'hui</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-8 shadow-lg">
                    <h3 className="text-2xl font-black mb-6">Accès Rapides</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <button className="bg-blue-600 hover:bg-blue-700 transition text-white rounded-2xl p-5 font-bold">
                        Ajouter Agent
                      </button>

                      <button className="bg-slate-900 hover:bg-black transition text-white rounded-2xl p-5 font-bold">
                        Générer Badge
                      </button>

                      <button className="bg-green-600 hover:bg-green-700 transition text-white rounded-2xl p-5 font-bold">
                        Rapports
                      </button>

                      <button className="bg-orange-500 hover:bg-orange-600 transition text-white rounded-2xl p-5 font-bold">
                        Alertes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="bg-slate-950 text-slate-400 py-8 text-center text-sm">
        © 2026 CHAX SÉCURITÉ & SÛRETÉ — Tous droits réservés.
      </footer>
    </div>
  );
}
