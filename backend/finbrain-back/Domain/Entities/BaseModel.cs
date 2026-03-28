namespace Domain.Entities;

public abstract class BaseModel
{
    #region Builders

    protected BaseModel()
    {
        CreatedAt = DateTime.Now;
    }

    #endregion

    #region Properties

    public int Id { get; private set; }
    public Guid PublicId { get; private set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; private set; }
    public DateTime? UpdatedAt { get; private set; } = null;

    #endregion

    #region Publics Methods

    public void SetId(int id)
    {
        Id = id;
    }

    public void Update(DateTime update)
    {
        UpdatedAt = update;
    }

    #endregion

}
