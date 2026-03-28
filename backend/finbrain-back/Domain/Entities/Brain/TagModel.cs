namespace Domain.Entities.Brain;

public class TagModel : BaseModel
{
    #region Builders

    public TagModel()
    {
    }

    public TagModel(string name)
    {
        Name = name;
    }

    #endregion

    #region Properties

    public string Name { get; private set; }
    public ICollection<NoteTagModel> Notes { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string name)
    {
        Name = name;
        base.Update(DateTime.Now);
    }

    #endregion
}
