package com.hamburgueseria.domain.usecase

class CreateOrderUseCase {
    suspend operator fun invoke() {
        // Validate cart, create order and then request Mercado Pago preference
    }
}
