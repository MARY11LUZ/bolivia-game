# BOLIVIA GAME - La Paz V1 🇧🇴🎮

**Simulador de vida en mundo abierto 3D**

Vive un día en La Paz. Trabaja vendiendo salteñas, compra comida, usa el teleférico y los micros, conoce gente local, ¡pero cuidado! De noche pueden asaltarte.

## 🎮 Gameplay Loop

```
DESPIERTAS → TRABAJAS (80 Bs) → COMPRAS comida/ropa
→ USAS TELEFÉRICO/MICRO → HACES MISIONES CON NPCs
→ CUIDADO CON MALEANTES DE NOCHE → DUERMES → REPETIR
```

## 🏙️ Mapa - 6 Zonas de La Paz

1. **El Prado** - Avenida ancha con parque. Edificios de vidrio 8-15 pisos
2. **Plaza San Francisco** - Iglesia de piedra ocre. Centro histórico
3. **Calle Jaén** - Peatonal con sombrillas de colores. Casas coloniales
4. **Estación Teleférico Roja** - Estructura moderna. Línea Roja
5. **Estación Teleférico Verde** - Cable verde. Vistas a El Alto
6. **Mercado Lanza** - Puestos coloridos. Frutas y verduras

**Fondo obligatorio:** El nevado Illimani siempre visible 🏔️

## 💰 Mecánicas Principales

### 💼 Trabajos
| Trabajo | Paga | Requisito | Duración |
|---------|------|-----------|----------|
| Vendedor Salteñas | 80 Bs | Nada | 2 min |
| Taxista | 120 Bs | Licencia (50 Bs) | 3 min |
| Repartidor | 100 Bs | Bici (200 Bs) | 2.5 min |

### 🍲 Comidas
| Comida | Precio | Efecto | Vendedor |
|--------|--------|--------|----------|
| Salteña | 10 Bs | +20 Hambre | Doña Salteñera |
| Salchipapa | 5/10 Bs | +15/20 Hambre | Chico Salchipapa |
| Sumo | 5 Bs | +10 Hambre | Doña del Sumo |
| Atole (Apí) | 8 Bs | +15 Hambre, +8°C | Doña Apí |
| Helado | 5 Bs | +5 Hambre | Señor Helados |
| **Huevito** ⭐ | **8 Bs** | **+50 Hambre, +10°C** | Doña Huevito |

### 🚌 Transporte
- **Caminar** - Gratis, lento (5 min)
- **Micro** - 2.50 Bs, rápido (2 min)
- **Teleférico Roja** - 3 Bs, ultra rápido + vista (1.5 min)
- **Teleférico Verde** - 3 Bs, hacia zonas altas
- **Taxi** - 5 Bs, cómodo (1.5 min)

### 🌙 Sistema de Peligro
- **Horario peligroso:** 20:00 a 06:00
- **Enemigos:** Maleantes aparecen de noche
- **Castigo:** Te roban 50% de tus Bs
- **Diálogos icónicos:**
  - "..."
  - "Ya fue pe... dame tu tubo"
  - "cómo es choquito ya sabes dame todo"

### 📊 Sistema de Ciclo
- **Hora del día:** 06:00 a 23:59
- **Temperatura:** Varía según hora (La Paz está a 3,650m)
- **Ciclo día/noche:** Visual con iluminación dinámica
- **Hambre:** Baja constantemente (necesitas comer)

## 👥 NPCs Icónicos

### 👵 Doña Salteñera
- *"¡COMPRA casera/o! ¡Salteñas calientitas con juguito!"*
- *"A 10 nómás joven. ¿Con picante o sin picante?"*

### 🚐 Cobradora Micro
- *"¡Villa! ¡Villa! ¡Centro! ¡3 pesitos nómás!"*
- *"¡Atrás hay campo! ¡Apurece!"*
- *"¡Pasaje adelante! ¡No hay cambio!"*

### 🍟 Chico Salchipapa
- *"¡HAY de 5 y 10 pesitos! ¡BIEN YAPADO!"*
- *"¿Mayonesa Kekup case?"*

### 🥤 Doña del Sumo
- *"¡Sumo fresquito case! ¡De naranja y papaya!"*
- *"Con todo y sin azúcar 5 bs"*
- *"Para este calor es bueno hijito"*

### 🍳 Doña del Huevito ⭐
- *"¡Huevito caliente case! ¡Con su yajuita!"*
- *"8 bs el platito. ¿Con harto chuño o normal?"*
- *"Para el frío de la mañana es lo mejorcito"*

### 😈 Maleante (Noche)
- *"..." (se acerca en silencio)*
- *"Ya fue pe... dame tu tubo"*
- *"cómo es choquito ya sabes dame todo"*

## 🎨 Estilo Visual

- **Motor:** React + Three.js + @react-three/fiber
- **Gráficos:** Voxel 3D detallado
- **Ropa:** Pollera, Chompa, Jean, Polera (modelos reales)
- **Ambiente:** Edificios grises, micros naranja, cielo de La Paz
- **Optimización:** 60 FPS en gama media móvil

## 🚀 Instalación

```bash
# Clonar repositorio
git clone https://github.com/MARY11LUZ/bolivia-game.git
cd bolivia-game

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build
```

## 📁 Estructura de Carpetas

```
bolivia-game/
├── src/
│   ├── components/
│   │   ├── Scene3D.jsx          # Escena 3D principal
│   │   ├── HUD.jsx              # Interfaz de usuario
│   │   ├── NPC.jsx              # Sistema de NPCs
│   │   ├── NPCs.jsx             # Grupo de NPCs
│   │   └── map/
│   │       └── Map.jsx          # Mapa de La Paz
│   ├── systems/
│   │   ├── GameState.js         # Estado del juego
│   │   ├── Jobs.js              # Sistema de trabajos
│   │   ├── FoodCatalog.js       # Catálogo de comidas
│   │   └── Transport.js         # Sistema de transporte
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   └── HUD.css
│   ├── App.jsx                  # App principal
│   └── main.jsx                 # Entry point
├── index.html                   # HTML root
├── package.json
├── vite.config.js
└── README.md
```

## 🔮 Fase 2 (Próximas features)

- [ ] Minijuegos interactivos
- [ ] Sistema de inventario avanzado
- [ ] Misiones ramificadas
- [ ] Fotografía in-game
- [ ] Sistema de reputación con branching
- [ ] Personajes femeninos con polleras
- [ ] Más vehículos (jeepetas, minibuses)
- [ ] Sistema de clima (lluvia)
- [ ] Comercio de aguayos
- [ ] Música ambiente de La Paz

## 👨‍💻 Contribuye

1. Fork el repo
2. Crea tu rama (`git checkout -b feature/nueva-feature`)
3. Commit tus cambios (`git commit -m 'Add nueva-feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Abre un Pull Request

## 📄 Licencia

MIT License - ¡Libre para usar y modificar!

## 🎯 Objetivo

Crear una experiencia auténtica de La Paz donde los jugadores viven un día real en esta ciudad única, con su cultura, idioma, comida y personajes reales. 🇧🇴

---

**Hecho con ❤️ en La Paz** 🏔️
