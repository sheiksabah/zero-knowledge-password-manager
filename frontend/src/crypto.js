/**
 * This file will run all the client-side cryptography
 * for the application
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder();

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

const salt = genSalt();
const IV = genIV();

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


