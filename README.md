# Wipro TalentNext — Full Stack Lab Practice & Capstone

Complete repository of **Days 01–32** Full-Stack labs (Spring Boot, Microservices, Kafka, React, TypeScript, Angular 19) plus the **Capstone Project: Smart Inventory and Warehouse Management System**.

## Completed Labs Index
| Module | Topic | Key Tech | Port(s) | Screenshots |
|---|---|---|---|---|
| [Day-01-Spring-REST](Day-01-Spring-REST/Day-01-Spring-REST/README.md) | Spring REST API Fundamentals | Spring Boot, REST CRUD, Postman | `8090` | 6 |
| [Day-02-Spring-Data-JPA](Day-02-Spring-Data-JPA/README.md) | Spring Data JPA & MySQL | `JpaRepository`, Custom Finders, MySQL | `8091` | 8 |
| [Day-03-JPA-Advanced](Day-03-JPA-Advanced/README.md) | JPA Advanced Operations | Pagination, Sorting, `1:1`/`1:N`/`M:N`, JPQL | `8092` | 9 |
| [Day-04-Exception-Handling](Day-04-Exception-Handling/README.md) | Exception Handling & Validation | `@ControllerAdvice`, Custom Exceptions, `@Valid` | `8093` | 3 |
| [Day-05-Spring-Testing](Day-05-Spring-Testing/README.md) | Spring Testing & Mocking | JUnit 5, Mockito, `MockMvc` (13/13 pass) | `8094` | 6 |
| [Day-06-OpenAPI-Swagger](Day-06-OpenAPI-Swagger/README.md) | API Documentation (OpenAPI) | Springdoc OpenAPI 2.5, Swagger UI | `8095` | 12 |
| [Day-07-Monolithic-Student-App](Day-07-Monolithic-Student-App/README.md) | Introduction to Microservices | 4-Module Monolith, Architecture & Comparison | `8096` | 6 |
| [Day-08-Microservices](Day-08-Microservices/README.md) | Convert Monolith to Microservices | 3 Services, 3 Separate MySQL DBs | `8084`, `8082`, `8083` | 9 |
| [Day-09-Eureka-OpenFeign](Day-09-Eureka-OpenFeign/README.md) | Netflix OSS & Spring Cloud | Eureka Server, LoadBalancer, OpenFeign | `8761`, `8181–8183` | 2 |
| [Day-10-Spring-Cloud-Gateway](Day-10-Spring-Cloud-Gateway/README.md) | Spring Cloud Gateway | `lb://` Routing, Discovery Locator | `8088` | 5 |
| [Day-11-Resilience4J-CircuitBreaker](Day-11-Resilience4J-CircuitBreaker/README.md) | Circuit Breaker (Resilience4J) | `CLOSED`/`OPEN`/`HALF_OPEN`, Fallback, Actuator | `8281–8282` | 4 |
| [Day-12-Apache-Kafka](Day-12-Apache-Kafka/README.md) | Event-Driven Microservices (Kafka) | `student-events` Topic, Producer, Consumer | `8381–8382`, `9092` | — |
| [Day-13-GenAI-Backend-Evaluation](Day-13-GenAI-Backend-Evaluation/README.md) | GenAI & Backend Evaluation | Test Cases, Debugging, SQL, Review, Mini Project | Docs | — |
| [Day-14-to-23-React-JS](Day-14-to-23-React-JS/README.md) | React JS & Node.js Labs (pp. 7–11) | Vite, Router, Context API, HOC, Forms, REST CRUD, Node HTTP | `5174`, `3001–3002` | 9 |
| [Day-15-React-Components](Day-15-React-Components/README.md) | React Components & JSX | `Header`, `Footer`, `StudentList`, `StudentDetails`, `StudentCard` (5 records) | `5175` | 5 |
| [Day-16-React-Props-State](Day-16-React-Props-State/README.md) | React Props & State | `StudentCard` Props, Counter, Marks Calculator, Search | `5176` | 5 |
| [Day-17-React-Events-Refs-Lifecycle](Day-17-React-Events-Refs-Lifecycle/README.md) | React Events, Refs & Lifecycle | `onClick`/`onChange`/`onSubmit`, `useRef`, Class vs `useEffect` | `5177` | 8 |
| [Day-18-React-Forms](Day-18-React-Forms/README.md) | Composable Components & Forms | Controlled & Uncontrolled Forms, Validation, Table | `5178` | 5 |
| [Day-19-React-HOC-RenderProps](Day-19-React-HOC-RenderProps/README.md) | HOC & Render Props | `withLogger` HOC, `StudentList`/`CourseList`, Render Props | `5179` | 6 |
| [Day-20-React-Context-Router](Day-20-React-Context-Router/README.md) | Context API & React Router | `AuthContext`, `ThemeContext`, `ProtectedRoute`, 6 Pages | `5180` | 8 |
| [Day-21-Routing-And-NodeJS](Day-21-Routing-And-NodeJS/README.md) | Routing Transitions & Node.js | Nested/Dynamic Routes, Transitions, Node HTTP/JSON/Streams | `5181`, `3011–3012` | 11 |
| [Day-22-React-Backend-Integration](Day-22-React-Backend-Integration/README.md) | React & Spring Boot Integration | Live `fetch()` CRUD, Search, Loading/Error States | `5182` → `8090` | 7 |
| [Day-23-TypeScript-Fundamentals](Day-23-TypeScript-Fundamentals/README.md) | TypeScript Fundamentals (p. 11) | Types, Arrays, Functions, Class, Inheritance, Interfaces | CLI (`tsc`) | 4 |
| [Day-24-Angular-CLI](Day-24-Angular-CLI/README.md) | Angular Overview & CLI (pp. 11–12) | Angular 19, `Header`/`Footer`/`Home`/`Student` Components | `4200` | 6 |
| [Day-25-Angular-Data-Binding](Day-25-Angular-Data-Binding/README.md) | Angular Data Binding (p. 12) | Interpolation, Property, Event, `ngModel`, Student Profile | `4201` | 7 |
| [Day-26-Angular-Directives-Pipes](Day-26-Angular-Directives-Pipes/README.md) | Angular Directives & Pipes (pp. 12–13) | `@if`/`@for`/`@switch`, `*ngIf`/`*ngFor`/`*ngSwitch`, `ngClass`, `ngStyle`, Pipes | `4202` | 9 |
| [Day-27-Angular-Component-Communication](Day-27-Angular-Component-Communication/README.md) | Nested Components & Communication (p. 13) | `Parent`/`Child`, `@Input`, `@Output`, `EventEmitter`, Reusable `StudentCard` | `4203` | 10 |
| [Day-28-Angular-Lifecycle-Methods](Day-28-Angular-Lifecycle-Methods/README.md) | Angular Lifecycle Methods (pp. 13–14) | All 8 Hooks, `@ContentChild`, `@ViewChild`, `console.log()` & Live Stream | `4204` | 12 |
| [Day-29-Angular-Services-DI](Day-29-Angular-Services-DI/README.md) | Angular Services & DI (p. 14) | `StudentService` CRUD, `LoggerService`, Singleton DI (`inject()`) | `4205` | 7 |
| [Day-30-Angular-Routing-REST](Day-30-Angular-Routing-REST/README.md) | Angular Routing & REST API (pp. 14–15) | `/home`, `/students`, `/students/:id`, `/add-student`, `HttpClient` | `4206` | 7 |
| [Day-31-Angular-Forms](Day-31-Angular-Forms/README.md) | Angular Forms (p. 15) | Template-Driven (`FormsModule`), Reactive (`FormBuilder`), Validators | `4207` | 6 |
| [Day-32-Angular-Material-Dashboard](Day-32-Angular-Material-Dashboard/README.md) | Angular Material Dashboard (p. 15) | `MatToolbar`, `MatSidenav`, `MatTable`, `MatPaginator`, `MatSort`, `MatDialog` | `4208` | 8 |
| [**CAPSTONE_Smart-Inventory-Warehouse**](CAPSTONE_Smart-Inventory-Warehouse/README.md) | **Smart Inventory & Warehouse Management** | **React + Vite, 9 Spring Boot Services, JWT/RBAC, MySQL, Kafka, OpenFeign, Swagger, JUnit/Mockito** | **`5173`, `8761`, `8088`, `9001–9007`** | **36** |

> All projects include source code, database scripts where applicable, documentation, and captured execution screenshots.
