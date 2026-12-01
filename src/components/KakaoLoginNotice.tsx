import { useLanguage } from '../contexts/LanguageContext'
import { openFromKakaoInApp } from '../lib/platform'

const TEXT = {
    en: {
        title: 'Please open in another browser',
        body: 'Google sign-in may not work correctly inside KakaoTalk.',
        guest: 'Guest records do not move to another browser. To keep them, create an account with email on this screen.',
        open: 'Open in another browser',
        help: 'If nothing happens, choose "Open in other browser" from the menu of this screen.',
        close: 'Close',
    },
    es: {
        title: 'Abre en otro navegador',
        body: 'El inicio de sesión con Google puede no funcionar bien dentro de KakaoTalk.',
        guest: 'Los registros de invitado no pasan a otro navegador. Para conservarlos, crea una cuenta con correo en esta pantalla.',
        open: 'Abrir en otro navegador',
        help: 'Si no pasa nada, elige "Abrir en otro navegador" en el menú de esta pantalla.',
        close: 'Cerrar',
    },
    ko: {
        title: '다른 브라우저에서 열어 주세요',
        body: '카카오톡 안에서는 Google 로그인이 정상적으로 되지 않을 수 있습니다.',
        guest: '게스트 기록은 다른 브라우저로 옮겨지지 않습니다. 기록을 유지하려면 이 화면에서 이메일로 계정을 만들어 주세요.',
        open: '다른 브라우저로 열기',
        help: '버튼이 동작하지 않으면 화면의 메뉴에서 "다른 브라우저로 열기"를 눌러 주세요.',
        close: '닫기',
    },
}

export default function KakaoLoginNotice({ isGuest, onClose }: { isGuest?: boolean; onClose: () => void }) {
    const { language } = useLanguage()
    const t = TEXT[language as keyof typeof TEXT] ?? TEXT.en

    return (
        <div
            role="dialog"
            aria-modal="true"
            style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
            <div style={{ width: '100%', maxWidth: 360, maxHeight: '100%', overflowY: 'auto', background: '#ffffff', color: '#1e1b4b', borderRadius: '16px', padding: '22px', textAlign: 'left', wordBreak: 'keep-all' }}>
                <p style={{ fontWeight: 700, fontSize: '1.05rem', margin: '0 0 10px' }}>{t.title}</p>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 10px' }}>{t.body}</p>
                {isGuest && (
                    <p style={{ fontSize: '0.85rem', lineHeight: 1.6, margin: '0 0 10px', color: '#b45309' }}>{t.guest}</p>
                )}
                <button
                    type="button"
                    onClick={() => openFromKakaoInApp(`${window.location.origin}/login`)}
                    style={{ width: '100%', padding: '13px', borderRadius: '12px', border: 'none', background: '#7c3aed', color: '#ffffff', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' }}
                >
                    {t.open}
                </button>
                <p style={{ fontSize: '0.78rem', lineHeight: 1.5, margin: '10px 0', color: '#6b7280' }}>{t.help}</p>
                <button
                    type="button"
                    onClick={onClose}
                    style={{ width: '100%', padding: '10px', border: 'none', background: 'none', color: '#6b7280', fontSize: '0.88rem', cursor: 'pointer' }}
                >
                    {t.close}
                </button>
            </div>
        </div>
    )
}