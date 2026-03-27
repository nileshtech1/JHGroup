import { useEffect, useState } from 'react';
import Colors from '../../../../Assets/Style/Color';

const useRevenueData = (InvoiceList, sentQuotes) => {
  const [pieData, setPieData] = useState([]);
  const [target, setTarget] = useState(0);
  const [booked, setBooked] = useState(0);
  const [actual, setActual] = useState(0);
  const [sentQuoteLength, setSentQuoteLength] = useState(0);
  const [percentage, setPercentage] = useState({
    targetAmount: 0,
    bookedPercentage: 0,
    paidPercentage: 0,
  });

  useEffect(() => {
    if (sentQuotes?.status === true && sentQuotes?.xero_sent_quotes?.length > 0) {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();
      
      const filterInvoicesByMonth = (invoices, month, year) => {
        return invoices?.filter(invoice => {
          const invoiceDate = new Date(invoice.DateString);
          return (
            invoiceDate.getMonth() === month &&
            invoiceDate.getFullYear() === year
          );
        });
      };

      const currentMonthTargetAmount = filterInvoicesByMonth(
        sentQuotes?.xero_sent_quotes,
        currentMonth,
        currentYear,
      );
      const quoteLength = currentMonthTargetAmount?.length;
      setSentQuoteLength(quoteLength);

      const targetAmount = currentMonthTargetAmount?.reduce(
        (sum, item) => sum + item.Total,
        0,
      );
      setTarget(targetAmount);
    }
  }, [sentQuotes]);

  useEffect(() => {
    if (InvoiceList && InvoiceList?.Invoices?.length > 0) {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();
      const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear;

      const filterInvoicesByMonth = (invoices, month, year) => {
        return invoices?.filter(invoice => {
          const invoiceDate = new Date(invoice.DateString);
          return (
            invoiceDate.getMonth() === month &&
            invoiceDate.getFullYear() === year
          );
        });
      };

      const currentMonthInvoices = filterInvoicesByMonth(
        InvoiceList?.Invoices,
        currentMonth,
        currentYear,
      );
      const previousMonthInvoices = filterInvoicesByMonth(
        InvoiceList?.Invoices,
        previousMonth,
        previousYear,
      );

      const paidInvoicesCurrentMonth = currentMonthInvoices.filter(invoice => invoice.Status === 'PAID');
      const authorizedInvoicesCurrentMonth = currentMonthInvoices?.filter(
        invoice => invoice.Status === 'AUTHORISED' && invoice.AmountDue > 0,
      );
      const draftOrSubmittedInvoicesCurrentMonth = currentMonthInvoices?.filter(
        invoice => invoice.Status === 'DRAFT' || invoice.Status === 'SUBMITTED',
      );

      const totalPaidCurrentMonth = paidInvoicesCurrentMonth?.length;
      const quoteSent = sentQuoteLength;
      const totalAuthorizedCurrentMonth = authorizedInvoicesCurrentMonth?.length;
      const totalSentCurrentMonth = draftOrSubmittedInvoicesCurrentMonth?.length;

      const bookedRevenue1 = draftOrSubmittedInvoicesCurrentMonth?.reduce(
        (sum, item) => sum + item.AmountDue,
        0,
      );
      const bookedRevenue2 = authorizedInvoicesCurrentMonth?.reduce(
        (sum, item) => sum + item.AmountDue,
        0,
      );
      const bookedRevenue = bookedRevenue1 + bookedRevenue2; 
      setBooked(bookedRevenue);

      const paidRevenue = paidInvoicesCurrentMonth?.reduce(
        (sum, item) => sum + item.AmountPaid,
        0,
      );
      setActual(paidRevenue);

      setPieData([
        {
          value: totalPaidCurrentMonth,
          color: Colors.green_color,
          label: 'Paid',
        },
        {
          value: totalAuthorizedCurrentMonth + totalSentCurrentMonth,
          color: Colors.blue_theme_Color,
          label: 'Authorized',
        },
        {
          value: quoteSent,
          color: Colors.Neon_Pink_Theme_Color,
          label: 'Total Sent',
        },
      ]);
    }
  }, [InvoiceList, sentQuoteLength]);

  useEffect(() => {
    calculatePercentages(booked, actual, target);
  }, [booked, actual, target]);

  const calculatePercentages = (booked, actual, target) => {
    const bookedPercentage = target > 0 ? Math.round((booked / target) * 100) : 0;
    const paidPercentage = target > 0 ? Number(((actual / target) * 100).toFixed(1)) : 0;
  
    setPercentage({
      targetAmount: target,
      bookedPercentage,
      paidPercentage,
    });
  };

  return { pieData, target, booked, actual, percentage };
};

export default useRevenueData;