namespace Domain.Entities;

public class UserModel : BaseModel
{
    #region Builders
    public UserModel()
    {
    }

    public UserModel(string name, string email, string password, string passwordSalt)
    {
        Name = name;
        Email = email;
        Password = password;
        PasswordSalt = passwordSalt;
    }

    #endregion

    #region Properties

    public string Name { get; private set; }
    public string Email { get; private set; }
    public string Password { get; private set; }
    public string PasswordSalt { get; private set; }

    #endregion

    #region Publics Methods

    public void Update(string name, string email, string password, string passwordSalt)
    {
        Name = name;
        Email = email;
        Password = password;
        PasswordSalt = passwordSalt;
        base.Update(DateTime.Now);
    }

    #endregion
}
