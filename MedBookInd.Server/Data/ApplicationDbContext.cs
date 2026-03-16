using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using MedBookInd.Server.Models;
using MedBookInd.Server.Models.ConsultManager;
using System.Reflection.Emit;
using MedBookInd.Server.Models.Configurations;

namespace MedBookInd.Server.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Practice> Practices { get; set; }
        public DbSet<Location> Locations { get; set; }
        public DbSet<UserPractice> UserPractices { get; set; }
        public DbSet<Subscription> Subscriptions { get; set; }
        public DbSet<PracticeRole> PracticeRoles { get; set; }
        public DbSet<UserLocation> UserLocations { get; set; }
        public DbSet<UserRole> UserRoles { get; set; }
        public DbSet<RolePermission> RolePermissions { get; set; }
        public DbSet<Tabs> Tabs { get; set; }
        public DbSet<Subtabs> Subtabs { get; set; }

        // Add ConsultManager models
        public DbSet<Patients> Patients { get; set; }
        public DbSet<Appointments> Appointments { get; set; }
        public DbSet<TxPlansConfig> TxplansConfig { get; set; }
        public DbSet<TxCategoryConfig> TxCategoryConfig { get; set; }
        public DbSet<TxAddonsConfig> TxAddonsConfig { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Practice entity configuration
            builder.Entity<Practice>(entity =>
            {
                entity.ToTable("Practice", "PMS");
                entity.ToTable("Practice", "PMS");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Type).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Description).HasMaxLength(500);
                entity.Property(e => e.Address).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Phone).HasMaxLength(20);
                entity.Property(e => e.Website).HasMaxLength(200);
                entity.Property(e => e.IsActive).HasDefaultValue(true);
            });

            // PracticeRole: Each practice can have multiple roles, unique per practice
            builder.Entity<PracticeRole>(entity =>
            {
                entity.ToTable("PracticeRole", "PMS");
                entity.ToTable("PracticeRole", "PMS");
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.Practice)
                    .WithMany(p => p.PracticeRoles)
                    .HasForeignKey(e => e.PracticeId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.IdentityRole)
                    .WithMany()
                    .HasForeignKey(e => e.IdentityRoleId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Location: Each practice can have multiple locations
            builder.Entity<Location>(entity =>
            {
                entity.ToTable("Location", "PMS");
                entity.ToTable("Location", "PMS");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Address).IsRequired().HasMaxLength(200);
                entity.Property(e => e.City).HasMaxLength(100);
                entity.Property(e => e.State).HasMaxLength(50);
                entity.Property(e => e.PostalCode).HasMaxLength(20);
                entity.Property(e => e.Phone).HasMaxLength(20);

                entity.HasOne(e => e.Practice)
                    .WithMany(p => p.Locations)
                    .HasForeignKey(e => e.PracticeId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // UserPractice: Links users to practices and roles
            builder.Entity<UserPractice>(entity =>
            {
                entity.ToTable("UserPractice", "PMS");
                entity.ToTable("UserPractice", "PMS");
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.User)
                    .WithMany(u => u.UserPractices)
                    .HasForeignKey(e => e.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Practice)
                    .WithMany(p => p.UserPractices)
                    .HasForeignKey(e => e.PracticeId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            // Subscription: Each practice can have multiple subscriptions
            builder.Entity<Subscription>(entity =>
            {
                entity.ToTable("Subscription", "PMS");
                entity.ToTable("Subscription", "PMS");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.PlanType).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Currency).IsRequired().HasMaxLength(3);
                entity.Property(e => e.PaymentStatus).HasMaxLength(50);
            });

            // UserLocation: Links users to locations
            builder.Entity<UserLocation>(entity =>
            {
                entity.ToTable("UserLocation", "PMS");
                entity.ToTable("UserLocation", "PMS");
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.User)
                    .WithMany(u => u.UserLocations)
                    .HasForeignKey(e => e.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Location)
                    .WithMany(l => l.UserLocations)
                    .HasForeignKey(e => e.LocationId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // UserRole: Links users to roles (not Identity roles, but your custom roles)
            builder.Entity<UserRole>(entity =>
            {
                entity.ToTable("UserRole", "PMS");
                entity.ToTable("UserRole", "PMS");
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.User)
                    .WithMany(u => u.UserRoles)
                    .HasForeignKey(e => e.UserId)
                    .OnDelete(DeleteBehavior.Cascade); // keep cascade here

                entity.HasOne(e => e.PracticeRole)
                    .WithMany(r => r.UserRoles)
                    .HasForeignKey(e => e.PracticeRoleId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            builder.Entity<Tabs>(entity =>
            {
                entity.ToTable("Tabs", "PMS");
                entity.HasKey(e => e.TabId);
                entity.Property(e => e.TabName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.TabKey).IsRequired().HasMaxLength(50);
                entity.Property(e => e.TabOrder).HasDefaultValue(0);

                entity.HasMany(e => e.Subtabs)
                      .WithOne(e => e.Tab)
                      .HasForeignKey(e => e.TabId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            builder.Entity<Subtabs>(entity =>
            {
                entity.ToTable("Subtabsermission", "PMS");
                entity.HasKey(e => e.SubtabId);
                entity.Property(e => e.SubtabName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.SubtabKey).IsRequired().HasMaxLength(50);
                entity.Property(e => e.SubtabOrder).HasDefaultValue(0);
            });

            builder.Entity<RolePermission>(entity =>
            {
                entity.ToTable("RolePermission", "PMS");
                entity.HasKey(e => e.Id);

                entity.HasOne(e => e.PracticeRole)
                      .WithMany(r => r.RolePermissions)
                      .HasForeignKey(e => e.PracticeRoleId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Subtabs)
                      .WithMany()
                      .HasForeignKey(e => e.SubtabId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.Property(e => e.CanEdit).HasDefaultValue(true);
                entity.Property(e => e.CanView).HasDefaultValue(true);
                entity.Property(e => e.CanDelete).HasDefaultValue(false);
            });

            // Patients entity configuration
            builder.Entity<Patients>(entity =>
            {
                entity.ToTable("Patients", "Entry");
                entity.HasKey(e => e.PatientId);
                entity.Property(e => e.FirstName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.LastName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.MiddleName).HasMaxLength(100);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(150);
                entity.Property(e => e.PhoneNumber).HasMaxLength(20);
                entity.Property(e => e.Address).HasMaxLength(250);
                entity.Property(e => e.Gender).HasMaxLength(20);
                entity.Property(e => e.ExternalPatientId).HasMaxLength(50);
                entity.Property(e => e.CreatedBy).HasMaxLength(100);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");
                entity.HasMany(e => e.Appointments)
                      .WithOne(a => a.Patient)
                      .HasForeignKey(a => a.PatientId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Appointments entity configuration
            builder.Entity<Appointments>(entity =>
            {
                entity.ToTable("Appointments", "Entry");
                entity.HasKey(e => e.AppointmentId);
                entity.Property(e => e.Reason).HasMaxLength(500);
                entity.Property(e => e.Notes).HasMaxLength(1000);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");

                entity.HasOne(a => a.Patient)
                      .WithMany(p => p.Appointments)
                      .HasForeignKey(a => a.PatientId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(a => a.Location)
                      .WithMany()
                      .HasForeignKey(a => a.LocationId)
                      .OnDelete(DeleteBehavior.Restrict);
            });
            builder.Entity<TxCategoryConfig>(entity =>
            {
                entity.ToTable("TreatmentCategory", "Config");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Name)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.HasMany(e => e.TreatmentPlans)
                      .WithOne(t => t.Category)
                      .HasForeignKey(t => t.CategoryId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.Practice)
                      .WithMany()
                      .HasForeignKey(e => e.PracticeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Treatment
            builder.Entity<TxPlansConfig>(entity =>
            {
                entity.ToTable("Treatmentplans", "Config");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Name)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.Description)
                    .HasMaxLength(500);

                entity.Property(e => e.Fee)
                    .HasColumnType("decimal(10,2)");

                entity.Property(e => e.Duration)
                    .IsRequired();

                entity.Property(e => e.Active)
                    .IsRequired();

                entity.HasMany(e => e.Addons)
                    .WithMany(e => e.TreatmentPlans);

                entity.HasOne(e => e.Practice)
                      .WithMany()
                      .HasForeignKey(e => e.PracticeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            builder.Entity<TxAddonsConfig>(entity =>
            {
                entity.ToTable("TreatmentAddons", "Config");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Name)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.Description)
                    .HasMaxLength(500);

                entity.Property(e => e.Fee)
                    .HasColumnType("decimal(10,2)");

                entity.Property(e => e.Required)
                    .IsRequired();

                entity.Property(e => e.Multiple)
                    .IsRequired();

                entity.HasOne(e => e.Practice)
                      .WithMany()
                      .HasForeignKey(e => e.PracticeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });
        }
    }
}