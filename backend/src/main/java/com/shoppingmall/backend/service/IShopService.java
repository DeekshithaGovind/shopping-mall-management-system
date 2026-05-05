package com.shoppingmall.backend.service;

import com.shoppingmall.backend.model.Shop;
import com.shoppingmall.backend.model.Employee;
import com.shoppingmall.backend.model.Product;

public interface IShopService {
    Shop addShop(Shop shop);
    Shop updateShop(Shop shop);
    Shop searchShopById(Long id);
    boolean deleteShop(Long id);
    Shop addEmployee(Long shopId, Employee employee);
    Shop addItem(Long shopId, Product item);
}
