package com.shoppingmall.backend.repository;
import com.shoppingmall.backend.model.Shop;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ShopRepository extends JpaRepository<Shop, Long> {
    List<Shop> findByStatus(Shop.ShopStatus status);
    Optional<Shop> findByOwnerId(Long ownerId);
}
