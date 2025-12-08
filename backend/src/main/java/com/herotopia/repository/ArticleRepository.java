package com.herotopia.repository;

import com.herotopia.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ArticleRepository extends JpaRepository<Article, Long> {
    List<Article> findByCategory(String category);

    List<Article> findByAuthorId(Long authorId);
}
