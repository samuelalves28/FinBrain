using Domain.Entities.Brain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Brain;

public class TagConfiguration : BaseModelConfiguration<TagModel>
{
    public override void Configure(EntityTypeBuilder<TagModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("Tags");

        builder.Property(x => x.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.HasIndex(x => x.Name)
            .IsUnique();

        builder.HasMany(x => x.Notes)
            .WithOne()
            .HasForeignKey(x => x.TagId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
