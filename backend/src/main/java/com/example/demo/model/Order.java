package com.example.demo.model;

import com.example.demo.model.enums.OrderStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
@Entity @Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false) private User user;
    @Builder.Default private LocalDateTime orderDate = LocalDateTime.now();
    @Column(nullable = false) private BigDecimal totalAmount;
    @Enumerated(EnumType.STRING) @Builder.Default private OrderStatus status = OrderStatus.PENDING;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false) private Product produit;
    @Column(nullable = false) private Integer quantite;
}
