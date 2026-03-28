using Domain.Entities.Financial;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Financial;

public class InstallmentConfiguration : BaseModelConfiguration<InstallmentModel>
{
    public override void Configure(EntityTypeBuilder<InstallmentModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("Installments");

        builder.Property(x => x.TransactionId)
            .IsRequired();

        builder.Property(x => x.Number)
            .IsRequired();

        builder.Property(x => x.Amount)
            .IsRequired()
            .HasColumnType("decimal(18,2)");

        builder.Property(x => x.DueDate)
            .IsRequired();

        builder.Property(x => x.IsPaid)
            .IsRequired();
    }
}
