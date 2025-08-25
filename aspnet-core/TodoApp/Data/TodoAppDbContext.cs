using Microsoft.EntityFrameworkCore;
using Volo.Abp.AuditLogging.EntityFrameworkCore;
using Volo.Abp.EntityFrameworkCore;
using Volo.Abp.FeatureManagement.EntityFrameworkCore;
using Volo.Abp.Identity.EntityFrameworkCore;
using Volo.Abp.OpenIddict.EntityFrameworkCore;
using Volo.Abp.PermissionManagement.EntityFrameworkCore;
using Volo.Abp.SettingManagement.EntityFrameworkCore;
using Volo.Abp.TenantManagement.EntityFrameworkCore;
using TodoApp.Entities;

namespace TodoApp.Data;

public class TodoAppDbContext : AbpDbContext<TodoAppDbContext>
{
    public DbSet<Todo> Todos { get; set; } = default!;

    public TodoAppDbContext(DbContextOptions<TodoAppDbContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        /* Include modules to your migration db context */

        builder.ConfigurePermissionManagement();
        builder.ConfigureSettingManagement();
        builder.ConfigureAuditLogging();
        builder.ConfigureIdentity();
        builder.ConfigureOpenIddict();
        builder.ConfigureFeatureManagement();
        builder.ConfigureTenantManagement();
        builder.Entity<Todo>().HasData(
            new Todo(
                Guid.Parse("11111111-1111-1111-1111-111111111111"),
                "Buy groceries",
                false,
                DateTime.UtcNow.AddDays(1)
            ),
            new Todo(
                Guid.Parse("22222222-2222-2222-2222-222222222222"),
                "Finish project",
                true,
                DateTime.UtcNow.AddDays(3)
            )
        );
    }
}
