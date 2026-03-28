namespace Domain.Entities.Brain;

public class NoteModel : BaseModel
{
    #region Builders

    public NoteModel()
    {
    }

    public NoteModel(UserModel user, string title, string content)
    {
        UserId = user.Id;
        Title = title;
        Content = content;
    }
    #endregion

    #region Properties

    public int UserId { get; private set; }
    public string Title { get; private set; }
    public string Content { get; private set; }

    public ICollection<NoteTagModel> Tags { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string title, string content)
    {
        Title = title;
        Content = content;
        base.Update(DateTime.Now);
    }

    #endregion
}
