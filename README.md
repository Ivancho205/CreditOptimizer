![CreditOptimizer Upper Page](assets/upper_page_image.png)
![CreditOptimizer Lower Page](assets/lower_page_image.png)

# CreditOptimizer
CreditOptimizerIUPB

## Technological Stack

### Backend
- **Language:** Java 21
- **Framework:** Spring Boot 3.4.1 (`spring-boot-starter-web`)
- **API Documentation:** SpringDoc OpenAPI (`springdoc-openapi-starter-webmvc-ui` 2.7.0)
- **Build Tool:** Maven (with Maven Wrapper)

### Frontend
- **Framework:** Vue 3 (`^3.5.45`) with Composition API
- **Language:** TypeScript (`~6.0.0`)
- **Build Tool:** Vite (`^8.2.2`)
- **Routing:** Vue Router (`^5.3.1`)
- **Styling:** Tailwind CSS (`^4.3.5`)
- **HTTP Client:** Axios (`^1.21.1`)
- **Code Formatting:** Prettier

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
├── assets/                                 # Project images
│   ├── upper_page_image.png
│   └── lower_page_image.png
└── Desarrollo/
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
        ├── package.json
        ├── vite.config.ts
        └── src/
            ├── components/                 # Reusable UI components
            │   └── ApiStatus.vue           # Backend status check (GET /)
            ├── composables/                # State and business logic (Composition API)
            │   ├── useChats.ts
            │   ├── useSuggestions.ts
            │   └── useUsers.ts
            ├── router/                     # Vue Router configuration
            │   └── index.ts
            ├── services/                   # Axios configuration and HTTP calls
            │   ├── apiClient.ts
            │   ├── chatService.ts
            │   ├── suggestionService.ts
            │   └── userService.ts
            ├── types/                      # TypeScript interfaces
            │   └── index.ts
            ├── views/                      # Main views (Pages)
            │   └── usersView.vue
            ├── App.vue                     # Root component
            ├── index.css                   # Global styles
            └── main.ts                     # Application entry point
```
