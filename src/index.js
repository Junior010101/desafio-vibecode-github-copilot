/**
 * index.js
 * Validador de Bandeiras de Cartão de Crédito
 * * ATENÇÃO: A ordem das verificações é CRÍTICA devido à sobreposição de BINs.
 */

const validateCard = (cardNumber) => {
    const cleanNumber = cardNumber.replace(/\D/g, '');

    // 1. Verificação de Integridade Matemática (Luhn)
    if (!isValidLuhn(cleanNumber)) {
        return { valid: false, banner: "Inválido (Luhn Check Fail)" };
    }

    const length = cleanNumber.length;
    let banner = "Desconhecida";

    // 2. Motor de Regras (Ordem por Especificidade)
    
    // ELO - Frequentemente usa prefixos de outras bandeiras no Brasil
    if (/^(4011|4312|4389|4514|4576|5041|5067|5090|6277|6362|6363|6504|6505|6507|6509|6516|6550)/.test(cleanNumber)) {
        banner = "Elo";
    } 
    // JCB
    else if (/^35(?:2[89]|[3-8][0-9])/.test(cleanNumber)) {
        banner = "JCB";
    }
    // DINERS CLUB (Padrão 14 dígitos ou prefixo 300-305, 36, 38)
    else if (/^3(?:0[0-5]|[68][0-9])/.test(cleanNumber) || (length === 14 && /^5/.test(cleanNumber))) {
        banner = "Diners Club";
    }
    // AMERICAN EXPRESS
    else if (/^3[47]/.test(cleanNumber)) {
        banner = "American Express";
    }
    // DISCOVER
    else if (/^(6011|622|64[4-9]|65)/.test(cleanNumber)) {
        banner = "Discover";
    }
    // HIPERCARD
    else if (/^6062/.test(cleanNumber)) {
        banner = "Hipercard";
    }
    // AURA
    else if (/^50/.test(cleanNumber)) {
        banner = "Aura";
    }
    // MASTERCARD (51-55 ou 2221-2720)
    else if (/^(5[1-5]|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)/.test(cleanNumber)) {
        banner = "MasterCard";
    }
    // ENROUTE
    else if (/^(2014|2149)/.test(cleanNumber)) {
        banner = "EnRoute";
    }
    // VISA (Sempre por último por ser o prefixo mais genérico '4')
    else if (/^4/.test(cleanNumber)) {
        banner = "Visa";
    }

    return {
        valid: true,
        banner: banner,
        length: length
    };
};

/**
 * Algoritmo de Luhn para validação de dígito verificador
 */
function isValidLuhn(number) {
    if (!number || number.length < 13) return false;
    let sum = 0;
    let shouldDouble = false;

    for (let i = number.length - 1; i >= 0; i--) {
        let digit = parseInt(number.charAt(i));
        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }
    return (sum % 10) === 0;
}

// --- ÁREA DE TESTE ---
const numerosParaTeste = [
    "4011111111111117", // Exemplo Elo (começa com 4)
    "4111111111111111", // Exemplo Visa
    "5123456789012346", // Exemplo MasterCard
    "341234567890123"   // Exemplo Amex
];

console.table(numerosParaTeste.map(n => ({
    numero: n,
    resultado: validateCard(n).banner
})));

