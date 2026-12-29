using System;
using System.Collections.Generic;
using System.Text;

namespace eListam.Domain.Constants
{
    public enum PaymentMethod
    {
        Cash,
        ECash,
        PayLater
    }

    public static class PaymentMethodExtensions
    {
        public static string GetPaymentMethod(this PaymentMethod method)
        {
            return method switch
            {
                PaymentMethod.Cash => "Cash",
                PaymentMethod.ECash => "eCash",
                PaymentMethod.PayLater => "PayLater",
                _ => throw new ArgumentOutOfRangeException(nameof(method))
            };

        }
    }
}
