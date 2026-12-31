import type { Service } from '../types/index'

export const business = {
    name: 'Ortodoncia White',
    slogan: 'Tu sonrisa, en buenas manos',
    city: 'Xalapa, Veracruz',
    address: "Av. de los Naranjos 123, Col. Jardines",
    whatsapp: '5586020525',
    socialmedia: {
        instagram: { usuario: '@orto.white', url: 'https://www.instagram.com/orto.white/' },
        facebook: { usuario: 'ortodonciawhite', url: 'https://www.facebook.com/ortodonciawhite' },
    },
    email: 'hola@ortodonciawhite.example'
} as const

export const services: Service[] = [
    {
        id: 1,
        name: 'Primera consulta',
        price: 400,
        durationMinutes: 30,
        description: 'Revisión general y plan de tratamiento',
    },
    {
        id: 2,
        name: 'Limpieza dental',
        price: 700,
        durationMinutes: 45,
        description: 'Eliminación de sarro y pulido',
    },
    {
        id: 3,
        name: 'Ajuste de brackets',
        price: 600,
        durationMinutes: 30,
        description: 'Revisión y ajuste mensual',
    },
    {
        id: 4,
        name: 'Colocación de brackets',
        price: 4500,
        durationMinutes: 90,
        description: 'Instalación de brackets metálicos',
    },
    {
        id: 5,
        name: 'Blanqueamiento',
        price: 2500,
        durationMinutes: 60,
        description: 'Aclarado dental en consultorio',
    },
]

// Keys match Date.getDay(): 0 = Sunday ... 6 = Saturday. An empty array means closed.
export const openingHours: Record<number, { start: string; end: string }[]> = {
    0: [],
    1: [{ start: '09:00', end: '14:00' }, { start: '16:00', end: '19:00' }],
    2: [{ start: '09:00', end: '14:00' }, { start: '16:00', end: '19:00' }],
    3: [{ start: '09:00', end: '14:00' }, { start: '16:00', end: '19:00' }],
    4: [{ start: '09:00', end: '14:00' }, { start: '16:00', end: '19:00' }],
    5: [{ start: '09:00', end: '14:00' }, { start: '16:00', end: '19:00' }],
    6: [{ start: '09:00', end: '14:00' }],
}
