using Domain.Entities.Brain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations.Brain;

public class NoteTagConfiguration : BaseModelConfiguration<NoteTagModel>
{
    public override void Configure(EntityTypeBuilder<NoteTagModel> builder)
    {
        base.Configure(builder);

        builder.ToTable("NoteTags");

        builder.Property(x => x.NoteId)
            .IsRequired();

        builder.Property(x => x.TagId)
            .IsRequired();

        builder.HasIndex(x => new { x.NoteId, x.TagId })
            .IsUnique();
    }
}
