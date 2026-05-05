package com.shoppingmall.backend.service;
import com.shoppingmall.backend.model.User;
import com.shoppingmall.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;
@Service
public class UserService {
    @Autowired private UserRepository repo;
    public User register(User u) { return repo.save(u); }
    public Optional<User> login(String u, String p) { return repo.findByUsername(u).filter(user -> user.getPassword().equals(p)); }
}
