package com.shoppingmall.backend.controller;
import com.shoppingmall.backend.model.Product;
import com.shoppingmall.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {
    @Autowired private ProductService service;
    @PostMapping public Product add(@RequestBody Product p) { return service.add(p); }
    @GetMapping("/shop/{shopId}") public List<Product> getByShop(@PathVariable Long shopId) { return service.getByShop(shopId); }
    @GetMapping public List<Product> getAll() { return service.getAll(); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { service.delete(id); }
    @PutMapping("/{id}") public Product update(@PathVariable Long id, @RequestBody Product p) { return service.update(id, p); }
}
