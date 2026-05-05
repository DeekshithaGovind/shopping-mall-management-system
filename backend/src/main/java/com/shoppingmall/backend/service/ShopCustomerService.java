package com.shoppingmall.backend.service;
import com.shoppingmall.backend.model.ShopCustomer;
import com.shoppingmall.backend.repository.ShopCustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class ShopCustomerService {
    @Autowired private ShopCustomerRepository repo;
    public ShopCustomer add(ShopCustomer c) { return repo.save(c); }
    public List<ShopCustomer> getByShop(Long id) { return repo.findByShopId(id); }
    public void delete(Long id) { repo.deleteById(id); }
}
