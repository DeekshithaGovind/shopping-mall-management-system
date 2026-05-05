package com.shoppingmall.backend.controller;
import com.shoppingmall.backend.model.Employee;
import com.shoppingmall.backend.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {
    @Autowired private EmployeeService service;
    @PostMapping public Employee add(@RequestBody Employee e) { return service.add(e); }
    @GetMapping("/shop/{shopId}") public List<Employee> getByShop(@PathVariable Long shopId) { return service.getByShop(shopId); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { service.delete(id); }
    @PutMapping("/{id}") public Employee update(@PathVariable Long id, @RequestBody Employee e) { return service.update(id, e); }
}
