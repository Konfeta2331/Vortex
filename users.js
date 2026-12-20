// Роли: "head" (глава) и "media" (СМИ)
// Сгенерируй хэши паролей в консоли браузера:
// crypto.subtle.digest('SHA-256', new TextEncoder().encode('ТВОЙ_ПАРОЛЬ'))
//   .then(b => console.log(Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')))
const USERS = [
  { login: "UwU_Nya_OwO",  password: "UwU_Nya_OwO", role: "Глава" },
  { login: "Media_VRTX", password: "12345",  role: "СМИ" }
];