import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFileText, FiAward, FiDownload, FiExternalLink, FiCheck } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import documents from '../data/documents.json';

/* ─── Animated Download Button ─── */
function DownloadButton({ href, featured }) {
    const [state, setState] = useState('idle'); // idle | downloading | complete
    const canvasRef = useRef(null);
    const rafId = useRef(null);
    const particles = useRef([]);
    const progress = useRef(0);

    const size = featured ? 48 : 42;
    const btnPadding = featured ? '12px 28px' : '10px 22px';
    const fontSize = featured ? '0.95rem' : '0.85rem';

    // Confetti particle burst on complete
    const spawnConfetti = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const colors = ['#6c63ff', '#00d4ff', '#4ade80', '#ff6b6b', '#f59e0b', '#8b83ff'];
        particles.current = [];

        for (let i = 0; i < 30; i++) {
            const angle = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.8;
            const speed = Math.random() * 5 + 2.5;
            particles.current.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1,
                size: Math.random() * 4 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1,
                decay: Math.random() * 0.015 + 0.012,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.2,
                shape: Math.random() > 0.5 ? 'rect' : 'circle',
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = false;
            for (const p of particles.current) {
                if (p.life <= 0) continue;
                alive = true;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.12; // gravity
                p.vx *= 0.98;
                p.life -= p.decay;
                p.rotation += p.rotSpeed;

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;

                if (p.shape === 'rect') {
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
            if (alive) {
                rafId.current = requestAnimationFrame(animate);
            }
        };
        rafId.current = requestAnimationFrame(animate);
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, []);

    const handleDownload = (e) => {
        if (state !== 'idle') {
            e.preventDefault();
            return;
        }

        // Don't prevent default — let the actual download happen
        setState('downloading');
        progress.current = 0;

        // Simulate progress animation (the real download happens via the <a> tag)
        const interval = setInterval(() => {
            progress.current += Math.random() * 15 + 5;
            if (progress.current >= 100) {
                progress.current = 100;
                clearInterval(interval);
                setState('complete');
                // Trigger confetti
                setTimeout(() => spawnConfetti(), 100);
                // Reset after showing success
                setTimeout(() => setState('idle'), 2800);
            }
            // Force re-render for progress ring
            setState((prev) => prev === 'downloading' ? 'downloading' : prev);
        }, 120);
    };

    const ringRadius = 16;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference - (progress.current / 100) * ringCircumference;

    return (
        <div style={{ position: 'relative', display: 'inline-flex' }}>
            {/* Confetti canvas */}
            <canvas
                ref={canvasRef}
                width={240}
                height={160}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                    zIndex: 10,
                }}
            />

            <a
                href={href}
                download
                onClick={handleDownload}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: btnPadding,
                    background: state === 'complete'
                        ? 'linear-gradient(135deg, #4ade80, #22c55e)'
                        : 'var(--gradient-1)',
                    color: 'white',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize,
                    fontWeight: 600,
                    cursor: state === 'idle' ? 'pointer' : 'default',
                    transition: 'all 0.4s cubic-bezier(.25,.46,.45,.94)',
                    textDecoration: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                    minWidth: state !== 'idle' ? 150 : 'auto',
                    justifyContent: 'center',
                    boxShadow: state === 'complete'
                        ? '0 0 24px rgba(74,222,128,0.4), 0 0 48px rgba(74,222,128,0.2)'
                        : state === 'downloading'
                        ? '0 0 20px var(--glow-primary)'
                        : 'none',
                }}
            >
                <AnimatePresence mode="wait">
                    {state === 'idle' && (
                        <motion.span
                            key="idle"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                        >
                            <FiDownload size={16} />
                            Download
                        </motion.span>
                    )}

                    {state === 'downloading' && (
                        <motion.span
                            key="downloading"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.25 }}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
                        >
                            {/* SVG progress ring */}
                            <svg width={36} height={36} style={{ flexShrink: 0 }}>
                                <circle
                                    cx={18}
                                    cy={18}
                                    r={ringRadius}
                                    fill="none"
                                    stroke="rgba(255,255,255,0.2)"
                                    strokeWidth={2.5}
                                />
                                <motion.circle
                                    cx={18}
                                    cy={18}
                                    r={ringRadius}
                                    fill="none"
                                    stroke="white"
                                    strokeWidth={2.5}
                                    strokeLinecap="round"
                                    strokeDasharray={ringCircumference}
                                    animate={{ strokeDashoffset: ringOffset }}
                                    transition={{ duration: 0.15, ease: 'easeOut' }}
                                    style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                                />
                                {/* Animated arrow bouncing down */}
                                <motion.g
                                    animate={{ y: [0, 2, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <line x1="18" y1="12" x2="18" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                    <polyline points="14,19 18,23 22,19" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </motion.g>
                            </svg>
                            <span style={{ fontSize: '0.82rem', fontWeight: 700, minWidth: 38 }}>
                                {Math.round(progress.current)}%
                            </span>
                        </motion.span>
                    )}

                    {state === 'complete' && (
                        <motion.span
                            key="complete"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: [0.5, 1.15, 1] }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                        >
                            <motion.div
                                initial={{ rotate: -90 }}
                                animate={{ rotate: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                            >
                                <FiCheck size={18} strokeWidth={3} />
                            </motion.div>
                            Downloaded!
                        </motion.span>
                    )}
                </AnimatePresence>

                {/* Shimmer sweep on downloading */}
                {state === 'downloading' && (
                    <motion.div
                        animate={{ left: ['-100%', '200%'] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            width: '40%',
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
                            pointerEvents: 'none',
                        }}
                    />
                )}
            </a>
        </div>
    );
}

/* ─── Document Card ─── */
function DocumentCard({ doc, featured }) {
    const isResume = doc.type === 'resume';
    const isInternship = doc.type === 'internship';
    const Icon = isResume ? FiFileText : isInternship ? FiAward : FiFileText;
    const accentColor = isResume ? 'var(--color-primary)' : 'var(--color-accent)';
    const glowColor = isResume ? 'var(--glow-primary)' : 'var(--glow-accent)';
    const bgTint = isResume
        ? 'rgba(108, 99, 255, 0.08)'
        : 'rgba(0, 212, 255, 0.08)';

    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: featured ? 32 : 24,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                cursor: 'default',
                transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 12px 40px ${glowColor}`;
                e.currentTarget.style.borderColor = accentColor;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
        >
            {/* Icon badge */}
            <div style={{
                width: featured ? 56 : 48,
                height: featured ? 56 : 48,
                borderRadius: 'var(--radius-md)',
                background: bgTint,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: accentColor,
                flexShrink: 0,
            }}>
                <Icon size={featured ? 26 : 22} />
            </div>

            {/* Content */}
            <div style={{ flex: 1 }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 6,
                    flexWrap: 'wrap',
                }}>
                    <h3 style={{
                        fontSize: featured ? '1.25rem' : '1.05rem',
                        fontWeight: 700,
                        lineHeight: 1.3,
                    }}>
                        {doc.title}
                    </h3>
                    <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: accentColor,
                        background: bgTint,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-sm)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                    }}>
                        {doc.type}
                    </span>
                </div>

                <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginBottom: 4,
                }}>
                    {doc.description}
                </p>

                <span style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                }}>
                    {doc.date}
                </span>
            </div>

            {/* Action buttons */}
            <div style={{
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap',
                alignItems: 'center',
            }}>
                <DownloadButton href={doc.file} featured={featured} />
                <a
                    href={doc.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{
                        padding: featured ? '12px 28px' : '10px 22px',
                        fontSize: featured ? '0.95rem' : '0.85rem',
                        textDecoration: 'none',
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <FiExternalLink size={16} />
                    View
                </a>
            </div>

            {/* Decorative glow */}
            <div style={{
                position: 'absolute',
                bottom: -30,
                right: -30,
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: bgTint,
                filter: 'blur(20px)',
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute',
                top: -20,
                left: -20,
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: bgTint,
                filter: 'blur(18px)',
                pointerEvents: 'none',
            }} />
        </motion.div>
    );
}

export default function Documents() {
    const resume = documents.filter((d) => d.type === 'resume');
    const internshipDocs = documents.filter((d) => d.type === 'internship');

    return (
        <section id="documents" style={{ position: 'relative' }}>
            <div className="section-container">
                <ScrollReveal>
                    <h2 className="section-title gradient-text">Documents</h2>
                    <p className="section-subtitle">
                        Download my resume and internship documents
                    </p>
                </ScrollReveal>

                {/* Resume — featured */}
                {resume.length > 0 && (
                    <div style={{ marginBottom: 40 }}>
                        <ScrollReveal>
                            <h3 style={{
                                fontSize: '1.15rem',
                                fontWeight: 600,
                                color: 'var(--color-primary)',
                                marginBottom: 16,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                            }}>
                                <FiFileText size={18} />
                                Resume
                            </h3>
                        </ScrollReveal>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
                            gap: 20,
                        }}>
                            {resume.map((doc, index) => (
                                <ScrollReveal key={doc.id} delay={index * 0.1}>
                                    <DocumentCard doc={doc} featured />
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                )}

                {/* Certificates */}
                {internshipDocs.length > 0 && (
                    <div>
                        <ScrollReveal>
                            <h3 style={{
                                fontSize: '1.15rem',
                                fontWeight: 600,
                                color: 'var(--color-accent)',
                                marginBottom: 16,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                            }}>
                                <FiAward size={18} />
                                Internship Documents
                            </h3>
                        </ScrollReveal>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                            gap: 20,
                        }}>
                            {internshipDocs.map((doc, index) => (
                                <ScrollReveal key={doc.id} delay={index * 0.1}>
                                    <DocumentCard doc={doc} />
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
