package com.shoppingmall.backend.service;

import com.shoppingmall.backend.model.Shop;
import com.shoppingmall.backend.model.Employee;
import com.shoppingmall.backend.model.Product;
import com.shoppingmall.backend.repository.ShopRepository;
import com.shoppingmall.backend.repository.EmployeeRepository;
import com.shoppingmall.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ShopService implements IShopService {

    @Autowired private ShopRepository shopRepository;
    @Autowired private EmployeeRepository employeeRepository;
    @Autowired private ProductRepository productRepository;

    @Override
    public Shop addShop(Shop shop) {
        if (shop.getStatus() == null) shop.setStatus(Shop.ShopStatus.APPROVED);
        if (shop.getLeaseStatus() == null) shop.setLeaseStatus("ACTIVE");
        return shopRepository.save(shop);
    }

    @Override
    public Shop updateShop(Shop shop) {
        return shopRepository.save(shop);
    }

    @Override
    public Shop searchShopById(Long id) {
        return shopRepository.findById(id).orElse(null);
    }

    @Override
    public boolean deleteShop(Long id) {
        if (shopRepository.existsById(id)) {
            shopRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Override
    public Shop addEmployee(Long shopId, Employee employee) {
        Shop shop = searchShopById(shopId);
        if (shop != null) {
            employee.setShop(shop);
            employeeRepository.save(employee);
            return searchShopById(shopId); // Return updated shop
        }
        return null;
    }

    @Override
    public Shop addItem(Long shopId, Product item) {
        Shop shop = searchShopById(shopId);
        if (shop != null) {
            item.setShop(shop);
            productRepository.save(item);
            return searchShopById(shopId); // Return updated shop
        }
        return null;
    }
}
