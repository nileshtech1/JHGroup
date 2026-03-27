import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Header from '../../../ReusableComponent/Header';
import {useDispatch, useSelector} from 'react-redux';
import {GetInvoicePdfUrl} from '../../../Redux/API/GetInvoiceApi';
import {useNavigation} from '@react-navigation/native';
import RevenueQuoteDetailStyle from '../../../utils/Stylesheet/RevenueQuoteDetailStyle';
import {ActivityIndicator} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const QuoteDetails = ({route}) => {
  const {LoginData} = useSelector(state => state.Login);
  const {PdfInvoiceList} = useSelector(state => state.InvoiceList);
  const {quote} = route.params;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  // API call to send Invoice ID
  useEffect(() => {
    if (quote && quote.InvoiceID) {
      const token1 = LoginData.token;
      const id = quote.InvoiceID;

      const sendInvoiceIdToApi = async () => {
        const franchiseid = {
          franchise_id: LoginData?.user?.id,
        };
        try {
          dispatch(GetInvoicePdfUrl({token1, id, franchiseid}));
        } catch (error) {
          console.error('API error:', error);
        }
      };

      sendInvoiceIdToApi();
    }
  }, [quote]);

  const handleViewInvoice = PdfInvoiceList => {
    if (PdfInvoiceList && PdfInvoiceList?.OnlineInvoices) {
      const url = PdfInvoiceList?.OnlineInvoices?.[0]?.OnlineInvoiceUrl;

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigation.navigate('ViewInvoice', {url});
      }, 4000);
    }
  };

  return (
    <View style={RevenueQuoteDetailStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Revenue" />
      <View style={RevenueQuoteDetailStyle.contentContainer}>
        <Text style={RevenueQuoteDetailStyle.title}>Details</Text>
        <View style={RevenueQuoteDetailStyle.table}>
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>Customer Name</Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.Contact?.Name}
            </Text>
          </View>
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>Invoice Type</Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>{quote?.Type}</Text>
          </View>
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>
              Invoice Number
            </Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.InvoiceNumber}
            </Text>
          </View>
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>Reference</Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.Reference}
            </Text>
          </View>
          {quote?.Status !== 'PAID' && (
            <View style={RevenueQuoteDetailStyle.row}>
              <Text style={RevenueQuoteDetailStyle.cellLabel}>Amount Due</Text>
              <Text style={RevenueQuoteDetailStyle.cellValue}>
                {quote?.Total}
              </Text>
            </View>
          )}
          {quote?.AmountPaid > 0 && (
            <View style={RevenueQuoteDetailStyle.row}>
              <Text style={RevenueQuoteDetailStyle.cellLabel}>Amount Paid</Text>
              <Text style={RevenueQuoteDetailStyle.cellValue}>
                {quote?.AmountPaid}
              </Text>
            </View>
          )}
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>Total Tax</Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.TotalTax}
            </Text>
          </View>
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>
              Sent To Contact
            </Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.SentToContact ? 'SENT' : 'NOT SENT'}
            </Text>
          </View>
          {quote?.Status !== 'PAID' && (
            <View style={RevenueQuoteDetailStyle.row}>
              <Text style={RevenueQuoteDetailStyle.cellLabel}>
                Days Overdue
              </Text>
              <Text style={RevenueQuoteDetailStyle.cellValue}>
                {quote?.daysOverdue} days
              </Text>
            </View>
          )}
          {quote?.Status !== 'PAID' && (
            <View style={RevenueQuoteDetailStyle.row}>
              <Text style={RevenueQuoteDetailStyle.cellLabel}>Due Date</Text>
              <Text style={RevenueQuoteDetailStyle.cellValue}>
                {quote?.DueDateString ? quote.DueDateString.split('T')[0] : ''}
              </Text>
            </View>
          )}
          <View style={RevenueQuoteDetailStyle.row}>
            <Text style={RevenueQuoteDetailStyle.cellLabel}>Status</Text>
            <Text style={RevenueQuoteDetailStyle.cellValue}>
              {quote?.Status}
            </Text>
          </View>
        </View>

        {/* Add a button to view the invoice */}
        {/* {quote?.Status === "AUTHORISED" && (
          <TouchableOpacity
            style={RevenueQuoteDetailStyle.viewInvoiceButton}
            onPress={() => handleViewInvoice(PdfInvoiceList?.OnlineInvoices[0]?.OnlineInvoiceUrl)}
          >
            <Text style={RevenueQuoteDetailStyle.viewInvoiceButtonText}>View Invoice</Text>
          </TouchableOpacity>
        )} */}

        <TouchableOpacity
          style={RevenueQuoteDetailStyle.viewInvoiceButton}
          onPress={() => handleViewInvoice(PdfInvoiceList)}>
          <Text style={RevenueQuoteDetailStyle.viewInvoiceButtonText}>
            View Invoice
          </Text>
        </TouchableOpacity>
      </View>
      {loading && (
        <View style={RevenueQuoteDetailStyle.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.blue_theme_Color} />
          <Text style={RevenueQuoteDetailStyle.loaderText}>
            Fetching invoice, hang tight...
          </Text>
        </View>
      )}
    </View>
  );
};

export default QuoteDetails;
