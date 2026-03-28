namespace Domain.Entities.Financial;

public class AccountModel : BaseModel
{
    #region Builders

    public AccountModel()
    {
    }

    public AccountModel(string name, decimal balance)
    {
        Name = name;
        Balance = balance;
    }

    #endregion

    #region Properties

    public string Name { get; private set; }
    public decimal Balance { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string name, decimal balance)
    {
        Name = name;
        Balance = balance;
        base.Update(DateTime.Now);
    }

    #endregion
}
