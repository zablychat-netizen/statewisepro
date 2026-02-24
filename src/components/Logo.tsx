interface LogoProps {
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'full' | 'icon';
    color?: 'brand' | 'white' | 'dark';
}

export default function Logo({ className = '', size = 'md', variant = 'full', color = 'brand' }: LogoProps) {
    const sizes = {
        sm: { icon: 24, text: 'text-lg', gap: 'gap-1.5' },
        md: { icon: 32, text: 'text-2xl', gap: 'gap-2' },
        lg: { icon: 48, text: 'text-4xl', gap: 'gap-3' },
    };

    const colors = {
        brand: { primary: '#4F46E5', secondary: '#6366F1', text: 'text-foreground' },
        white: { primary: '#FFFFFF', secondary: '#E0E7FF', text: 'text-white' },
        dark: { primary: '#4F46E5', secondary: '#6366F1', text: 'text-foreground' },
    };

    const s = sizes[size];
    const c = colors[color];

    return (
        <div className={`flex items-center ${s.gap} ${className}`}>
            {/* Icon Mark - Abstract S/Shield */}
            <svg
                width={s.icon}
                height={s.icon}
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Shield shape */}
                <path
                    d="M24 4L6 12V22C6 33.1 13.68 43.38 24 46C34.32 43.38 42 33.1 42 22V12L24 4Z"
                    fill={c.primary}
                    opacity="0.12"
                />
                {/* Stylized S path */}
                <path
                    d="M24 4L6 12V22C6 33.1 13.68 43.38 24 46C34.32 43.38 42 33.1 42 22V12L24 4Z"
                    stroke={c.primary}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    fill="none"
                />
                {/* Checkmark inside shield */}
                <path
                    d="M16 24L22 30L34 18"
                    stroke={c.primary}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Accent dot */}
                <circle cx="38" cy="10" r="3" fill={c.secondary} />
            </svg>

            {variant === 'full' && (
                <span className={`${s.text} font-bold ${c.text} tracking-tight`}>
                    <span style={{ color: c.primary }}>State</span>
                    <span>Wise</span>
                    <span style={{ color: c.primary }}>Pro</span>
                </span>
            )}
        </div>
    );
}
