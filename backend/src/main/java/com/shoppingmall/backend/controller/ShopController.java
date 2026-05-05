package com.shoppingmall.backend.controller;

import com.shoppingmall.backend.model.Shop;
import com.shoppingmall.backend.model.Employee;
import com.shoppingmall.backend.model.Product;
import com.shoppingmall.backend.service.IShopService;
import com.shoppingmall.backend.repository.ShopRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/shops")
@CrossOrigin(origins = "*")
public class ShopController {

    @Autowired private IShopService shopService;
    @Autowired private ShopRepository shopRepository;

    @GetMapping
    public List<Shop> getAllShops() {
        return shopRepository.findAll();
    }

    @GetMapping("/{id}")
    public Shop getShopById(@PathVariable Long id) {
        return shopService.searchShopById(id);
    }

    @PostMapping
    public Shop createShop(@RequestBody Shop shop) {
        return shopService.addShop(shop);
    }

    @PutMapping("/{id}")
    public Shop updateShop(@PathVariable Long id, @RequestBody Shop shop) {
        shop.setId(id);
        return shopService.updateShop(shop);
    }

    @DeleteMapping("/{id}")
    public void deleteShop(@PathVariable Long id) {
        shopService.deleteShop(id);
    }

    @PostMapping("/{id}/employees")
    public Shop addEmployee(@PathVariable Long id, @RequestBody Employee employee) {
        return shopService.addEmployee(id, employee);
    }

    @PostMapping("/{id}/items")
    public Shop addItem(@PathVariable Long id, @RequestBody Product item) {
        return shopService.addItem(id, item);
    }
}
