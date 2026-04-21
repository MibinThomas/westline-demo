"use client";

import React from "react";
import Header from "@/components/common/header/Header";
import Footer from "@/src/components/common/footer/Footer";
import FloatingButton from "@/components/common/buttons/FloatingButton";
import ChatBot from "../components/common/chat/ChatBot";
import { ToastContainer } from "react-toastify";


export default function LayoutWrapper({ children }) {
  return (
    <>
      <Header />
      <main className="relative min-h-screen overflow-x-hidden lg:mt-10">
        {children}
      </main>
      <FloatingButton />
      <ChatBot />
      <Footer />
      <ToastContainer theme="dark" autoClose={3000} />
    </>
  );
}
