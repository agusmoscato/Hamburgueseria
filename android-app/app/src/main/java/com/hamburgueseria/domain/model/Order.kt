package com.hamburgueseria.domain.model

data class Order(
    val id: Long,
    val status: String,
    val totalAmount: Double,
    val createdAt: String
)
