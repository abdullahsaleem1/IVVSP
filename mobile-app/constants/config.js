/**
 * Shared API configuration.
 *
 * FOR MOBILE (Expo Go): Replace with your computer's local IP address.
 * Find it by running `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
 * and looking for the IPv4 address (e.g., 192.168.1.x).
 *
 * WHY NOT localhost?
 * Expo Go runs on your physical phone — it can't reach your computer
 * via "localhost". You must use your machine's actual LAN IP.
 *
 * FOR WEB: localhost works fine since the browser is on the same machine.
 */

// 🔧 CHANGE THIS to your machine's local IP when testing with Expo Go
const LOCAL_IP = '192.168.1.11';

export const API_BASE_URL = `http://${LOCAL_IP}:5000/api`;

// Web dashboard always uses localhost
export const API_BASE_URL_WEB = 'http://localhost:5000/api';
