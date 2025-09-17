<template>
  <v-app>
    <v-container>
      <h1>Учетные записи</h1>
      <v-btn color="primary" @click="addAccount">+ Добавить учетную запись</v-btn>
      <div style="margin-top: 50px">
        <div v-for="(account, index) in accountStore.accounts" :key="account.id" class="account-item d-flex" style="gap: 16px; margin-top: 16px;">
          <v-text-field
              v-model="account.labelInput"
              label="Метки"
              @blur="onLabelBlur(account)"
              :rules="labelRules"
              density="comfortable"
              variant="solo-filled"
          ></v-text-field>

          <v-select
              v-model="account.type"
              :items="['LDAP', 'Local']"
              label="Тип записи"
              @change="onTypeChange(account)"
              density="comfortable"
              variant="solo-filled"
          ></v-select>

          <v-text-field
              v-model="account.login"
              label="Логин"
              :rules="loginRules"
              @blur="onFieldBlur(account, 'login')"
              density="comfortable"
              variant="solo-filled"
          ></v-text-field>

          <v-text-field
              v-if="account.type === 'Local'"
              v-model="account.password"
              label="Пароль"
              type="password"
              :rules="passwordRules"
              @blur="onFieldBlur(account, 'password')"
              density="comfortable"
              variant="solo-filled"
          ></v-text-field>

          <v-btn variant="text" @click="removeAccount(account.id)" icon="mdi-trash-can-outline"></v-btn>

          <hr>
        </div>
      </div>
    </v-container>
  </v-app>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useAccountStore, Account } from './stores/accountStore'

// Импортируем стор и инициализируем данные из localStorage
const accountStore = useAccountStore()
accountStore.initFromLocalStorage()

// Добавление новой учетной записи
function addAccount() {
  accountStore.addAccount()
}

// Удаление учетной записи
function removeAccount(id: string) {
  accountStore.removeAccount(id)
}

// Правила валидации
const loginRules = [(v: string) => !!v || 'Логин обязателен']
const passwordRules = [(v: string) => !!v || 'Пароль обязателен']
const labelRules = [() => true] // для меток необязательно

// Обработка потери фокуса на поле меток
function onLabelBlur(account: Account) {
  // Разбиваем строку меток по ';' и обновляем массив объектов { text }
  const parts = account.labelInput.split(';')
  account.labels = parts
      .map(s => s.trim())
      .filter(s => s)
      .map(text => ({ text }))
  accountStore.updateAccount(account)
}

// Обработка изменения типа записи
function onTypeChange(account: Account) {
  if (account.type === 'LDAP') {
    account.password = null  // при LDAP пароль сбрасываем
  }
  accountStore.updateAccount(account)
}

// Обработка потери фокуса на обязательных полях
function onFieldBlur(account: Account, field: 'login' | 'password') {
  // Если поле локальное и пустое, Vuetify сам подсветит ошибку по rules
  // Сохраняем/обновляем запись при изменении
  accountStore.updateAccount(account)
}
</script>
