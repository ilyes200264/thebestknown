'use client';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function Portal() {
  const { t } = useLanguage();
  return (
    <main className='min-h-screen flex items-center justify-center bg-[#0f0f0f] text-white'>
      <div className='max-w-3xl w-full px-6 py-16 text-center'>
        <h1 className='text-3xl md:text-4xl font-bold mb-3'>{t('portal.bestknown.title')}</h1>
        <p className='text-gray-300 mb-10'>{t('portal.bestknown.subtitle')}</p>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <a
            href='https://kurtek.com'
            target='_blank'
            rel='noopener noreferrer'
            className='block rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-200 px-8 py-10 text-center cursor-pointer'
          >
            <div className='text-2xl font-semibold mb-2'>{t('portal.bestknown.kurtek.title')}</div>
            <div className='text-sm text-gray-400'>{t('portal.bestknown.kurtek.desc')}</div>
          </a>
          <Link
            href='/angitha'
            className='block rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-200 px-8 py-10 text-center'
          >
            <div className='text-2xl font-semibold mb-2'>{t('portal.bestknown.angitha.title')}</div>
            <div className='text-sm text-gray-400'>{t('portal.bestknown.angitha.desc')}</div>
          </Link>
        </div>
        <p className='mt-12 text-sm text-gray-400'>{t('portal.bestknown.managedBy')}</p>
      </div>
    </main>
  );
}
