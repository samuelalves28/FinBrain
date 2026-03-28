using System.ComponentModel;

namespace Domain.Enums;

public enum TransactionEnum
{
    [Description("Renda")]
    Income = 1,

    [Description("Despesa")]
    Expense = 2
}
