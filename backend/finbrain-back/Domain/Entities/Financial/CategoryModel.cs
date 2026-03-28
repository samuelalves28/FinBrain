using Domain.Enums;

namespace Domain.Entities.Financial;

public class CategoryModel : BaseModel
{
    #region Builders

    public CategoryModel()
    {
    }

    public CategoryModel(Guid userId, string name, TransactionEnum transaction)
    {
        UserId = userId;
        Name = name;
        Transaction = transaction;
    }

    #endregion

    #region Properties

    public Guid UserId { get; private set; }

    public string Name { get; private set; }

    public TransactionEnum Transaction { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string name, TransactionEnum transaction)
    {
        Name = name;
        Transaction = transaction;
        base.Update(DateTime.Now);
    }

    #endregion
}
