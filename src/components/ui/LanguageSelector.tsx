'use client'

import { useState, useEffect } from 'react'
import { Globe, Check } from 'lucide-react'
import { Language, translationService } from '@/lib/translations'

interface LanguageSelectorProps {
  onLanguageChange?: (lang: Language) => void
  className?: string
}

export default function LanguageSelector({ onLanguageChange, className = '' }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en')
  const languages = translationService.getAvailableLanguages()

  useEffect(() => {
    // Load saved language or detect browser language
    const savedLang = localStorage.getItem('preferredLanguage') as Language
    const detectedLang = savedLang || translationService.detectBrowserLanguage()
    setCurrentLanguage(detectedLang)
    translationService.setLanguage(detectedLang)
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setCurrentLanguage(lang)
    translationService.setLanguage(lang)
    setIsOpen(false)
    
    if (onLanguageChange) {
      onLanguageChange(lang)
    }
    
    // Trigger a custom event for other components to listen to
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }))
  }

  const currentLangInfo = languages.find(l => l.code === currentLanguage)

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg hover:bg-accent transition-colors"
        aria-label="Select language"
      >
        <Globe size={16} />
        <span className="text-sm font-medium">{currentLangInfo?.nativeName || 'English'}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-64 bg-card rounded-lg shadow-lg border border-border z-50 max-h-96 overflow-y-auto">
            <div className="p-2">
              <div className="px-3 py-2 text-sm font-semibold text-muted-foreground">
                Select Language
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors ${
                    currentLanguage === lang.code ? 'bg-accent' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{getFlagEmoji(lang.code)}</span>
                    <div className="text-left">
                      <div className="font-medium">{lang.nativeName}</div>
                      <div className="text-xs text-muted-foreground">{lang.name}</div>
                    </div>
                  </div>
                  {currentLanguage === lang.code && (
                    <Check size={16} className="text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Helper function to get flag emoji for each language
function getFlagEmoji(langCode: Language): string {
  const flags: Record<Language, string> = {
    en: '🇬🇧',
    es: '🇪🇸',
    fr: '🇫🇷',
    de: '🇩🇪',
    zh: '🇨🇳',
    ja: '🇯🇵',
    pt: '🇵🇹',
    ar: '🇸🇦',
    hi: '🇮🇳',
    ru: '🇷🇺',
    ko: '🇰🇷',
    it: '🇮🇹'
  }
  return flags[langCode] || '🌐'
}