package com.herotopia.repository;

import com.herotopia.entity.Report;
import com.herotopia.entity.ReportStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findByStatus(ReportStatus status);

    List<Report> findByReporterId(Long reporterId);
}
