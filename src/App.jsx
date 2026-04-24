import React from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import UnityGame from './components/UnityGame'
import Start from "./pages/Start"

export default function App() {
  const location = useLocation()

  const isGamePage = location.pathname === "/game"

  return (
    <div>
  {/* <UnityGame/> */}
 <Start/>
    </div>
  )
}