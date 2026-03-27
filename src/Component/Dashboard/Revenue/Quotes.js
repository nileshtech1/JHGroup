import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../../Assets/Style/Color';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import { useSelector } from 'react-redux';
import RevenueQuoteStyle from '../../../utils/Stylesheet/RevenueQuoteStyle';
import moment from 'moment';

const Quotes = () => {
  const navigation = useNavigation();
  const [unpaidInvoiceList, setUnpaidInvoiceList] = useState([]);
  const { InvoiceList } = useSelector(state => state.InvoiceList);
  const { sentQuotes } = useSelector(state => state.XeroQuoteSlice);
  const [target, setTarget] = useState(0);

  const calculateDaysOverdue = dueDateString => {
    const dueDate = new Date(dueDateString);
    const today = new Date();
    const timeDiff = today - dueDate;
    return Math.floor(timeDiff / (1000 * 3600 * 24));
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      if (InvoiceList.Status === 'OK') {
        const unpaidInvoices = InvoiceList?.Invoices?.filter(
          invoice =>
            (invoice.Status === 'DRAFT' || invoice.Status === 'SUBMITTED') &&
            invoice.AmountDue > 0,
        ).map(invoice => ({
          ...invoice,
          daysOverdue: calculateDaysOverdue(invoice.DueDateString),
        }));

        setUnpaidInvoiceList(unpaidInvoices);
      }
    };

    fetchInvoices();
  }, [InvoiceList]);

  useEffect(() => {
    if (
      sentQuotes?.status === true &&
      sentQuotes?.xero_sent_quotes?.length > 0
    ) {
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

      const unpaidInvoices = currentMonthTargetAmount
        ?.filter(
          invoice =>
            (invoice.Status === 'DRAFT' ||
              invoice.Status === 'SENT' ||
              invoice.Status === 'ACCEPTED') &&
            invoice.Total > 0,
        )
        .map(invoice => ({
          ...invoice,
          daysOverdue: calculateDaysOverdue(invoice.DateString),
        }));

      setUnpaidInvoiceList(unpaidInvoices);

      const targetAmount = currentMonthTargetAmount?.reduce(
        (sum, item) => sum + item.Total,
        0,
      );
      setTarget(targetAmount);
    }
  }, [sentQuotes]);

  const totalUnpaid = unpaidInvoiceList.length;
  const totalAmount = unpaidInvoiceList.reduce(
    (sum, item) => sum + item.Total,
    0,
  );

  const handleItemPress = item => {
    navigation.navigate('XeroQuoteDetails', { quote: item });
  };

  const renderHeader = () => (
    <View style={RevenueQuoteStyle.headerRow}>
      <Text style={RevenueQuoteStyle.headerText}>Customer</Text>
      <Text style={RevenueQuoteStyle.headerText}>Invoice</Text>
      <Text style={RevenueQuoteStyle.headerText}>Amount</Text>
      <Text style={RevenueQuoteStyle.headerText}>Date</Text>
      <VectorIcon
        icon="MaterialIcons"
        name="arrow-right"
        color={'#00000000'}
        size={30}
      />
    </View>
  );

  return (
    <View
      style={
        unpaidInvoiceList.length > 6
          ? RevenueQuoteStyle.container
          : RevenueQuoteStyle.container1
      }
    >
      {/* Summary Section */}
      <View style={RevenueQuoteStyle.summaryContainer}>
        <View style={RevenueQuoteStyle.summaryItem}>
          <Text style={RevenueQuoteStyle.summaryLabel}>Total Sent</Text>
          <Text style={RevenueQuoteStyle.summaryValue}>{totalUnpaid}</Text>
        </View>
        <View style={RevenueQuoteStyle.summaryItem}>
          <Text style={RevenueQuoteStyle.summaryLabel}>Total Amount</Text>
          <Text style={RevenueQuoteStyle.summaryValue}>
            $ {totalAmount.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Table Header */}
      {renderHeader()}

      {/* List of Invoices */}
      {unpaidInvoiceList.length > 0 ? (
        <ScrollView
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={RevenueQuoteStyle.listContainer}
        >
          {unpaidInvoiceList?.reverse()?.map((item, index) => (
            <TouchableOpacity
              key={index.toString()}
              style={RevenueQuoteStyle.row}
              onPress={() => handleItemPress(item)}
            >
              <Text style={RevenueQuoteStyle.cell}>{item?.Contact?.Name}</Text>
              <Text style={RevenueQuoteStyle.cell}>{item?.QuoteNumber}</Text>
              <Text style={RevenueQuoteStyle.cell}>${item?.Total}</Text>
              <Text style={RevenueQuoteStyle.cell}>
                {moment(item?.DateString).format('DD MMM YYYY')}
              </Text>
              <VectorIcon
                icon="MaterialIcons"
                name="arrow-right"
                color={Colors.theme_background_dark}
                size={30}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={RevenueQuoteStyle.noDataContainer}>
          <Text style={RevenueQuoteStyle.noDataText}>No data</Text>
        </View>
      )}
    </View>
  );
};

export default Quotes;
