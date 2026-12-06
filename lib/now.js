"use client";
import { useEffect, useState } from "react";
export const useNow = () => { const [n, s] = useState(new Date(process.env.NEXT_PUBLIC_BUILD_DATE)); useEffect(() => s(new Date(new Date().toDateString())), []); return n; };
