/** @type {import('tailwindcss').Config} */
export default { content: ['./index.html','./src/**/*.{js,jsx}'], theme: { extend: { fontFamily: { sans: ['Google Sans','Inter','sans-serif'] }, colors: { google: { blue:'#4285F4', red:'#EA4335', yellow:'#FBBC04', green:'#34A853' } }, boxShadow: { soft:'0 2px 12px rgba(60,64,67,.07)' } } }, plugins: [] }
