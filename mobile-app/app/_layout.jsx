import { useEffect, useState } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import useAuthStore from '../store/authStore';
export default function RootLayout() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted) return;
    const inAuth = segments[0] === '(auth)';
    if (!isAuthenticated && !inAuth) router.replace('/(auth)/login');
    else if (isAuthenticated && inAuth) router.replace('/(citizen)/');
  }, [isAuthenticated, mounted]);
  return <Slot />;
}