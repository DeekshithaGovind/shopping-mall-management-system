package com.shoppingmall.backend.repository;
import com.shoppingmall.backend.model.ShopCustomer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ShopCustomerRepository extends JpaRepository<ShopCustomer, Long> {
    List<ShopCustomer> findByShopId(Long shopId);
}
