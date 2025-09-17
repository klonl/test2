// src/stores/accountStore.ts
import { defineStore } from 'pinia'

export interface Account {
    id: string;
    labelInput: string;             // Временное текстовое поле для ввода меток
    labels: { text: string }[];    // Массив меток после парсинга
    type: 'LDAP' | 'Local';
    login: string;
    password: string | null;
}

export const useAccountStore = defineStore('account', {
    state: () => ({
        accounts: [] as Account[]
    }),
    actions: {
        // Добавить новую учетную запись с пустыми полями
        addAccount() {
            this.accounts.push({
                id: String(Date.now()),
                labelInput: '',
                labels: [],
                type: 'LDAP',
                login: '',
                password: null
            })
            this.saveToLocalStorage()
        },
        // Обновить существующую запись (например, после изменения полей)
        updateAccount(updated: Account) {
            const i = this.accounts.findIndex(a => a.id === updated.id)
            if (i !== -1) {
                this.accounts[i] = { ...updated }
                this.saveToLocalStorage()
            }
        },
        // Удалить запись по ID
        removeAccount(id: string) {
            this.accounts = this.accounts.filter(a => a.id !== id)
            this.saveToLocalStorage()
        },
        // Сохранить текущий список в localStorage для устойчивости при перезагрузке
        saveToLocalStorage() {
            localStorage.setItem('accounts', JSON.stringify(this.accounts))
        },
        // Инициализация из localStorage при загрузке
        initFromLocalStorage() {
            const data = localStorage.getItem('accounts')
            if (data) {
                this.accounts = JSON.parse(data)
            }
        }
    }
})
