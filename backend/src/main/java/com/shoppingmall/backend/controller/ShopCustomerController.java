package com.shoppingmall.backend.controller;
import com.shoppingmall.backend.model.ShopCustomer;
import com.shoppingmall.backend.service.ShopCustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/shop-customers")
@CrossOrigin(origins = "*")
public class ShopCustomerController {
    @Autowired private ShopCustomerService service;
    @PostMapping public ShopCustomer add(@RequestBody ShopCustomer c) { return service.add(c); }
    @GetMapping("/shop/{shopId}") public List<ShopCustomer> getByShop(@PathVariable Long shopId) { return service.getByShop(shopId); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { service.delete(id); }
}
