using Domain.Entities.Brain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Brain;

public class NoteConfiguration : BaseModelConfiguration<NoteModel>
{
    public override void Configure(EntityTypeBuilder<NoteModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("Notes");

        builder.Property(x => x.UserId)
            .IsRequired();

        builder.Property(x => x.Title)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(x => x.Content)
            .IsRequired()
            .HasMaxLength(5000);

        builder.HasMany(x => x.Tags)
            .WithOne()
            .HasForeignKey(x => x.NoteId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
