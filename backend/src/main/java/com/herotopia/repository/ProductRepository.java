package com.herotopia.repository;

import com.herotopia.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByIsApproved(Boolean isApproved);

    List<Product> findBySellerId(Long sellerId);

    List<Product> findByCategory(String category);

    List<Product> findByIsApprovedAndCategory(Boolean isApproved, String category);
}
