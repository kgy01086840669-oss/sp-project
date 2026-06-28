'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    alert(error ? error.message : '회원가입 성공!')
  }

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    alert(error ? error.message : '로그인 성공!')
  }

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">OEM 공급계획</h1>

        <input
          className="input"
          placeholder="ID (Email)"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn primary" onClick={signIn}>
          로그인
        </button>

        <button className="btn secondary" onClick={signUp}>
          회원가입
        </button>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          width: 100vw;
          display: flex;
          justify-content: center;
          align-items: center;

          background-image: url('/SCM.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          position: relative;
        }

        .container::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(10, 15, 25, 0.65);
        }

        .card {
          position: relative;
          z-index: 2;

          width: 340px;
          padding: 35px;

          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(14px);

          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);

          text-align: center;
          color: white;
        }

        .title {
          margin-bottom: 25px;
          font-size: 24px;
        }

        .input {
          width: 100%;
          height: 44px;
          margin-bottom: 12px;
          padding: 0 12px;

          border-radius: 10px;
          border: none;
          outline: none;

          background: rgba(255, 255, 255, 0.15);
          color: white;
        }

        .btn {
          width: 100%;
          height: 44px;
          margin-top: 8px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
        }

        .primary {
          background: #3b82f6;
          color: white;
        }

        .secondary {
          background: rgba(255,255,255,0.15);
          color: white;
        }
      `}</style>
    </div>
  )
}