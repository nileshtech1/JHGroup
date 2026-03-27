import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import WebView from 'react-native-webview';
import moment from 'moment';
import {Canvas, Rect, LinearGradient, Circle, vec} from '@shopify/react-native-skia';

import Header from '../../../ReusableComponent/Header';

import {useDispatch, useSelector} from 'react-redux';
import {GetInvoicePdfUrl} from '../../../Redux/API/GetInvoiceApi';

import RevenueQuoteDetailStyle from '../../../utils/Stylesheet/RevenueQuoteDetailStyle';

import {IMAGE_BASE_URL} from '../../../Redux/NWConfig';

const XeroQuoteDetails = ({route}) => {
  const {LoginData} = useSelector(state => state.Login);
  const {QuotationList} = useSelector(state => state.QuotationList);

  const [downloadPdf, setDownloadPdf] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');

  const dispatch = useDispatch();
  const {quote} = route.params;
  const {width} = useWindowDimensions();

  useEffect(() => {
    if (QuotationList?.Quotation?.length > 0) {
      const foundQuote = QuotationList.Quotation.find(
        q => q.quotation_no === quote?.QuoteID,
      );
      setDownloadPdf(foundQuote);
    } else {
      setDownloadPdf(null);
    }
  }, [QuotationList, quote]);

  useEffect(() => {
    if (quote?.InvoiceID && LoginData?.token && LoginData?.user?.id) {
      const token1 = LoginData.token;
      const id = quote.InvoiceID;
      const franchiseid = {
        franchise_id: LoginData.user.id,
      };

      dispatch(GetInvoicePdfUrl({token1, id, franchiseid}));
    }
  }, [quote, LoginData, dispatch]);

  const handleDownloadPress = () => {
    const rawPath = downloadPdf?.pdf_path;
    if (!rawPath) {
      // console.log('No PDF path available for download.');
      return;
    }

    const fileName = rawPath.split('/').pop();
    const finalUrl = `${IMAGE_BASE_URL}storage/${fileName}`;

    setPdfUrl(finalUrl);
    setShowModal(true);

    setTimeout(() => {
      setShowModal(false);
    }, 2000);
  };

  return (
    <View style={RevenueQuoteDetailStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Revenue" />
      <ScrollView
        style={RevenueQuoteDetailStyle.contentContainer}
        contentContainerStyle={RevenueQuoteDetailStyle.contentInner}>
        <View style={RevenueQuoteDetailStyle.hero}>
          <Canvas style={RevenueQuoteDetailStyle.heroCanvas}>
            <Rect x={0} y={0} width={width} height={150}>
              <LinearGradient
                start={vec(0, 0)}
                end={vec(width, 150)}
                colors={['#0f172a', '#111827', '#0b0f1a']}
              />
            </Rect>
            <Circle cx={width * 0.2} cy={40} r={50} color="rgba(59,130,246,0.18)" />
            <Circle cx={width * 0.85} cy={90} r={70} color="rgba(34,197,94,0.12)" />
          </Canvas>
          <View style={RevenueQuoteDetailStyle.heroContent}>
            <Text style={RevenueQuoteDetailStyle.title}>Quote Details</Text>
            <Text style={RevenueQuoteDetailStyle.subtitle}>
              {quote?.QuoteNumber || 'N/A'}
            </Text>
            <View style={RevenueQuoteDetailStyle.metaRow}>
              <Text style={RevenueQuoteDetailStyle.metaText}>
                {moment(quote?.DateString).isValid()
                  ? moment(quote.DateString).format('DD MMM YYYY')
                  : 'N/A'}
              </Text>
              <View style={RevenueQuoteDetailStyle.metaDot} />
              <Text style={RevenueQuoteDetailStyle.metaText}>
                Expires{' '}
                {moment(quote?.ExpiryDateString).isValid()
                  ? moment(quote.ExpiryDateString).format('DD MMM YYYY')
                  : 'N/A'}
              </Text>
            </View>
            {quote?.Status ? (
              <View
                style={[
                  RevenueQuoteDetailStyle.statusPill,
                  {
                    backgroundColor:
                      quote?.Status?.toLowerCase() === 'accepted'
                        ? '#2e7d32'
                        : quote?.Status?.toLowerCase() === 'draft'
                        ? '#5f6368'
                        : quote?.Status?.toLowerCase() === 'sent'
                        ? '#c2a200'
                        : '#b00020',
                  },
                ]}>
                <Text style={RevenueQuoteDetailStyle.statusText}>
                  {quote?.Status}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={RevenueQuoteDetailStyle.amountRow}>
          <View style={RevenueQuoteDetailStyle.amountCard}>
            <Text style={RevenueQuoteDetailStyle.amountLabel}>Subtotal</Text>
            <Text style={RevenueQuoteDetailStyle.amountValue}>
              ${(quote?.SubTotal || 0).toFixed(2)}
            </Text>
          </View>
          <View style={RevenueQuoteDetailStyle.amountCard}>
            <Text style={RevenueQuoteDetailStyle.amountLabel}>Tax</Text>
            <Text style={RevenueQuoteDetailStyle.amountValue}>
              ${(quote?.TotalTax || 0).toFixed(2)}
            </Text>
          </View>
          <View style={RevenueQuoteDetailStyle.amountCard}>
            <Text style={RevenueQuoteDetailStyle.amountLabel}>Total</Text>
            <Text style={RevenueQuoteDetailStyle.amountValue}>
              ${(quote?.Total || 0).toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={RevenueQuoteDetailStyle.section}>
          <Text style={RevenueQuoteDetailStyle.sectionTitle}>Customer</Text>
          <View style={RevenueQuoteDetailStyle.infoCard}>
            <View style={RevenueQuoteDetailStyle.infoRow}>
              <Text style={RevenueQuoteDetailStyle.infoLabel}>
                Customer Name
              </Text>
              <Text style={RevenueQuoteDetailStyle.infoValue}>
                {quote?.Contact?.Name || 'N/A'}
              </Text>
            </View>
            <View style={RevenueQuoteDetailStyle.infoRow}>
              <Text style={RevenueQuoteDetailStyle.infoLabel}>
                Customer Email
              </Text>
              <Text style={RevenueQuoteDetailStyle.infoValue}>
                {quote?.Contact?.EmailAddress || 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        {quote?.daysOverdue > 0 && (
          <View style={RevenueQuoteDetailStyle.section}>
            <Text style={RevenueQuoteDetailStyle.sectionTitle}>Alerts</Text>
            <View style={RevenueQuoteDetailStyle.infoCard}>
              <View style={RevenueQuoteDetailStyle.infoRow}>
                <Text style={RevenueQuoteDetailStyle.infoLabel}>
                  Days Overdue
                </Text>
                <Text style={RevenueQuoteDetailStyle.infoValue}>
                  {quote.daysOverdue}
                </Text>
              </View>
            </View>
          </View>
        )}

        {downloadPdf?.pdf_path && (
          <TouchableOpacity
            onPress={handleDownloadPress}
            style={RevenueQuoteDetailStyle.downloadButton}>
            <Text style={RevenueQuoteDetailStyle.downloadButtonText}>
              Download PDF
            </Text>
          </TouchableOpacity>
        )}
        <Modal
          visible={showModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowModal(false)}>
          <View style={RevenueQuoteDetailStyle.modalBackground}>
            <View style={RevenueQuoteDetailStyle.modalContentView}>
              <Text style={RevenueQuoteDetailStyle.modalText}>
                Downloading...
              </Text>
              {pdfUrl !== '' && (
                <WebView
                  source={{uri: pdfUrl}}
                  style={RevenueQuoteDetailStyle.hiddenWebView}
                  originWhitelist={['*']}
                  javaScriptEnabled
                  domStorageEnabled
                />
              )}
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
};

export default XeroQuoteDetails;
