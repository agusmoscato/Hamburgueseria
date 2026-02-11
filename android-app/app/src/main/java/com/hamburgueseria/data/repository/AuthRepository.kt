package com.hamburgueseria.data.repository

class AuthRepository {
    suspend fun login(email: String, password: String) {
        // Call backend and store JWT securely (EncryptedSharedPreferences)
    }
}
