/**
 * This file will run all the client-side cryptography
 * for the application. It will use PBKDF2 derivation function to turn 
 * passwords into a secure key. 
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const PBKDF2_ITERATIONS = 600_000;

export async function deriveKeys(password, salt) {
    const baseKey = await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2", false, ["deriveBits"]);
    const parameters_PBKDF2 = {
        name : "PBKDF2",
        hash : "SHA-256",
        salt : salt,
        iterations : PBKDF2_ITERATIONS
    };

    const bits = await crypto.subtle.deriveBits(parameters_PBKDF2, baseKey, 256);

    const hkdfKey = await crypto.subtle.importKey("raw", bits, "HKDF", false, ["deriveKey", "deriveBits"]);
    const empty = new Uint8Array(0);
    const parameters_HKDF_encrypt_key = {
        name: "HKDF", 
        hash: "SHA-256", 
        salt: empty, 
        info: encoder.encode("vault-encryption")
    };
    
    const parameters_HKDF_authBits = {
        name: "HKDF", 
        hash: "SHA-256", 
        salt: empty, 
        info: encoder.encode("server-authentication")

    };
    
    const paramenters_AES_GCM = {
        name: "AES-GCM", 
        length: 256
    };
    
    const encrypt_key = await crypto.subtle.deriveKey(parameters_HKDF_encrypt_key, hkdfKey, paramenters_AES_GCM, false, ["encrypt", "decrypt"]);
    const auth_bits = await crypto.subtle.deriveBits(parameters_HKDF_authBits,hkdfKey, 256);

    return {encrypt_key, auth_key: toBase64(new Uint8Array(auth_bits))};

}

export async function encryptVault(key, vaultObject) {
    const vault_text = JSON.stringify(vaultObject);
    const bytes = encoder.encode(vault_text);
    const iv = genIV();
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, bytes);

    const base64_iv = toBase64(iv);
    const base64_ciphertext = toBase64(new Uint8Array(ciphertext));

    return {iv: base64_iv, ciphertext: base64_ciphertext};

}

export async function decryptVault(key, {iv, ciphertext}) {
    const iv_bytes = fromBase64(iv);
    const ciphertext_bytes = fromBase64(ciphertext);
    
    const decrypt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv_bytes }, key, ciphertext_bytes);

    const plaintext = decoder.decode(decrypt);

    return JSON.parse(plaintext);
}



export function genSalt() {
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    return salt;
}

export function genIV() {
    const IV = new Uint8Array(12);
    crypto.getRandomValues(IV);
    return IV;
}

export function toBase64(bytes) {
    let new_string = "";
    for (let i = 0; i < bytes.length; i++) {
        new_string += String.fromCharCode(bytes[i]);
    }

    return btoa(new_string);
}

export function fromBase64(str) {
    let binary = atob(str);
    const arr = new Uint8Array(binary.length);
    for (let i = 0; i < arr.length; i++) {
        arr[i] = binary.charCodeAt(i);
    }
    return arr;
}


