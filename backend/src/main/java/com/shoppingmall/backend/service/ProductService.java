package com.shoppingmall.backend.service;
import com.shoppingmall.backend.model.Product;
import com.shoppingmall.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class ProductService {
    @Autowired private ProductRepository repo;
    public Product add(Product p) { return repo.save(p); }
    public List<Product> getByShop(Long id) { return repo.findByShopId(id); }
    public List<Product> getAll() { return repo.findAll(); }
    public void delete(Long id) { repo.deleteById(id); }
    public Product update(Long id, Product details) {
        Product p = repo.findById(id).orElseThrow();
        p.setName(details.getName()); p.setPrice(details.getPrice()); p.setDescription(details.getDescription());
        return repo.save(p);
    }
}
