<template>
  <div class="container">
    <header class="header">
      <h1>Gestión de Usuarios - CreditOptimizer</h1>
      <button class="btn btn-secondary" @click="fetchAllUsers">
        ↻ Recargar Tabla (GET)
      </button>
    </header>

    <!-- BANNER DE ESTADO EXPLÍCITO -->
    <div v-if="statusBanner.message" :class="['banner', `banner-${statusBanner.type}`]">
      <strong>{{ statusBanner.message }}</strong>
    </div>

    <div class="grid-layout">
      <!-- PANEL 1: FORMULARIO CREAR (POST) / EDITAR (PUT) -->
      <section class="card">
        <h2>{{ isEditing ? 'Editar Usuario (PUT /api/users/{id})' : 'Registrar Usuario (POST /api/users)' }}</h2>
        <form @submit.prevent="handleSaveUser" class="form-stack">
          <div class="form-group">
            <label>ID Usuario (1 a 999):</label>
            <input
              v-model.number="form.id"
              type="number"
              min="1"
              max="999"
              required
              :disabled="isEditing"
              placeholder="Ej: 6 (entre 1 y 999)"
            />
          </div>

          <div class="form-group">
            <label>Nombre:</label>
            <input v-model="form.name" type="text" required placeholder="Ej: Iván Velásquez" />
          </div>

          <div class="form-group">
            <label>Email:</label>
            <input v-model="form.email" type="email" required placeholder="Ej: ivan@correo.com" />
          </div>

          <div class="form-group">
            <label>Tipo de Usuario (user_type):</label>
            <select v-model="form.user_type" required>
              <option value="" disabled>Selecciona un tipo...</option>
              <option value="user">user</option>
              <option value="administrator">administrator</option>
            </select>
          </div>

          <div class="form-group">
            <label>Contraseña (password):</label>
            <input v-model="form.password" type="password" required placeholder="••••••••" />
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-primary">
              {{ isEditing ? 'Actualizar Usuario (PUT)' : 'Guardar Usuario (POST)' }}
            </button>
            <button
              v-if="isEditing"
              type="button"
              class="btn btn-secondary"
              @click="resetForm"
            >
              Cancelar Edición
            </button>
          </div>
        </form>
      </section>

      <!-- PANEL 2: CONSULTA POR ID (GET /{id}) Y CONSOLA JSON -->
      <section class="card">
        <h2>Consulta por ID (GET /api/users/{id})</h2>
        <div class="search-bar">
          <input
            v-model.number="searchId"
            type="number"
            min="1"
            max="999"
            placeholder="Ingresa ID (ej: 1 o 999)"
          />
          <button class="btn btn-primary" @click="handleSearchById">
            Buscar por ID
          </button>
        </div>

        <!-- Resultado individual de búsqueda por ID -->
        <div v-if="searchedUser" class="detail-box">
          <h3>Detalle del Usuario Encontrado:</h3>
          <p><strong>ID:</strong> {{ searchedUser.id }}</p>
          <p><strong>Nombre:</strong> {{ searchedUser.name }}</p>
          <p><strong>Email:</strong> {{ searchedUser.email }}</p>
          <p><strong>Tipo:</strong> {{ searchedUser.user_type }}</p>
        </div>

        <!-- VISOR DE PAYLOAD JSON DEL BACKEND -->
        <div class="json-console">
          <div class="json-header">Respuesta JSON del Backend (Status: {{ lastHttpStatus }})</div>
          <pre>{{ jsonResponse }}</pre>
        </div>
      </section>
    </div>

    <!-- PANEL 3: TABLA GENERAL (GET /api/users) -->
    <section class="card table-section">
      <h2>Listado General de Usuarios (GET /api/users)</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Tipo (user_type)</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="users.length === 0">
            <td colspan="5" class="empty-row">No hay usuarios registrados.</td>
          </tr>
          <tr v-for="(user, index) in users" :key="`${user.id}-${index}`">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.user_type }}</td>
            <td class="row-actions">
              <button class="btn btn-edit" @click="loadUserToEdit(user)">
                Editar
              </button>
              <button class="btn btn-delete" @click="handleDeleteUser(user.id)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import userService from '../services/userService';
import type { EntityUser } from '../types';

const users = ref<EntityUser[]>([]);
const searchId = ref<number | null>(null);
const searchedUser = ref<EntityUser | null>(null);
const isEditing = ref(false);

const form = ref<EntityUser>({
  id: 1,
  name: '',
  email: '',
  user_type: '',
  password: ''
});

const statusBanner = ref<{ type: 'success' | 'warning' | 'error' | ''; message: string }>({
  type: '',
  message: ''
});

const jsonResponse = ref<string>('Esperando petición al backend...');
const lastHttpStatus = ref<string | number>('---');

const setBanner = (type: 'success' | 'warning' | 'error', message: string) => {
  statusBanner.value = { type, message };
};

const getNextAvailableId = (): number => {
  if (users.value.length === 0) return 1;
  const maxId = Math.max(...users.value.map((u) => Number(u.id) || 0));
  return maxId < 999 ? maxId + 1 : 999;
};

const handleAxiosError = (err: any) => {
  if (!err.response) {
    lastHttpStatus.value = 'NETWORK_ERROR';
    jsonResponse.value = JSON.stringify(
      {
        error: 'ERR_CONNECTION_REFUSED',
        message: 'No fue posible conectarse con el Backend'
      },
      null,
      2
    );
    setBanner('error', '✕ No fue posible conectarse con el Backend');
    return;
  }

  const status = err.response.status;
  const errorData = err.response.data;
  lastHttpStatus.value = status;
  jsonResponse.value = JSON.stringify(errorData, null, 2);

  if (status === 404) {
    setBanner('warning', `⚠ Registro no encontrado: ${errorData?.detail || 'El ID consultado no existe'}`);
  } else {
    setBanner('error', `✕ Error (${status}): ${errorData?.detail || errorData?.title || 'Fallo en la petición'}`);
  }
};

// 1. CONSULTA GENERAL (GET /api/users)
const fetchAllUsers = async () => {
  try {
    const res = await userService.getAll();
    users.value = res.data;
    lastHttpStatus.value = res.status;
    jsonResponse.value = JSON.stringify(res.data, null, 2);
    if (!isEditing.value) {
      form.value.id = getNextAvailableId();
    }
    setBanner('success', '✓ Operación realizada correctamente: Listado de usuarios cargado');
  } catch (err) {
    handleAxiosError(err);
  }
};

// 2. CONSULTA POR ID (GET /api/users/{id})
const handleSearchById = async () => {
  if (!searchId.value || searchId.value < 1 || searchId.value > 999) {
    setBanner('warning', '⚠ Ingresa un ID válido entre 1 y 999');
    return;
  }
  searchedUser.value = null;
  try {
    const res = await userService.getById(searchId.value);
    const userFound = res.data;

    // Validar si el backend respondió vacío (null o sin id) aunque devuelva HTTP 200
    if (!userFound || userFound.id === undefined || userFound.id === null) {
      lastHttpStatus.value = 404;
      jsonResponse.value = JSON.stringify(
        {
          status: 404,
          error: 'Not Found',
          message: `El usuario con ID ${searchId.value} no existe`
        },
        null,
        2
      );
      setBanner('warning', `⚠ Registro no encontrado: El ID ${searchId.value} no existe`);
      return;
    }

    searchedUser.value = userFound;
    lastHttpStatus.value = res.status;
    jsonResponse.value = JSON.stringify(userFound, null, 2);
    setBanner('success', `✓ Operación realizada correctamente: Usuario ID ${searchId.value} encontrado`);
  } catch (err) {
    handleAxiosError(err);
  }
};

// 3. INGRESO (POST) Y MODIFICACIÓN (PUT /{id})
const handleSaveUser = async () => {
  if (!form.value.id || form.value.id < 1 || form.value.id > 999) {
    setBanner('warning', '⚠ El ID debe estar entre 1 y 999');
    return;
  }

  try {
    if (isEditing.value) {
      const res = await userService.update(form.value.id, form.value);
      lastHttpStatus.value = res.status;
      jsonResponse.value = JSON.stringify(res.data, null, 2);
      setBanner('success', `✓ Operación realizada correctamente: Usuario ID ${form.value.id} actualizado`);
    } else {
      // Enviamos el objeto completo incluyendo el ID elegido (1 a 999)
      const res = await userService.create(form.value as any);
      lastHttpStatus.value = res.status;
      jsonResponse.value = JSON.stringify(res.data, null, 2);
      setBanner('success', `✓ Operación realizada correctamente: Usuario ID ${form.value.id} registrado`);
    }
    resetForm();
    await fetchAllUsers();
  } catch (err) {
    handleAxiosError(err);
  }
};

// 4. ELIMINACIÓN (DELETE /api/users/{id})
const handleDeleteUser = async (id: number) => {
  try {
    const res = await userService.delete(id);
    lastHttpStatus.value = res.status || 204;
    jsonResponse.value = JSON.stringify({ deletedId: id, status: 'DELETED' }, null, 2);
    setBanner('success', `✓ Operación realizada correctamente: Usuario ID ${id} eliminado`);
    await fetchAllUsers();
  } catch (err) {
    handleAxiosError(err);
  }
};

const loadUserToEdit = (user: EntityUser) => {
  isEditing.value = true;
  form.value = {
    id: user.id,
    name: user.name,
    email: user.email,
    user_type: user.user_type,
    password: user.password || ''
  };
};

const resetForm = () => {
  isEditing.value = false;
  form.value = {
    id: getNextAvailableId(),
    name: '',
    email: '',
    user_type: '',
    password: ''
  };
};

onMounted(() => {
  fetchAllUsers();
});
</script>

<style scoped>
.container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  color: #1e293b;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.banner {
  padding: 12px 16px;
  border-radius: 6px;
  margin-bottom: 18px;
  font-size: 15px;
}
.banner-success { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
.banner-warning { background: #fef9c3; color: #854d0e; border: 1px solid #fde047; }
.banner-error   { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }

.grid-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}
.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}
.form-stack { display: flex; flex-direction: column; gap: 10px; }
.form-group { display: flex; flex-direction: column; gap: 4px; }
.form-group label { font-size: 13px; font-weight: 600; }
input, select {
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  font-size: 14px;
  background-color: #ffffff;
}
input:disabled {
  background-color: #f1f5f9;
  color: #64748b;
}
.search-bar { display: flex; gap: 8px; margin-bottom: 14px; }
.search-bar input { flex: 1; }

.actions, .row-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
}
.btn-primary   { background: #2563eb; color: #fff; }
.btn-secondary { background: #64748b; color: #fff; }
.btn-edit      { background: #0284c7; color: #fff; padding: 5px 10px; }
.btn-delete    { background: #dc2626; color: #fff; padding: 5px 10px; }

.detail-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 10px 14px;
  margin-bottom: 12px;
  font-size: 14px;
}
.json-console {
  background: #0f172a;
  color: #38bdf8;
  border-radius: 6px;
  overflow: hidden;
}
.json-header {
  background: #1e293b;
  color: #94a3b8;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
}
.json-console pre {
  margin: 0;
  padding: 12px;
  font-size: 12px;
  max-height: 180px;
  overflow-y: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
.data-table th, .data-table td {
  border-bottom: 1px solid #e2e8f0;
  padding: 10px;
  text-align: left;
  font-size: 14px;
}
.data-table th { background: #f1f5f9; }
.empty-row { text-align: center; color: #64748b; }
</style>