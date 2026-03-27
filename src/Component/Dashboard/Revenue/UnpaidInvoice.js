import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import Colors from '../../../Assets/Style/Color';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import RevenueUnpaidInvoiceStyle from '../../../utils/Stylesheet/RevenueUnpaidInvoiceStyle';

const UnpaidInvoice = () => {
  const navigation = useNavigation();
  const [unpaidInvoiceList, setUnpaidInvoiceList] = useState([]);
  const {InvoiceList} = useSelector(state => state.InvoiceList);

  useEffect(() => {
    const fetchInvoices = async () => {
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

      const currentMonthInvoices = filterInvoicesByMonth(
        InvoiceList?.Invoices,
        currentMonth,
        currentYear,
      );

      if (InvoiceList.Status === 'OK') {
        const validStatuses = ['AUTHORISED', 'DRAFT', 'SUBMITTED'];
        const unpaidInvoices = currentMonthInvoices
          .filter(
            invoice =>
              validStatuses.includes(invoice.Status) &&
              (invoice.Status !== 'AUTHORISED' || invoice.AmountDue > 0)
          )
          .map(invoice => ({
            ...invoice,
            daysOverdue: calculateDaysOverdue(invoice.DueDateString),
          }));

        setUnpaidInvoiceList(unpaidInvoices);
      }
    };

    fetchInvoices();
  }, [InvoiceList]);

  const calculateDaysOverdue = dueDateString => {
    const currentDate = new Date();
    const dueDate = new Date(dueDateString);
    if (currentDate > dueDate) {
      const diffTime = currentDate - dueDate;
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 0;
  };

  const totalUnpaid = unpaidInvoiceList.length;
  const totalAmount = unpaidInvoiceList.reduce(
    (sum, item) => sum + item.AmountDue,
    0,
  );

  const handleItemPress = item => {
    navigation.navigate('Details', {quote: item});
  };

  const renderHeader = () => (
    <View style={RevenueUnpaidInvoiceStyle.headerRow}>
      <Text style={RevenueUnpaidInvoiceStyle.headerText}>Customer</Text>
      <Text style={RevenueUnpaidInvoiceStyle.headerText}>Invoice</Text>
      <Text style={RevenueUnpaidInvoiceStyle.headerText}>Amount</Text>
      <Text style={RevenueUnpaidInvoiceStyle.headerText}>Overdue</Text>
      <VectorIcon
        icon="MaterialIcons"
        name="arrow-right"
        color={'#00000000'}
        size={30}
      />
    </View>
  );

  return (
    <View style={unpaidInvoiceList.length > 6 ? RevenueUnpaidInvoiceStyle.container : RevenueUnpaidInvoiceStyle.container1}>
      {/* Summary Header */}
      <View style={RevenueUnpaidInvoiceStyle.summaryContainer}>
        <View style={RevenueUnpaidInvoiceStyle.summaryItem}>
          <Text style={RevenueUnpaidInvoiceStyle.summaryLabel}>Total Unpaid</Text>
          <Text style={RevenueUnpaidInvoiceStyle.summaryValue}>{totalUnpaid}</Text>
        </View>
        <View style={RevenueUnpaidInvoiceStyle.summaryItem}>
          <Text style={RevenueUnpaidInvoiceStyle.summaryLabel}>Total Amount</Text>
          <Text style={RevenueUnpaidInvoiceStyle.summaryValue}>$ {totalAmount?.toFixed(2)}</Text>
        </View>
      </View>

      {/* List Header */}
      {renderHeader()}

      {/* List of Invoices */}
      {unpaidInvoiceList.length > 0 ? (
        <ScrollView nestedScrollEnabled={true} contentContainerStyle={RevenueUnpaidInvoiceStyle.listContainer}>
          {unpaidInvoiceList?.reverse()?.map((item, index) => (
            <TouchableOpacity
              key={index.toString()}
              style={RevenueUnpaidInvoiceStyle.row}
              onPress={() => handleItemPress(item)}
            >
              <Text style={RevenueUnpaidInvoiceStyle.cell}>{item?.Contact?.Name}</Text>
              <Text style={RevenueUnpaidInvoiceStyle.cell}>{item?.InvoiceNumber}</Text>
              <Text style={RevenueUnpaidInvoiceStyle.cell}>${item?.Total}</Text>
              <Text style={RevenueUnpaidInvoiceStyle.cell}>{item.daysOverdue} days</Text>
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
        <View style={RevenueUnpaidInvoiceStyle.noDataContainer}>
          <Text style={RevenueUnpaidInvoiceStyle.noDataText}>No data</Text>
        </View>
      )}
    </View>
  );
};

export default UnpaidInvoice;
