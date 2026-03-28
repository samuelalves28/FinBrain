namespace Domain.Entities.Financial;

public class TransactionModel : BaseModel
{
    #region Builders

    public TransactionModel()
    {
    }

    public TransactionModel(UserModel user, string description, decimal amount, DateTime date, int categoryId, int accountId)
    {
        UserId = user.Id;
        Description = description;
        Amount = amount;
        Date = date;
        CategoryId = categoryId;
        AccountId = accountId;
    }

    #endregion

    #region Properties

    public int UserId { get; private set; }
    public string Description { get; private set; }
    public decimal Amount { get; private set; }
    public DateTime Date { get; private set; }
    public int CategoryId { get; private set; }
    public int AccountId { get; private set; }

    public CategoryModel Category { get; private set; }
    public AccountModel Account { get; private set; }

    public ICollection<InstallmentModel> Installments { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string description, decimal amount, DateTime date, int categoryId, int accountId)
    {
        Description = description;
        Amount = amount;
        Date = date;
        CategoryId = categoryId;
        AccountId = accountId;
        base.Update(DateTime.Now);
    }

    #endregion
}
