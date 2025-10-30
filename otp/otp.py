import argparse
import base64
import os

def process_otp(text_bytes, key_bytes):
    """Performs a byte-wise XOR operation."""
    if len(key_bytes) < len(text_bytes):
        raise ValueError("Key must be at least as long as the message.")
    
    processed = bytearray()
    for i in range(len(text_bytes)):
        processed.append(text_bytes[i] ^ key_bytes[i])
        
    return bytes(processed)

def main():
    # Set up argument parser
    parser = argparse.ArgumentParser(
        description="Encrypt or decrypt a message using a One-Time Pad (OTP).",
        formatter_class=argparse.RawTextHelpFormatter,
        epilog=r"""
Examples:
  - To encrypt a message:
    python otp.py encrypt --key_file C:\Users\User\Documents\ab_gemini\otp\master_key.txt "Your secret message"

  - To decrypt a message:
    python otp.py decrypt --key_file C:\Users\User\Documents\ab_gemini\otp\master_key.txt "BASE64_ENCODED_CIPHERTEXT"
"""
    )
    parser.add_argument("mode", choices=['encrypt', 'decrypt'], help="The operation to perform.")
    parser.add_argument("message", help="The message to encrypt or ciphertext to decrypt. Must be in quotes if it contains spaces.")
    parser.add_argument("--key_file", required=True, help="Absolute path to the file containing the OTP key.")

    args = parser.parse_args()

    # Read the key
    try:
        with open(args.key_file, 'rb') as f:
            key_bytes = f.read()
    except FileNotFoundError:
        print(f"Error: Key file not found at '{args.key_file}'")
        return
    except Exception as e:
        print(f"Error reading key file: {e}")
        return

    try:
        if args.mode == 'encrypt':
            message_bytes = args.message.encode('utf-8')
            encrypted_bytes = process_otp(message_bytes, key_bytes)
            encrypted_b64 = base64.b64encode(encrypted_bytes).decode('utf-8')
            print("Encryption Successful!")
            print(f"Ciphertext (Base64): {encrypted_b64}")

        elif args.mode == 'decrypt':
            try:
                encrypted_bytes = base64.b64decode(args.message)
            except base64.binascii.Error:
                print("Error: Invalid Base64 string provided for decryption.")
                return
                
            decrypted_bytes = process_otp(encrypted_bytes, key_bytes)
            decrypted_message = decrypted_bytes.decode('utf-8')
            print("Decryption Successful!")
            print(f"Decrypted message: {decrypted_message}")

    except ValueError as e:
        print(f"Error: {e}")
    except UnicodeDecodeError:
        print("Error: Failed to decode the decrypted message. The key may be incorrect or the ciphertext corrupted.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")

if __name__ == "__main__":
    main()