import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const LABELS = {
    en: { show: 'Show password', hide: 'Hide password' },
    es: { show: 'Mostrar contraseña', hide: 'Ocultar contraseña' },
    ko: { show: '비밀번호 보기', hide: '비밀번호 숨기기' },
}

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>

export default function PasswordInput({ style, ...inputProps }: Props) {
    const { language } = useLanguage()
    const [visible, setVisible] = useState(false)
    const labels = LABELS[language as keyof typeof LABELS] ?? LABELS.en
    // The wrapper takes the bottom margin so the icon stays centered on the input.
    const { marginBottom, ...fieldStyle } = style ?? {}

    return (
        <div style={{ position: 'relative', marginBottom }}>
            <input
                {...inputProps}
                type={visible ? 'text' : 'password'}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                style={{ ...fieldStyle, paddingRight: '48px' }}
            />
            <button
                type="button"
                onClick={() => setVisible(v => !v)}
                aria-label={visible ? labels.hide : labels.show}
                title={visible ? labels.hide : labels.show}
                style={{
                    position: 'absolute', top: 0, bottom: 0, right: 0, width: '44px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'none', border: 'none', padding: 0, cursor: 'pointer',
                    color: 'var(--color-text-muted)',
                }}
            >
                {visible ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
        </div>
    )
}