# CreditOptimizer
CreditOptimizerIUPB — Smart Credit &amp; Financial Assistant.

## App Gallery

### Public Views (Logged Out)
| Main Page | Log In | Register |
| :---: | :---: | :---: |
| ![Main Page](assets/main_page.png) | ![Log In](assets/log_in.png) | ![Register](assets/register.png) |

### Authenticated Views (Logged In)
| Profile | Chats Storage | Specific Chat |
| :---: | :---: | :---: |
| ![Profile](assets/profile.png) | ![Chats Storage](assets/chats.png) | ![Specific Chat](assets/specific_chat.png) |

## Technological Stack

### Backend
- **Language:** Java 21
- **Framework:** Spring Boot 3.4.1 (`spring-boot-starter-web`)
- **API Documentation:** SpringDoc OpenAPI (`springdoc-openapi-starter-webmvc-ui` 2.7.0)
- **Build Tool:** Maven (with Maven Wrapper)

### Frontend & AI
- **Framework:** Vue 3 (`^3.5.45`) with Composition API
- **Language:** TypeScript (`~6.0.0`)
- **Build Tool:** Vite (`^8.2.2`)
- **Routing:** Vue Router (`^5.3.1`) with auth/guest route guards
- **Styling:** Tailwind CSS (`^4.3.5`)
- **HTTP Client:** Axios (`^1.21.1`)
- **LLM Integration:** Hugging Face Inference API (`https://router.huggingface.co/v1/chat/completions`, default model `Qwen/Qwen2.5-7B-Instruct`)
- **Code Formatting:** Prettier

---

## Visual Style
- **Color Palette:** Deep emerald green backgrounds paired with metallic gold accents (`#D4AF37`, `#F7DC6F`).
- **Shapes:** Radial/circular elements (`rounded-3xl`, `rounded-full`) across cards, buttons, inputs, and avatars.
- **Shiny Effects:** Credit-card-inspired `.shiny-card` surfaces with diagonal metallic sheen on hover and gradient gold buttons (`.btn-gold`).

---

## Frontend Views & Navigation

### Public Views (Logged Out)
- **`/` (`HomeView.vue`):** Main landing page explaining CreditOptimizer with a gold-tier card preview.
- **`/login` (`LoginView.vue`):** User sign-in form.
- **`/register` (`RegisterView.vue`):** New account registration form.

### Authenticated Views (Logged In)
- **`/profile` (`ProfileView.vue`):** User profile card with member details and logout.
- **`/chats` (`ChatsView.vue`):** Chats storage where users can create, browse, and delete conversations.
- **`/chats/:id` (`ChatDetailView.vue`):** Individual chat view with persistent message history and live Hugging Face LLM replies (with graceful fallback if `VITE_HF_TOKEN` is not configured).

### Hugging Face Setup
In `develop/frontend_creditoptimizer/`, copy `.env.example` to `.env` and set your Hugging Face token:
```env
VITE_HF_TOKEN=hf_your_token_here
VITE_HF_MODEL=Qwen/Qwen2.5-7B-Instruct
```

---

## API Endpoints

### General
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Backend status / health check |

### Users (`/api/users`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users/{idUser}` | Get user by ID |
| `POST` | `/api/users` | Create a new user |
| `PUT` | `/api/users/{idUser}` | Update an existing user |
| `DELETE` | `/api/users/{idUser}` | Delete a user |

### Chats (`/api/chats`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/chats` | Get all chats |
| `GET` | `/api/chats/{idChat}` | Get chat by ID |
| `POST` | `/api/chats` | Create a new chat |
| `PUT` | `/api/chats/{idChat}` | Update an existing chat |
| `DELETE` | `/api/chats/{idChat}` | Delete a chat |

### Products / Suggestions (`/api/products`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Get all products/suggestions |
| `GET` | `/api/products/{idProduct}` | Get product/suggestion by ID |
| `POST` | `/api/products` | Create a new product/suggestion |
| `PUT` | `/api/products/{idProduct}` | Update an existing product/suggestion |
| `DELETE` | `/api/products/{idProduct}` | Delete a product/suggestion |

---

## Project Structure

```text
CreditOptimizer/
├── assets/                                 # App screenshots
│   ├── main_page.png
│   ├── log_in.png
│   ├── register.png
│   ├── profile.png
│   ├── chats.png
│   └── specific_chat.png
└── develop/
    ├── backend_creditoptimizer/            # Spring Boot Backend
    │   ├── pom.xml
    │   └── src/main/java/com/creditoptimizer/backend_creditoptimizer/
    │       ├── BackendCreditoptimizerApplication.java
    │       ├── application/                # Business logic services
    │       │   ├── ChatService.java
    │       │   ├── SuggestionService.java
    │       │   └── UserService.java
    │       ├── config/                     # Configuration (CORS)
    │       │   └── CorsConfig.java
    │       ├── domain/                     # Domain entities
    │       │   ├── EntityChat.java
    │       │   ├── EntityError.java
    │       │   ├── EntitySuggestion.java
    │       │   └── EntityUser.java
    │       ├── infrastructure/             # Exception handling
    │       │   ├── ConflictException.java
    │       │   ├── ForbiddenException.java
    │       │   ├── GlobalExceptionHandler.java
    │       │   └── ResourceNotFoundException.java
    │       └── presentation/               # REST Controllers
    │           ├── ChatController.java
    │           ├── startController.java
    │           ├── SuggestionController.java
    │           └── UserController.java
    └── frontend_creditoptimizer/           # Vue 3 + TypeScript Frontend
        ├── .env.example                    # Hugging Face env template
        ├── package.json
        ├── vite.config.ts
        └── src/
            ├── components/                 # Reusable UI components
            │   └── ApiStatus.vue           # Backend status check (GET /)
            ├── composables/                # State and business logic (Composition API)
            │   ├── useAuth.ts              # Auth session state
            │   ├── useChatStore.ts         # Per-user chat storage & HF LLM integration
            │   ├── useChats.ts
            │   ├── useSuggestions.ts
            │   └── useUsers.ts
            ├── router/                     # Vue Router configuration & guards
            │   └── index.ts
            ├── services/                   # Axios configuration and HTTP calls
            │   ├── apiClient.ts
            │   ├── chatService.ts
            │   ├── suggestionService.ts
            │   └── userService.ts
            ├── types/                      # TypeScript interfaces
            │   └── index.ts
            ├── views/                      # Main views (Pages)
            │   ├── HomeView.vue
            │   ├── LoginView.vue
            │   ├── RegisterView.vue
            │   ├── ProfileView.vue
            │   ├── ChatsView.vue
            │   ├── ChatDetailView.vue
            │   └── usersView.vue
            ├── App.vue                     # Root component & navigation bar
            ├── index.css                   # Golden-emerald theme & shiny card effects
            └── main.ts                     # Application entry point
```
