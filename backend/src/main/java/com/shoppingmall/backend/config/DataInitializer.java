package com.shoppingmall.backend.config;

import com.shoppingmall.backend.model.User;
import com.shoppingmall.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired private UserRepository userRepository;
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByUsername("admin").isEmpty()) {
            userRepository.save(new User(null, "admin", "admin123", "admin@mall.com", User.Role.ADMIN));
        }
        if (userRepository.findByUsername("seller").isEmpty()) {
            userRepository.save(new User(null, "seller", "seller123", "seller@mall.com", User.Role.SHOP_OWNER));
        }
    }
}
