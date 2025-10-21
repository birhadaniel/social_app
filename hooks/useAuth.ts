"use client";

import { useEffect, useState } from "react";
import { apiRegister, apiLogin, apiLogout } from "@/lib/api";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [userId, setUserId] = useState<number | null | "loading">("loading");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

 useEffect(() =>{
  const token = localStorage.getItem('token');
  if(token){
    try {
      const base64 = token.split('.')[1];
      const normalized = base64.replace(/-/g, "+").replace(/_/g, "/");
      const payload = JSON.parse(atob(normalized));
      console.log("Decoded token payload:", payload); 
      setUserId(payload.userId || payload.id || payload.sub || null);
    } catch (error) {
      console.error("Invalid token in localStorage:",error);
      localStorage.removeItem("token");
      setUserId(null);
    }
  }else{
    setUserId(null);
  }
 }, []);



  async function registerUser(data: {name: string,email: string; password: string }) {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const result = await apiRegister(data);
      if (!result) throw new Error("No response from server");
      const { token, userId } = result;
      localStorage.setItem('token', token);
      setUserId(userId);
      setSuccess(true);
      return result;
    } catch (err: any) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      return null;
    } finally {
      setLoading(false);
    }
  }

  
  async function loginUser(data:{email: string; password: string }){
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {

      const result = await apiLogin(data);
      if (!result) throw new Error("No response from server");
      const { token, userId } = result;
      localStorage.setItem("token",token);
       setUserId(userId);
      setSuccess(true);
      router.push('/feed');
      return result;
    } catch (err) {
     setError(err instanceof Error ? err.message : 'Login failed');
      return null;
    } finally {
      setLoading(false);
    }
  }


  function logoutUser() {
    apiLogout();
    setSuccess(false);
  }

  return {
    registerUser,
    loginUser,
    logoutUser,
    loading,
    error,
    success,
    userId
  };
}
