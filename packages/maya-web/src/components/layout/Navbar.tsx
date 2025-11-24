import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { LanguageSelector } from '../LanguageSelector'
import { ThemeToggle } from '../ui/theme-toggle'
import { ViewMode, NavigationItem } from '../../types/navigation'

interface NavbarProps {
    currentView: ViewMode
    onViewChange: (view: ViewMode) => void
    navigation: NavigationItem[]
}

export function Navbar({ currentView, onViewChange, navigation }: NavbarProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            id="navbar"
            className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled
                ? 'bg-background/80 backdrop-blur-md border-border shadow-sm'
                : 'bg-background/50 backdrop-blur-sm border-transparent'
                }`}
            role="navigation"
            aria-label="Main navigation"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo / Brand */}
                    <div className="flex items-center">
                        <button
                            id="navbar-logo"
                            onClick={() => onViewChange('sync' as ViewMode)}
                            className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
                            aria-label="Kinmaya home"
                        >
                            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300" aria-hidden="true">
                                <span className="text-2xl">🌞</span>
                            </div>
                            <h1 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                Kinmaya
                            </h1>
                        </button>
                    </div>

                    {/* Desktop Navigation */}
                    <div id="navbar-desktop" className="hidden lg:flex items-center space-x-1">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            const isActive = currentView === item.id
                            return (
                                <button
                                    key={item.id}
                                    id={`navbar-desktop-${item.id}`}
                                    onClick={() => onViewChange(item.id as ViewMode)}
                                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${isActive
                                        ? 'text-primary-foreground bg-primary shadow-sm'
                                        : 'text-muted-foreground hover:underline'
                                        }`}
                                    title={item.name}
                                    aria-current={isActive ? 'page' : undefined}
                                    aria-label={`Navigate to ${item.name}`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{item.name}</span>
                                </button>
                            )
                        })}
                        <div id="navbar-desktop-separator" className="h-6 w-px bg-border mx-2" />
                        <div id="navbar-desktop-controls" className="flex items-center gap-1">
                            <LanguageSelector variant="icon" />
                            <ThemeToggle />
                        </div>
                    </div>

                    {/* Tablet Navigation - icons only */}
                    <div id="navbar-tablet" className="hidden md:flex lg:hidden items-center space-x-1">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            const isActive = currentView === item.id
                            return (
                                <button
                                    key={item.id}
                                    id={`navbar-tablet-${item.id}`}
                                    onClick={() => onViewChange(item.id as ViewMode)}
                                    className={`p-2 rounded-full transition-colors duration-200 ${isActive
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                    title={item.name}
                                    aria-current={isActive ? 'page' : undefined}
                                    aria-label={`Navigate to ${item.name}`}
                                >
                                    <Icon className="w-5 h-5" />
                                </button>
                            )
                        })}
                        <div id="navbar-tablet-separator" className="h-6 w-px bg-border mx-2" />
                        <div id="navbar-tablet-controls" className="flex items-center gap-1">
                            <LanguageSelector variant="icon" />
                            <ThemeToggle />
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div id="navbar-mobile-controls" className="md:hidden flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            id="navbar-mobile-toggle"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/50"
                            aria-label="Toggle menu"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="navbar-mobile-menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div
                id="navbar-mobile-menu"
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-[500px] opacity-100 border-b border-border' : 'max-h-0 opacity-0'
                    }`}
                role="navigation"
                aria-label="Mobile navigation menu"
            >
                <div className="px-4 py-3 space-y-1 bg-background/95 backdrop-blur-xl">
                    <div id="navbar-mobile-language" className="flex justify-end mb-2">
                        <LanguageSelector variant="compact" />
                    </div>
                    {navigation.map((item) => {
                        const Icon = item.icon
                        const isActive = currentView === item.id
                        return (
                            <button
                                key={item.id}
                                id={`navbar-mobile-${item.id}`}
                                onClick={() => {
                                    onViewChange(item.id as ViewMode)
                                    setMobileMenuOpen(false)
                                }}
                                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'bg-primary/10 text-primary border border-primary/20'
                                    : item.warning
                                        ? 'text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                                    }`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                                {item.name}
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}
