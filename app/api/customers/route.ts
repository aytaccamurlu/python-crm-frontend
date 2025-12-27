import { NextResponse } from 'next/server';

const BACKEND_URL = "https://python-crm-backend.onrender.com/customers";

// 1. VERİLERİ LİSTELE (GET)
export async function GET() {
  try {
    const res = await fetch(BACKEND_URL, {
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Backend erişim hatası' }, { status: 500 });
  }
}

// 2. YENİ MÜŞTERİ EKLE (POST)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Veri ekleme hatası' }, { status: 500 });
  }
}