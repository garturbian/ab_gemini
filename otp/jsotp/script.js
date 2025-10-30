const masterKeyInput = document.getElementById('masterKey');
const messageInput = document.getElementById('message');
const keyTextarea = document.getElementById('key');
const encryptBtn = document.getElementById('encryptBtn');
const decryptBtn = document.getElementById('decryptBtn');

let masterKey = '';

window.addEventListener('load', () => {
    encryptBtn.disabled = true;
    decryptBtn.disabled = true;
});

masterKeyInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            masterKey = e.target.result;
            alert('Master key loaded.');
            encryptBtn.disabled = false;
            decryptBtn.disabled = false;
        };
        reader.readAsText(file);
    }
});

encryptBtn.addEventListener('click', () => {
    const message = messageInput.value;
    if (!message) {
        alert('Message cannot be empty.');
        return;
    }
    if (masterKey.length < message.length) {
        alert('Key is too short!');
        return;
    }

    const keySlice = masterKey.substring(0, message.length);
    let encryptedMessage = '';
    for (let i = 0; i < message.length; i++) {
        encryptedMessage += String.fromCharCode(message.charCodeAt(i) ^ keySlice.charCodeAt(i));
    }

    const now = new Date();
    const year = now.getUTCFullYear();
    const month = String(now.getUTCMonth() + 1).padStart(2, '0');
    const day = String(now.getUTCDate()).padStart(2, '0');
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const minutes = String(now.getUTCMinutes()).padStart(2, '0');
    const seconds = String(now.getUTCSeconds()).padStart(2, '0');
    const timestamp = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

    keyTextarea.value = `${timestamp}|${encryptedMessage}`;

    masterKey = masterKey.substring(message.length);
    updateMasterKeyFile();
});

decryptBtn.addEventListener('click', () => {
    const encryptedInputValue = messageInput.value;
    if (!encryptedInputValue) {
        alert('Message (ciphertext) cannot be empty.');
        return;
    }
    const parts = encryptedInputValue.split('|');
    if (parts.length !== 2) {
        alert('Invalid encrypted message format. Expected YYYY-MM-DD HH:MM:SS|ciphertext');
        return;
    }

    const encryptedMessage = parts[1];

    if (masterKey.length < encryptedMessage.length) {
        alert('Key is too short!');
        return;
    }

    const keySlice = masterKey.substring(0, encryptedMessage.length);
    let decryptedMessage = '';
    for (let i = 0; i < encryptedMessage.length; i++) {
        decryptedMessage += String.fromCharCode(encryptedMessage.charCodeAt(i) ^ keySlice.charCodeAt(i));
    }

    keyTextarea.value = decryptedMessage;

    masterKey = masterKey.substring(encryptedMessage.length);
    updateMasterKeyFile();
});

function updateMasterKeyFile() {
    const blob = new Blob([masterKey], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'master_key.txt';
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link); // Clean up
}