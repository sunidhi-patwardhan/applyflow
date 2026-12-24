using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;

using System.Text;

namespace ApplyFlow_API.Data
{
    public class ApplyFlowDBContext:IdentityDbContext<User>
    {       

        public ApplyFlowDBContext(DbContextOptions<ApplyFlowDBContext> options) : base(options) 
        {
        }
        public new DbSet<Role> Roles => Set<Role>();
        public DbSet<Portal> Portal => Set<Portal>();
        public DbSet<Application> Application => Set<Application>();
        public DbSet<Feedback> Feedback => Set<Feedback>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Role>().HasIndex(r=>r.RoleName).IsUnique();
            modelBuilder.Entity<Portal>().HasIndex(r=>r.PortalName).IsUnique();
            modelBuilder.Entity<Application>().HasOne<Role>().WithMany().HasForeignKey(a => a.RoleId).OnDelete(DeleteBehavior.Restrict);
            modelBuilder.Entity<Application>().HasOne<Portal>().WithMany().HasForeignKey(a => a.PortalId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Role>().HasData(
                new Role { RoleId = 1, RoleName = "Backend Developer" },
                new Role { RoleId = 2, RoleName = "Frontend Developer" },
                new Role { RoleId = 3, RoleName = "Full Stack Developer" },
                new Role { RoleId = 4, RoleName = "Software Architect" },
                new Role { RoleId = 5, RoleName = "Technical Lead" },
                new Role { RoleId = 6, RoleName = "Project Manager" });
                

            modelBuilder.Entity<Portal>().HasData(
                new Portal { PortalId = 1, PortalName = "LinkedIn" },
                new Portal { PortalId = 2, PortalName = "Indeed" },
                new Portal { PortalId = 3, PortalName = "Naukri" },
                new Portal { PortalId = 4, PortalName = "Company Website" },
                new Portal { PortalId = 5, PortalName = "Referral" },
                new Portal { PortalId = 6, PortalName = "Other" });
        }
    }
}
