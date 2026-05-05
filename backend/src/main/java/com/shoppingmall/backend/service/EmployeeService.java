package com.shoppingmall.backend.service;
import com.shoppingmall.backend.model.Employee;
import com.shoppingmall.backend.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class EmployeeService {
    @Autowired private EmployeeRepository repo;
    public Employee add(Employee e) { return repo.save(e); }
    public List<Employee> getByShop(Long id) { return repo.findByShopId(id); }
    public void delete(Long id) { repo.deleteById(id); }
    public Employee update(Long id, Employee details) {
        Employee e = repo.findById(id).orElseThrow();
        e.setName(details.getName()); e.setRole(details.getRole()); e.setContact(details.getContact());
        return repo.save(e);
    }
}
