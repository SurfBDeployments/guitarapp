import React, { useState } from "react";
import { BottomNav } from "./bottomnav";

import {

    Menu,
    Share2,
    HelpCircle,
    Lock,
    X,
    Radio,
    ClefTreble,
    ListMusic,
    ChevronRight,
    ArrowLeft

} from "lucide-react";

import Guitars from "../../imports/10guitarpdpherocropbw.png";
import JamMasterLogo from "../../imports/jammasterlogo2.png";
import JamMasterInvert from "../../imports/jammasterlogo2invert.png";

export type Screen = "instrument" | "tune" | "music" | "tools";



interface ProfileOverlayProps {
    onClose: () => void;
    onSignOut: () => void;
    onPrivacy: () => void;
    onTunerSettings: () => void;
}

function ProfileOverlay({ onClose, onSignOut, onPrivacy, onTunerSettings }: ProfileOverlayProps) {
    return (
        <div className="absolute inset-0 z-40 flex" onClick={onClose}>
            <div
                className="relative flex flex-col overflow-y-auto"
                style={{ width: "80%", background: "#ffffff", flexShrink: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    className="relative flex items-end px-5 pb-5"
                    style={{
                        height: 175,
                        background: "#000000",
                        backgroundImage: `url(${Guitars})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="text-center mb-1" style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: '40px', marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                        <img
                            src={JamMasterInvert}
                            alt="JamMaster Tuning"
                            className="w-[42px] h-[50px]"
                        />

                        <h1 className="font-bold text-foreground leading-tight" style={{
                            fontSize: 28,
                            color: "#ffffff",
                            letterSpacing: "-0.02em"

                        }}>
                            JamMaster<span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>Tuning</span>
                        </h1>
                    </div>

                </div>

                <div className="px-5 py-5 border-b border-border">
                    <p className="text-sm font-bold text-foreground mb-3">My Profile</p>
                    <p className="text-sm font-medium text-foreground">Brian M</p>
                    <p className="text-sm text-foreground mt-0.5 underline cursor-pointer">
                        <a href="mailto:jamMaster@gmail.com" >
                            jamMaster@gmail.com
                        </a>
                    </p>
                    <button
                        className="mt-3 text-sm font-medium text-[#c0392b]"
                        onClick={onSignOut}
                    >
                        Sign Out
                    </button>
                </div>


                <div className="px-5 py-5 border-b border-border">
                    <p className="text-sm font-bold text-foreground mb-4">Tool Settings</p>
                    <div className="flex flex-col gap-3.5">
                        {[
                            {
                                label: "Tuner",
                                Icon: Radio,
                                onClick: () => {
                                    onClose();
                                    onTunerSettings();
                                }
                            },
                            { label: "Scales", Icon: ClefTreble },
                            { label: "Chords", Icon: ListMusic },
                        ].map(({ label, Icon, onClick }) => (
                            <button
                                key={label}
                                type="button"
                                onClick={onClick}
                                className="flex items-center justify-start gap-4 w-full text-left hover:opacity-70 transition-opacity"
                            >
                                <Icon size={18} className="text-muted-foreground" />
                                <span className="text-sm text-foreground">{label}</span>
                                <ChevronRight size={15} className="text-muted-foreground ml-auto" />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="px-5 py-5">
                    <p className="text-sm font-bold text-foreground mb-4">Tuner Support</p>
                    <div className="flex flex-col gap-3.5">
                        {[
                            { label: "App Share", Icon: Share2 },
                            { label: "Help?", Icon: HelpCircle },
                            {
                                label: "Privacy",
                                Icon: Lock,
                                onClick: () => {
                                    onClose();
                                    onPrivacy?.();
                                },
                            },
                        ].map(({ Icon, label, onClick }) => (
                            <button
                                key={label}
                                type="button"
                                onClick={onClick}
                                className="flex items-center justify-start gap-4 w-full text-left hover:opacity-70 transition-opacity cursor-pointer"
                            >
                                <Icon size={18} className="text-muted-foreground" />
                                <span className="text-sm text-foreground">{label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-auto px-5 py-4 border-t border-border">
                    <p className="text-sm text-muted-foreground text-center font-mono">
                        JamMaster<span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>Tuning</span>
                    </p>
                </div>
            </div>

            <div
                className="flex-1 flex flex-col items-center pt-3"
                style={{ background: "linear-gradient(to bottom, #FFE8A3 95%, #ffffff 100%)" }}
            >
                <button
                    className="w-8 h-8 flex items-center justify-center mt-1"
                    onClick={onClose}
                >
                    <X size={18} className="text-foreground" />
                </button>
            </div>
        </div>
    );
}


interface AppLayoutProps {
    children: React.ReactNode;
    activeScreen: Screen;
    onSelectScreen: (id: Screen) => void;
    onSignOut: () => void;
    onPrivacy: () => void;
    onForgot: () => void;
    onBack?: () => void;
    canGoBack?: boolean;
    showLogo?: boolean;
    hideBottomNav?: boolean;
    onTunerSettings: () => void;
}

export function AppLayout({
    children,
    activeScreen,
    onSelectScreen,
    onSignOut,
    onPrivacy,
    onBack,
    onTunerSettings,
    canGoBack = true,
    showLogo = false,
    hideBottomNav = false
}: AppLayoutProps) {
    const [menuOpen, setMenuOpen] = useState(false);


    const handleBackClick = () => {
        if (onBack) {
            onBack();
        } else {
            window.history.back();
        }
    };

    return (
        <div className="flex flex-col h-full w-full relative" style={{
            minHeight: "800px"
        }} >
            {/* Drawer Overlay */}
            <section>
                {menuOpen && (
                    <ProfileOverlay
                        onClose={() => setMenuOpen(false)}
                        onSignOut={() => {
                            setMenuOpen(false);
                            onSignOut();
                        }}
                        onPrivacy={() => {
                            setMenuOpen(false);
                            onPrivacy();
                        }}
                        onTunerSettings={() => {
                            setMenuOpen(false);
                            onTunerSettings();
                        }}

                    />

                )}
            </section>

            {/* Top Header Row with Back, Title, and Hamburger */}
            <header>
                <div className="w-full flex justify-between items-center px-4 py-4 border-b border-black/10 bg-white/40 backdrop-blur-sm shrink-0">
                    {showLogo ? (
                        <a href="/" aria-label="JamMaster Tuning home">
                            <img
                                src={JamMasterLogo}
                                alt="JamMaster Tuning"
                                className="w-[auto] h-[40px] object-contain"
                            />
                        </a>
                    ) : canGoBack ? (
                        <button
                            onClick={handleBackClick}
                            className="text-sm font-medium text-gray-800 hover:text-black transition-colors"
                        >
                            <ArrowLeft size={18} style={{ display: "inline" }} /> Back
                        </button>
                    ) : (
                        <div className="w-12" />
                    )}
                    <a href="/" aria-label="JamMaster Tuning home">
                        <span className="font-sans font-bold text-2xl text-foreground tracking-wide">
                            JamMaster<span style={{ fontWeight: 'normal', fontStyle: 'italic' }}>Tuning</span>
                        </span>
                    </a>

                    <div className="flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open menu"
                            className="w-7 h-7 flex items-center justify-center"
                        >
                            <Menu size={20} className="text-foreground" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Active Screen View */}
            <main>
                <div className="flex-1 overflow-y-auto">{children}</div>
            </main>

            {/* Bottom Nav Bar */}
            {!hideBottomNav && (
                <nav>
                    <BottomNav activeScreen={activeScreen} onSelect={onSelectScreen} />
                </nav>
            )}
        </div>
    );
}