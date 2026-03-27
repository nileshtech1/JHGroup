import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import Colors from '../../../../Assets/Style/Color';

const useRevenueData = () => {
  const { InvoiceList } = useSelector(state => state.InvoiceList);
  const { sentQuotes } = useSelector(state => state.XeroQuoteSlice);

  const pieData = useMemo(() => {
    if (sentQuotes?.status !== true || !sentQuotes?.xero_sent_quotes?.length) return [];

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const filterInvoicesByMonth = (invoices, month, year) =>
      invoices?.filter(invoice => {
        const date = new Date(invoice.DateString);
        return date.getMonth() === month && date.getFullYear() === year;
      });

    const currentMonthTargetAmount = filterInvoicesByMonth(
      sentQuotes?.xero_sent_quotes,
      currentMonth,
      currentYear
    );

    const quoteLength = currentMonthTargetAmount?.length || 0;

    if (!InvoiceList?.Invoices?.length) return [];

    const currentInvoices = filterInvoicesByMonth(InvoiceList.Invoices, currentMonth, currentYear);
    const authorized = currentInvoices.filter(i => i.Status === 'AUTHORISED' && i.AmountDue > 0).length;
    const paid = currentInvoices.filter(i => i.Status === 'PAID').length;
    const sent = currentInvoices.filter(i => ['DRAFT', 'SUBMITTED'].includes(i.Status)).length;

    return [
      { value: paid, color: Colors.green_color, label: 'Paid' },
      { value: sent + authorized, color: Colors.blue_theme_Color, label: 'Authorized' },
      { value: quoteLength, color: Colors.Neon_Pink_Theme_Color, label: 'Total Sent' }
    ];
  }, [sentQuotes, InvoiceList]);

  const barData = useMemo(() => {
    if (sentQuotes?.status !== true || !InvoiceList?.Invoices?.length) return [];

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const filterInvoicesByMonth = (invoices, month, year) =>
      invoices?.filter(invoice => {
        const date = new Date(invoice.DateString);
        return date.getMonth() === month && date.getFullYear() === year;
      });

    const avgDays = invoices =>
      invoices.length === 0
        ? 0
        : invoices.reduce((acc, inv) => {
            const created = new Date(inv.DateString);
            const due = new Date(inv.DueDateString);
            return acc + (due - created) / (1000 * 60 * 60 * 24);
          }, 0) / invoices.length;

    const total = invoices =>
      invoices.reduce((acc, inv) => acc + parseFloat(inv.Total), 0);

    const sales = invoices =>
      invoices
        .filter(i => i.Status === 'PAID' || i.Status === 'AUTHORISED')
        .reduce((acc, inv) => acc + parseFloat(inv.Total), 0);

    const owing = invoices =>
      invoices
        .filter(i => ['DRAFT', 'SUBMITTED', 'AUTHORISED'].includes(i.Status))
        .reduce((acc, inv) => acc + parseFloat(inv.AmountDue), 0);

    const conversion = invoices => {
      const drafts = invoices.filter(i => ['DRAFT', 'SUBMITTED'].includes(i.Status)).length;
      const converted = invoices.filter(i => i.Status === 'AUTHORISED' && i.AmountPaid > 0).length;
      return drafts > 0 ? (converted / drafts) * 100 : 0;
    };

    const currentInvoices = filterInvoicesByMonth(InvoiceList.Invoices, currentMonth, currentYear);
    const previousInvoices = filterInvoicesByMonth(InvoiceList.Invoices, currentMonth, currentYear - 1);

    return [
      { value: avgDays(previousInvoices), label: 'A', spacing: 2, frontColor: Colors.red_crayola_color },
      { value: avgDays(currentInvoices), label: 'A', spacing: 2, frontColor: Colors.green_color },
      { value: total(previousInvoices), label: 'R', spacing: 2, frontColor: Colors.red_crayola_color },
      { value: total(currentInvoices), label: 'R', spacing: 2, frontColor: Colors.green_color },
      { value: sales(previousInvoices), label: 'S', spacing: 2, frontColor: Colors.red_crayola_color },
      { value: sales(currentInvoices), label: 'S', spacing: 2, frontColor: Colors.green_color },
      { value: conversion(previousInvoices), label: 'C', spacing: 2, frontColor: Colors.red_crayola_color },
      { value: conversion(currentInvoices), label: 'C', spacing: 2, frontColor: Colors.green_color },
      { value: owing(previousInvoices), label: 'A', spacing: 2, frontColor: Colors.red_crayola_color },
      { value: owing(currentInvoices), label: 'A', spacing: 2, frontColor: Colors.green_color }
    ];
  }, [sentQuotes, InvoiceList]);

  return { pieData, barData };
};

export default useRevenueData;
