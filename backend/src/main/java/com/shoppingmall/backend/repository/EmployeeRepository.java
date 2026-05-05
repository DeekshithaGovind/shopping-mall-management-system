package com.shoppingmall.backend.repository;
import com.shoppingmall.backend.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByShopId(Long shopId);
}
