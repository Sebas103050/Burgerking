# 🍔 Burger King - Proyecto React

Este es un proyecto moderno de React + Vite para una aplicación web de Burger King con arquitectura escalable.

## 📋 Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx          # Navegación con Bootstrap
│   ├── Footer.jsx          # Pie de página
│   └── Form.jsx            # Formulario reutilizable
├── pages/
│   ├── Home.jsx            # Página principal
│   ├── Create.jsx          # Crear nuevas hamburguesas
│   └── Edit.jsx            # Editar y eliminar hamburguesas
├── services/
│   └── api.js              # Servicio de API (CRUD)
├── App.jsx                 # Componente principal
├── main.jsx                # Punto de entrada
└── index.css               # Estilos globales
```

## 🚀 Instalación y Configuración

### Requisitos
- Node.js v16+
- npm o yarn

### Pasos de instalación

```bash
# 1. Navegar a la carpeta del proyecto
cd ProyectoReactBurger

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. La aplicación estará disponible en: http://localhost:5173
```

## 📦 Scripts disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar linter
npm run lint
```

## ✨ Características

### ✅ Implementadas
- ✔️ Navbar responsivo con Bootstrap
- ✔️ Footer con información de contacto
- ✔️ Página Home con hero section y features
- ✔️ Componente Form reutilizable
- ✔️ Página Create para crear hamburguesas
- ✔️ Página Edit para editar y eliminar hamburguesas
- ✔️ Servicio API modular con métodos CRUD
- ✔️ Estilos modernos y responsivos
- ✔️ Integración con Bootstrap 4.6

### 🔗 Recursos cargados
- ✔️ Bootstrap 4.6 CSS y JS
- ✔️ jQuery 3.6
- ✔️ Template CSS personalizado
- ✔️ Librerías:
  - Animate.css
  - Owl Carousel
  - Tempus Dominus (Date/Time Picker)
  - Flaticon
  - Easing

## 🎨 Estilos

El proyecto utiliza Bootstrap 4.6 para estilos base y tiene CSS personalizado en `src/index.css` con:

- Colores personalizados (rojo Burger King)
- Animaciones hover en cards
- Formularios con estilos mejorados
- Diseño totalmente responsivo
- Efecto fade-in para elementos

## 🔧 API Service

El servicio de API en `src/services/api.js` incluye métodos para:

- `getAllBurgers()` - Obtener todas las hamburguesas
- `getBurgerById(id)` - Obtener hamburguesa por ID
- `createBurger(data)` - Crear nueva hamburguesa
- `updateBurger(id, data)` - Actualizar hamburguesa
- `deleteBurger(id)` - Eliminar hamburguesa
- `searchBurgers(query)` - Buscar hamburguesas

**Nota:** Actualmente los endpoints apuntan a `http://localhost:3000/api`. Ajusta la URL según tu backend.

## 📱 Componentes

### Navbar.jsx
- Navegación con logo
- Menú responsivo (collapse en móvil)
- Enlaces a Home, Menú, Crear, Contacto

### Footer.jsx
- Información sobre la empresa
- Datos de contacto
- Enlaces a redes sociales
- Año dinámico

### Form.jsx
- Formulario reutilizable con campos: nombre, email, mensaje
- Validación básica
- Manejo de estado
- Confirmación de envío

### Home.jsx
- Hero section con CTA (Call to Action)
- Sección de features
- Diseño atractivo

### Create.jsx
- Forma para crear nuevas hamburguesas
- Listado de hamburguesas creadas
- Gestión de estado local

### Edit.jsx
- Listado editable de hamburguesas
- Funcionalidad de editar
- Funcionalidad de eliminar
- Vista previa de cambios

## 🔐 Notas de Seguridad

- Implementa validación del lado del servidor
- Protege tus endpoints de API con autenticación
- Usa HTTPS en producción
- Valida y sanitiza todas las entradas de usuario

## 📝 Próximas mejoras sugeridas

- [ ] Agregar autenticación (Login/Register)
- [ ] Integrar con backend real
- [ ] Agregar carrito de compras
- [ ] Historial de pedidos
- [ ] Reseñas de clientes
- [ ] Sistema de calificación
- [ ] Notificaciones en tiempo real
- [ ] Pago integrado (Stripe/PayPal)

## 🤝 Contribuir

Para contribuir al proyecto:

1. Haz un fork
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add some amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo licencia MIT.

## 📧 Contacto

Para preguntas o sugerencias, contacta a: `info@burgerking.com`

---

**Nota:** Este es un proyecto de aprendizaje. Para un proyecto en producción, considera agregar:
- Testing (Jest, React Testing Library)
- State management (Redux, Zustand)
- Autenticación
- Backend API real
- Database
- CI/CD pipeline
