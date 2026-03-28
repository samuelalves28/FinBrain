using Domain.Entities.Financial;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Financial;

public class CategoryConfiguration : BaseModelConfiguration<CategoryModel>
{
    public override void Configure(EntityTypeBuilder<CategoryModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("Categories");

        builder.Property(x => x.UserId)
            .IsRequired();

        builder.Property(x => x.Name)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(x => x.Transaction)
            .IsRequired();
    }
}
