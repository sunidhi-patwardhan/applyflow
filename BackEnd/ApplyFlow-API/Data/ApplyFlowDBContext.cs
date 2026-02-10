using ApplyFlow_API.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;

using System.Text;

namespace ApplyFlow_API.Data
{
    public class ApplyFlowDBContext:DbContext
    {
        public DbSet<Role> Roles => Set<Role>();
        public DbSet<Portal> Portal => Set<Portal>();

        public ApplyFlowDBContext(DbContextOptions<ApplyFlowDBContext> options) : base(options) 
        {
        }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Role>().HasIndex(r=>r.RoleName).IsUnique();
            modelBuilder.Entity<Portal>().HasIndex(r=>r.PortalName).IsUnique();

            modelBuilder.Entity<Role>().HasData(
                new Role { RoleId = 1, RoleName = "Backend Developer" },
                new Role { RoleId = 2, RoleName = "Frontend Developer" },
                new Role { RoleId = 3, RoleName = "Full Stack Developer" });

            modelBuilder.Entity<Portal>().HasData(
                new Portal { PortalId = 1, PortalName = "LinkedIn" },
                new Portal { PortalId = 2, PortalName = "Indeed" },
                new Portal { PortalId = 3, PortalName = "Company Website" });
        }
    }
}
