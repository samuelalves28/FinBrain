using System;
using System.Collections.Generic;
using System.Text;

namespace Domain.Entities.Financial;

public class InstallmentModel : BaseModel
{
    #region Builders

    public InstallmentModel()
    {
    }

    public InstallmentModel(TransactionModel transaction, int number, decimal amount, DateTime dueDate, bool isPaid)
    {
        TransactionId = transaction.Id;
        Number = number;
        Amount = amount;
        DueDate = dueDate;
        IsPaid = isPaid;
    }

    #endregion

    #region Properties

    public int TransactionId { get; private set; }

    public int Number { get; private set; }

    public decimal Amount { get; private set; }

    public DateTime DueDate { get; private set; }

    public bool IsPaid { get; private set; }

    #endregion

    #region Publics Methods
    public void Update(int number, decimal amount, DateTime dueDate, bool isPaid)
    {
        Number = number;
        Amount = amount;
        DueDate = dueDate;
        IsPaid = isPaid;
        base.Update(DateTime.Now);
    }

    #endregion
}
