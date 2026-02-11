package com.hamburgueseria.data.remote

import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.PUT
import retrofit2.http.Query

interface ApiService {
    @POST("auth/register")
    suspend fun register(@Body body: Map<String, Any>): Map<String, Any>

    @POST("auth/login")
    suspend fun login(@Body body: Map<String, String>): Map<String, Any>

    @GET("menu/categories")
    suspend fun categories(): List<Map<String, Any>>

    @GET("menu/products")
    suspend fun products(
        @Query("branchId") branchId: Long,
        @Query("categoryId") categoryId: Long?
    ): List<Map<String, Any>>

    @POST("orders")
    suspend fun createOrder(@Body body: Map<String, Any>): Map<String, Any>

    @POST("payments/preferences")
    suspend fun createPreference(@Body body: Map<String, Any>): Map<String, Any>

    @GET("orders/history")
    suspend fun orderHistory(): List<Map<String, Any>>

    @GET("users/me")
    suspend fun profile(): Map<String, Any>

    @PUT("users/me")
    suspend fun updateProfile(@Body body: Map<String, Any>): Map<String, Any>
}
