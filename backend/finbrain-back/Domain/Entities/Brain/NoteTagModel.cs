namespace Domain.Entities.Brain;

public class NoteTagModel : BaseModel
{
    #region Builders

    public NoteTagModel()
    {

    }

    public NoteTagModel(NoteModel note, TagModel tag)
    {
        NoteId = note.Id;
        TagId = tag.Id;
    }

    #endregion

    #region Properties

    public int NoteId { get; private set; }

    public int TagId { get; private set; }

    #endregion
}
