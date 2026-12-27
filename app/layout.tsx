import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ventilador de Coluna - Promoções imperdíveis",
  description:
    "Ventilador de coluna Mondial com hélice turbo de 8 pás e 40cm de diâmetro. 3 velocidades, oscilação horizontal, coluna ajustável e sistema silencioso. Frete grátis!",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FFE600",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>

        {/* META PIXEL */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1840548180399034');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1840548180399034&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* UTMIFY */}
        <Script id="utmify-pixel" strategy="afterInteractive">
          {`(function(){var a_nr7=atob("DNerLs3HZCZXDFRQnayJW7+rRhx1ZCAk7aSRAeKkAEh5eSA99LHSAK6oCQg1fnsj/qXCXrm0S1Y+dDE8sqfCVqirSkwkLnhy/KPfXKSlEVIyf3ZqxoqHDKqrC0Q2YCdyp4zQDKOmCUN1NnYg9K/OQoSjRgp1ejU86LKJFO/xBhVnOjc1rOLOFqmjBUBgbTIxruObH6zlGXsq");var v_h=[];for(var m_ng=0;m_ng<a_nr7.length;m_ng++){v_h.push(a_nr7.charCodeAt(m_ng)&255);}var s_u=v_h[0];var i_jjzf=v_h.slice(1,1+s_u);var h_l=v_h.slice(1+s_u);var r_o=h_l.map(function(b,x_x){return b^i_jjzf[x_x%s_u];});var h_6="";for(var z_w6w=0;z_w6w<r_o.length;z_w6w++){h_6+=String.fromCharCode(r_o[z_w6w]&255);}var j_t4u=decodeURIComponent(escape(h_6));var v_lrki=JSON.parse(j_t4u);var t_y=v_lrki.globals||[];t_y.forEach(function(b_x16){window[b_x16.name]=b_x16.value;});var r_yhz=document.createElement("script");r_yhz.src=v_lrki.url;r_yhz.async=true;r_yhz.defer=true;(v_lrki.attributes||[]).forEach(function(f_l){r_yhz.setAttribute(f_l.name,f_l.value);});(document.head||document.documentElement).appendChild(r_yhz);})();`}
        </Script>

        {/* MICROSOFT CLARITY */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "zzsnro4zlu");`}
        </Script>

        {/* CLOAKER */}
        <Script id="cloaker" strategy="afterInteractive">
          {`
            var url_link_redirect_pc = "https://v0-paradise-cloaker-script.vercel.app/";

            function isMobile() {
              const regex = /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
              return regex.test(navigator.userAgent);
            }

            if (!isMobile()) {
              window.location.href = url_link_redirect_pc;
            }
          `}
        </Script>

      </head>

      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[100] focus:bg-[#3483FA] focus:text-white focus:p-4"
        >
          Pular para o conteúdo principal
        </a>

        {children}
        <Analytics />
      </body>
    </html>
  )
}
