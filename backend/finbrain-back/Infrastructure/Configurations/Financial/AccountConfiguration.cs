using Domain.Entities.Financial;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Financial;

public class AccountConfiguration : BaseModelConfiguration<AccountModel>
{
    public override void Configure(EntityTypeBuilder<AccountModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("Accounts");

        builder.Property(x => x.Name)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(x => x.Balance)
            .IsRequired()
            .HasColumnType("decimal(18,2)");
    }
}
