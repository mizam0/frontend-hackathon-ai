const NAME_CHARS = /[^\p{L}\s'’.-]/gu;
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const EMAIL_PATTERN = "[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}";

export const PHONE_PLACEHOLDER = "+7 (900) 000-00-00";

// Только для однострочных полей. Пробел в конце строки не трогаем, иначе его невозможно набрать:
// обрезать нужно при отправке. Для textarea эти функции не используются, чтобы не склеивать переносы строк.
export const collapseSpaces = (v: string) => v.replace(/^\s+/, "").replace(/[ \t]{2,}/g, " ");

export const cleanText = (v: string) => collapseSpaces(v.replace(CONTROL_CHARS, ""));
export const cleanName = (v: string) => collapseSpaces(v.replace(NAME_CHARS, ""));
export const cleanEmail = (v: string) => v.replace(/\s/g, "");
export const digitsOnly = (v: string, max: number) => v.replace(/\D/g, "").slice(0, max);

export const isEmail = (v: string) => EMAIL_RE.test(v.trim());

const nationalDigits = (raw: string) => {
    let d = raw.replace(/\D/g, "");
    const hasPlus = raw.trimStart().startsWith("+");
    if (d && (d[0] === "7" || d[0] === "8") && (hasPlus || d.length !== 10)) d = d.slice(1);
    return d.slice(0, 10);
};

export const formatPhone = (raw: string) => {
    if (!raw.replace(/\D/g, "")) return "";
    const n = nationalDigits(raw);
    let out = "+7";
    if (n.length) out += ` (${n.slice(0, 3)}`;
    if (n.length > 3) out += `) ${n.slice(3, 6)}`;
    if (n.length > 6) out += `-${n.slice(6, 8)}`;
    if (n.length > 8) out += `-${n.slice(8, 10)}`;
    return out;
};

export const isPhoneComplete = (v: string) => nationalDigits(v).length === 10;
export const normalizePhone = (v: string) => (isPhoneComplete(v) ? `+7${nationalDigits(v)}` : "");

export const phoneError = (v: string, required = false) => {
    if (!v.replace(/\D/g, "") || v.trim() === "+7") return required ? "Укажите номер телефона" : null;
    return isPhoneComplete(v) ? null : `Введите номер полностью: ${PHONE_PLACEHOLDER}`;
};

export const nameError = (v: string, label = "Имя", min = 2) => {
    const t = v.trim();
    if (!t) return `Укажите ${label.toLowerCase()}`;
    if (t.length < min) return `${label}: минимум ${min} символа`;
    return null;
};

export const fullNameError = (v: string) => {
    const t = v.trim();
    if (!t) return "Укажите ФИО";
    if (t.split(/\s+/).length < 2) return "Укажите фамилию и имя через пробел";
    if (t.length < 3) return "Слишком короткое ФИО";
    return null;
};

export const digitsError = (v: string, len: number, label: string) => {
    if (!v) return `Укажите ${label}`;
    return v.length === len ? null : `${label}: ровно ${len} цифр (сейчас ${v.length})`;
};

// Контакт для связи: почта, Telegram (@ник или ссылка) либо телефон.
export const contactError = (v: string) => {
    const t = v.trim();
    if (t.length < 3) return "Укажите, как с вами связаться";
    if (isEmail(t)) return null;
    if (/^@[A-Za-z0-9_]{5,32}$/.test(t)) return null;
    if (/^(https?:\/\/)?(t\.me|telegram\.me)\/\S+$/i.test(t)) return null;
    const digits = t.replace(/\D/g, "").length;
    if (/^\+?[\d\s()-]+$/.test(t) && digits >= 10 && digits <= 15) return null;
    return "Telegram (@username), телефон или почта";
};
