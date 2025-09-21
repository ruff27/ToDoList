# ToDoList Application

A simple To-Do List application built with **Angular (frontend)** and **.NET 9 Web API (backend)**.

---

## Prerequisites

- [Node.js](https://nodejs.org/)
- [Angular CLI](https://angular.dev/tools/cli)
- [.NET 9 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/9.0)
- Visual Studio 2022 (for running the backend)

---

## Screenshots

### Add Task
![Add Task](screenshots/add-task.png)

### Active Tasks
![Active Tasks](screenshots/active.png)

### Completed Tasks
![Completed Tasks – Example 1](screenshots/completed-1.png)  
![Completed Tasks – Example 2](screenshots/completed-2.png)

### Edit Task
![Edit Task](screenshots/edit-task.png)

### API Response
![API Response](screenshots/api-1.png)

### API (Swagger UI)
![Swagger UI](screenshots/swagger-ui.png)  
![Swagger UI Interaction](screenshots/swagger-ui-interaction.png)

---

## Backend (server)

1. Open the solution in Visual Studio:

   ```sh
   ToDoList/server/server.sln
   ```

2. Restore NuGet packages:

   ```sh
   dotnet restore
   ```

3. Install Swagger UI:

   ```sh
   cd ToDoList/server/server
   Install-Package Swashbuckle.AspNetCore
   ```

4. Run the API:

   ```sh
   dotnet run --project ToDoList/server/server
   ```

   Otherwise run F5 on keypad to start building on Visual Studio

   The API will be available at:
   - `https://localhost:7083/api/todos`
   - Swagger UI: `https://localhost:7083/swagger`

---

## Frontend (client)

1. Navigate to the client folder:

   ```sh
   cd ToDoList/client
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the Angular development server:

   ```sh
   ng serve -o
   ```

   This will open the app at **http://localhost:4200**.

---

## Project Structure

```
ToDoList/
│
├── client/          # Angular frontend
├── server/          # .NET backend
│   └── server.sln   # Visual Studio solution file

```

---

## Notes

- Ensure the backend is running before starting the frontend, so the Angular app can connect to the API.
- CORS is enabled in the backend to allow requests from the Angular dev server.
- Default in-memory storage is used; data will reset when the backend restarts.

