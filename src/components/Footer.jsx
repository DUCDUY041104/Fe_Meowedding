import React from 'react';

function InstagramIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
  );
}

function YoutubeIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

function MailIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function WhatsappIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.03 2A9.97 9.97 0 0 0 2 11.97c0 1.75.46 3.46 1.32 4.95L2 22l5.24-1.37a9.97 9.97 0 0 0 4.79 1.23c5.5 0 9.97-4.47 9.97-9.97A10 10 0 0 0 12.03 2zM12 19.83c-1.47 0-2.92-.39-4.18-1.14l-.3-.18-3.1.81.83-3.02-.2-.32A7.95 7.95 0 0 1 4.03 12a7.97 7.97 0 0 1 7.97-7.97A7.97 7.97 0 0 1 20 12a7.97 7.97 0 0 1-7.97 7.83zm4.37-5.98c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.1-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.68 2.58 4.08 3.61.57.24 1.02.39 1.37.5.58.18 1.11.16 1.52.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-black text-[#F1F1F1] border-t border-black/5">
      {/* Main Footer Content */}
      <div className="pt-16 pb-6">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-[80px] px-6 lg:flex-row lg:flex-nowrap lg:items-start lg:justify-between lg:px-0">

          {/* Meowedding Column */}
          <div className="flex w-full flex-col lg:w-[270px] lg:shrink-0">
            <h3 className="font-sans text-[16px] font-bold uppercase tracking-[0.8px]">Meowedding</h3>
            <div className="mt-[15px] mb-[15px] h-[3px] w-[30px] bg-white/30"></div>
            <p className="font-sans text-[16px] leading-[24px]">
              MEO Photo & Video established in 2012 and located in Melbourne. Our devotion to the best service and the best wedding photography and videography
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex w-full flex-col lg:w-[213px] lg:shrink-0">
            <h3 className="font-sans text-[16px] font-bold uppercase tracking-[0.8px]">Quick Links</h3>
            <div className="mt-[15px] mb-[15px] h-[3px] w-[30px] bg-white/30"></div>
            <ul className="flex flex-col">
              <li className="py-2.5"><a href="/films" className="font-sans text-[16px] leading-[19px] transition hover:text-white">FILMS</a></li>
              <li className="py-2.5"><a href="/photography" className="font-sans text-[16px] leading-[19px] transition hover:text-white">PHOTOGRAPHY</a></li>
              <li className="py-2.5"><a href="/albums" className="font-sans text-[16px] leading-[19px] transition hover:text-white">ALBUMS</a></li>
              <li className="py-2.5"><a href="/pricing" className="font-sans text-[16px] leading-[19px] transition hover:text-white">PRICING</a></li>
              {/* <li className="py-2.5"><a href="#" className="font-sans text-[16px] leading-[19px] transition hover:text-white">COMMERCIAL</a></li> */}
              <li className="py-2.5"><a href="/faqs" className="font-sans text-[16px] leading-[19px] transition hover:text-white">FAQS</a></li>

            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="flex w-full flex-col lg:w-[213px] lg:shrink-0">
            <h3 className="font-sans text-[16px] font-bold uppercase tracking-[0.8px]">Contact Info</h3>
            <div className="mt-[15px] mb-[15px] h-[3px] w-[30px] bg-white/30"></div>
            <div className="flex flex-col gap-[20px] font-sans text-[16px] leading-[19px]">
              <p>
                <span className="font-bold">Address:</span><br />
                1/55 Errol St, North Melbourne, 3051
              </p>
              <p>
                <span className="font-bold">Phone Number:</span><br />
                0421988678 - 0455681990
              </p>
              <p>
                <span className="font-bold">Email:</span><br />
                hello@meophotovideo.com.au<br />
                Appointment is required
              </p>
            </div>
          </div>

          {/* Follow Us Column */}
          <div className="flex w-full flex-col lg:w-[184px] lg:shrink-0">
            <h3 className="font-sans text-[16px] font-bold uppercase tracking-[0.8px]">Follow Us</h3>
            <div className="mt-[15px] mb-[15px] h-[3px] w-[30px] bg-white/30"></div>
            <div className="flex gap-4">
              <a href="#" className="transition hover:opacity-80"><InstagramIcon className="h-6 w-6" /></a>
              <a href="#" className="transition hover:opacity-80"><FacebookIcon className="h-6 w-6" /></a>
              <a href="#" className="transition hover:opacity-80"><YoutubeIcon className="h-6 w-6" /></a>
              <a href="#" className="transition hover:opacity-80"><MailIcon className="h-6 w-6" /></a>
              <a href="#" className="transition hover:opacity-80"><WhatsappIcon className="h-6 w-6" /></a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex w-full flex-col items-center gap-2 bg-black px-6 pb-[15px] pt-2.5 lg:px-0">
        <div className="flex gap-1.5 opacity-60">
          <div className="flex h-[31px] w-[50px] items-center justify-center rounded-[5px] bg-white/10">
            <span className="text-[12px] font-bold italic text-white tracking-tighter">VISA</span>
          </div>
          <div className="flex h-[31px] w-[50px] items-center justify-center rounded-[5px] bg-white/10">
            <span className="text-[10px] font-bold italic text-white">PayPal</span>
          </div>
          <div className="flex h-[31px] w-[50px] items-center justify-center rounded-[5px] bg-white/10">
            <span className="text-[11px] font-bold text-white tracking-tighter">stripe</span>
          </div>
          <div className="flex h-[31px] w-[50px] items-center justify-center rounded-[5px] bg-white/10">
            <div className="flex">
              <div className="h-[14px] w-[14px] rounded-full bg-white opacity-80"></div>
              <div className="-ml-1.5 h-[14px] w-[14px] rounded-full bg-white opacity-60"></div>
            </div>
          </div>
          <div className="flex h-[31px] w-[50px] items-center justify-center rounded-[5px] bg-white/10 text-center leading-[8px]">
            <span className="text-[8px] font-bold text-white uppercase opacity-80">Cash on<br />Delivery</span>
          </div>
        </div>
        <div className="mt-1 text-center font-sans text-[14.4px] text-white/80">
          Copyright 2025 © BM AGENCY Theme
        </div>
      </div>
    </footer>
  );
}
