import React, {useEffect, useState} from 'react';
import {FlashList} from '@shopify/flash-list';
import {
  Text,
  View,
  Image, 
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import {
  IMAGE_BASE_URL,
  quote_image_path,
  swms_image_path,
} from '../../../Redux/NWConfig';
import Colors from '../../../Assets/Style/Color';
import Header from '../../../ReusableComponent/Header';
import {placeHolderImage} from '../../../Assets/Images';
import QuoteViewStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/QuoteQuoteViewStyle';
import {useNavigation} from '@react-navigation/native';
import {WebView} from 'react-native-webview';
import {useSelector} from 'react-redux';
import {Button} from 'react-native-paper';

const QuoteView = ({route}) => {
  const [largeImage, setLargeImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');
  const {selectedQuote} = route.params;
  const navigation = useNavigation();
  const {InvoiceList} = useSelector(state => state.InvoiceList);

  useEffect(() => {
    const loadLargeImage = async () => {
      if (selectedQuote?.id) {
        const img = selectedQuote?.image[0]?.path;
        const imgUrl = quote_image_path + img;
        setLargeImage(imgUrl);
      }
    };
    loadLargeImage();
  }, [selectedQuote]);

  const handleImageTap = imageUrl => {
    setLargeImage(imageUrl);
    setShowModal1(true);
  };

  const formatDate = date => {
    const newDate = new Date(date);
    return newDate.toLocaleDateString();
  };

  const capitalizeFirstLetter = str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handleSchedulePress = () => {
    navigation.navigate('Schedule', {customer: selectedQuote});
  };

  const handleDownloadPress = () => {
    const rawPath = selectedQuote?.pdf_path;
    if (!rawPath) {
      console.log('No PDF path available');
      return;
    }
    const fileName = rawPath.split('/').pop();
    const finalUrl = `${IMAGE_BASE_URL}storage/${fileName}`;
    setPdfUrl(finalUrl);
    setShowModal(true);

    // Automatically close after 2 seconds
    setTimeout(() => {
      setShowModal(false);
    }, 2000);
  };

  const renderJobPrice = jobList => {
    return jobList.map((job, index) => (
      <View
        style={[
          QuoteViewStyle.cardRow,
          index !== jobList.length - 1 ? QuoteViewStyle.rowDivider : null,
        ]}
        key={index}>
        {index === 0 && (
          <>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Job</Text>
              <Text style={QuoteViewStyle.cardValue1}>{job.job}</Text>
            </View>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Price</Text>
              <Text style={QuoteViewStyle.cardValue1}>{`${job.price} $`}</Text>
            </View>
          </>
        )}
        {index !== 0 && (
          <View style={QuoteViewStyle.cardItem}>
            <Text style={QuoteViewStyle.cardValue1}>{job.job}</Text>
          </View>
        )}
        {index !== 0 && (
          <View style={QuoteViewStyle.cardItem}>
            <Text style={QuoteViewStyle.cardValue1}>{`${job.price} $`}</Text>
          </View>
        )}
      </View>
    ));
  };

  const renderSWMS = swmsList => {
    return swmsList.map((swms, index) => (
      <View key={index} style={QuoteViewStyle.cardBox}>
        <View style={QuoteViewStyle.cardRow}>
          <View style={QuoteViewStyle.cardItem1}>
            <Text style={QuoteViewStyle.cardLabel}>Hazard</Text>
            <Text style={QuoteViewStyle.cardValue1}>{swms.hazard}</Text>
          </View>
          <View style={QuoteViewStyle.cardItem1}>
            <Text style={QuoteViewStyle.cardLabel}>Risk Level</Text>
            <Text style={QuoteViewStyle.cardValue1}>{swms.risk_level}</Text>
          </View>
          <View style={QuoteViewStyle.cardItem1}>
            <Text style={QuoteViewStyle.cardLabel}>Image</Text>
            <Image
              source={{uri: swms_image_path + swms.image}}
              style={QuoteViewStyle.swmsImage}
            />
          </View>
        </View>
      </View>
    ));
  };

  return (
    <View style={QuoteViewStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Quotes" />
      <ScrollView
        style={QuoteViewStyle.content}
        contentContainerStyle={QuoteViewStyle.contentContainer}>
        <View style={QuoteViewStyle.titleRow}>
          <Text style={QuoteViewStyle.title}>Quote Details</Text>
          {selectedQuote?.status ? (
            <View
              style={[
                QuoteViewStyle.statusPill,
                {
                  backgroundColor:
                    selectedQuote?.status?.toLowerCase() === 'accepted'
                      ? Colors.green_color
                      : selectedQuote?.status?.toLowerCase() === 'draft'
                      ? Colors.gray_text_color
                      : selectedQuote?.status?.toLowerCase() === 'sent'
                      ? Colors.banana_Yellow_color
                      : Colors.pink_theme_color,
                },
              ]}>
              <Text style={QuoteViewStyle.statusText}>
                {capitalizeFirstLetter(selectedQuote?.status)}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={QuoteViewStyle.sectionCard}>
          <Text style={QuoteViewStyle.sectionTitle}>Photos</Text>
          {largeImage ? (
            <TouchableOpacity onPress={() => setShowModal1(true)}>
              <View style={QuoteViewStyle.imgContainer}>
                <Image source={{uri: largeImage}} style={QuoteViewStyle.img} />
              </View>
            </TouchableOpacity>
          ) : (
            <View style={QuoteViewStyle.imgContainer}>
              <Image source={placeHolderImage} style={QuoteViewStyle.img} />
            </View>
          )}

          <FlashList
            data={selectedQuote?.image || []}
            horizontal={true}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => handleImageTap(quote_image_path + item.path)}>
                <Image
                  source={{uri: quote_image_path + item.path}}
                  style={QuoteViewStyle.smallImage}
                />
              </TouchableOpacity>
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={QuoteViewStyle.smallImageContainer}
          />
        </View>
        <View style={QuoteViewStyle.sectionDivider} />

        <View style={QuoteViewStyle.sectionCard}>
          <Text style={QuoteViewStyle.sectionTitle}>Quote Info</Text>
          <View style={QuoteViewStyle.quoteItem}>
            <Text style={QuoteViewStyle.quoteLabel}>Quotation No</Text>
            <Text style={QuoteViewStyle.quotevalue}>
              {selectedQuote?.quotation_serial_no || 'N/A'}
            </Text>
          </View>
          <View style={QuoteViewStyle.cardRow}>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Customer</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.customer_name}
              </Text>
            </View>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Status</Text>
              <Text
                style={[
                  QuoteViewStyle.cardValue1,
                  {
                    color:
                      selectedQuote?.status?.toLowerCase() === 'accepted'
                        ? Colors.green_color
                        : selectedQuote?.status?.toLowerCase() === 'draft'
                        ? Colors.gray_text_color
                        : selectedQuote?.status?.toLowerCase() === 'sent'
                        ? Colors.banana_Yellow_color
                        : Colors.pink_theme_color,
                  },
                ]}>
                {selectedQuote?.status}
              </Text>
            </View>
          </View>
        </View>
        <View style={QuoteViewStyle.sectionDivider} />

        {/* Job & Price Section */}
        {selectedQuote?.category_type === 'commercial' &&
        selectedQuote?.commercial_job ? (
          <View style={QuoteViewStyle.sectionCard}>
            <Text style={QuoteViewStyle.sectionTitle}>Jobs & Pricing</Text>
            {renderJobPrice(selectedQuote.commercial_job)}
          </View>
        ) : selectedQuote?.category_type === 'residential' &&
          selectedQuote?.residential_job ? (
          <View style={QuoteViewStyle.sectionCard}>
            <Text style={QuoteViewStyle.sectionTitle}>Jobs & Pricing</Text>
            {renderJobPrice(selectedQuote.residential_job)}
          </View>
        ) : selectedQuote?.category_type === 'storefront' &&
          selectedQuote?.storefront_job ? (
          <View style={QuoteViewStyle.sectionCard}>
            <Text style={QuoteViewStyle.sectionTitle}>Jobs & Pricing</Text>
            {renderJobPrice(selectedQuote.storefront_job)}
          </View>
        ) : null}
        <View style={QuoteViewStyle.sectionDivider} />

        {selectedQuote.category_type === 'storefront' && (
          <View style={QuoteViewStyle.sectionCard}>
            <Text style={QuoteViewStyle.sectionTitle}>Storefront Details</Text>
            <View style={QuoteViewStyle.cardRow}>
              <View style={QuoteViewStyle.cardItem}>
                <Text style={QuoteViewStyle.cardLabel}>
                  Trading Hours Start
                </Text>
                <Text style={QuoteViewStyle.cardValue1}>
                  {selectedQuote?.trading_hours_start}
                </Text>
              </View>
              <View style={QuoteViewStyle.cardItem}>
                <Text style={QuoteViewStyle.cardLabel}>Trading Hours End</Text>
                <Text style={QuoteViewStyle.cardValue1}>
                  {selectedQuote?.trading_hours_end}
                </Text>
              </View>
            </View>
            <View style={QuoteViewStyle.cardRow}>
              <View style={QuoteViewStyle.cardItem}>
                <Text style={QuoteViewStyle.cardLabel}>Time Note Before</Text>
                <Text style={QuoteViewStyle.cardValue1}>
                  {selectedQuote?.time_note_before}
                </Text>
              </View>
              <View style={QuoteViewStyle.cardItem}>
                <Text style={QuoteViewStyle.cardLabel}>Time Note After</Text>
                <Text style={QuoteViewStyle.cardValue1}>
                  {selectedQuote?.time_note_after}
                </Text>
              </View>
            </View>
          </View>
        )}
        {selectedQuote.category_type === 'storefront' && (
          <View style={QuoteViewStyle.sectionDivider} />
        )}

        <View style={QuoteViewStyle.sectionCard}>
          <Text style={QuoteViewStyle.sectionTitle}>Customer Details</Text>
          <View style={QuoteViewStyle.cardRow}>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Category</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {capitalizeFirstLetter(selectedQuote?.category_type)}
              </Text>
            </View>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Phone</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.customer_phone}
              </Text>
            </View>
          </View>
          <View style={QuoteViewStyle.cardRow}>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Address</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.category_address}
              </Text>
            </View>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Email</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.customer_email}
              </Text>
            </View>
          </View>
        </View>
        <View style={QuoteViewStyle.sectionDivider} />
        <View style={QuoteViewStyle.sectionCard}>
          <Text style={QuoteViewStyle.sectionTitle}>Timeline</Text>
          <View style={QuoteViewStyle.cardRow}>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Date Created</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.created_at
                  ? formatDate(selectedQuote.created_at)
                  : 'N/A'}
              </Text>
            </View>
            <View style={QuoteViewStyle.cardItem}>
              <Text style={QuoteViewStyle.cardLabel}>Date Updated</Text>
              <Text style={QuoteViewStyle.cardValue1}>
                {selectedQuote?.updated_at
                  ? formatDate(selectedQuote.updated_at)
                  : 'N/A'}
              </Text>
            </View>
          </View>
        </View>
        <View style={QuoteViewStyle.sectionDivider} />

        {selectedQuote?.category_type === 'commercial' &&
          selectedQuote?.swms && (
            <View style={QuoteViewStyle.sectionCard}>
              <Text style={QuoteViewStyle.sectionTitle}>
                SWMS (Safety Work Method Statements)
              </Text>
              {renderSWMS(selectedQuote.swms)}
            </View>
          )}
        {selectedQuote?.category_type === 'commercial' &&
          selectedQuote?.swms && <View style={QuoteViewStyle.sectionDivider} />}

        <View style={QuoteViewStyle.sectionCard}>
          <Text style={QuoteViewStyle.sectionTitle}>Notes</Text>
          <Text
            style={
              selectedQuote?.notes
                ? QuoteViewStyle.cardValue1
                : QuoteViewStyle.notvalue
            }>
            {selectedQuote?.notes ? selectedQuote?.notes : 'No Notes Available'}
          </Text>
        </View>

        <View style={QuoteViewStyle.actionsSection}>
          {selectedQuote?.pdf_path && selectedQuote?.pdf_path !== '' && (
            <TouchableOpacity
              onPress={handleDownloadPress}
              style={QuoteViewStyle.downloadButton}>
              <Text style={QuoteViewStyle.downloadButtonText}>
                Download PDF
              </Text>
            </TouchableOpacity>
          )}
          {InvoiceList?.Invoices?.some(
            invoice =>
              invoice?.Reference === selectedQuote?.quotation_serial_no ||
              invoice?.Reference === selectedQuote?.quotation_no,
          ) ? (
            <Button
              style={QuoteViewStyle.invoicedButton}
              mode="text"
              icon="lock"
              textColor="#ffffff">
              <Text style={QuoteViewStyle.scheduleButtonText}>Invoiced</Text>
            </Button>
          ) : (
            !['declined', 'deleted'].includes(
              selectedQuote?.status?.toLowerCase(),
            ) && (
              <TouchableOpacity
                onPress={handleSchedulePress}
                style={QuoteViewStyle.scheduleButton}>
                <Text style={QuoteViewStyle.scheduleButtonText}>Schedule</Text>
              </TouchableOpacity>
            )
          )}
        </View>
      </ScrollView>

      {/* Separate Download PDF Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View style={{width: '30%', height: '2%', backgroundColor: '#000'}}>
            <Text style={{color: '#fff', textAlign: 'center'}}>
              Downloading...
            </Text>
            {pdfUrl !== '' && (
              <WebView
                source={{uri: pdfUrl}}
                style={{flex: 1}}
                originWhitelist={['*']}
                javaScriptEnabled
                domStorageEnabled
              />
            )}
          </View>
        </View>
      </Modal>

      {/* Separate Full Screen Image Modal */}
      <Modal
        visible={showModal1}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal1(false)}>
        <TouchableOpacity
          activeOpacity={1}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.9)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setShowModal1(false)}>
          <Image
            source={{uri: largeImage}}
            style={{width: '90%', height: '70%', resizeMode: 'contain'}}
          />
          <TouchableOpacity
            onPress={() => setShowModal1(false)}
            style={QuoteViewStyle.scheduleButton}>
            <Text style={QuoteViewStyle.scheduleButtonText}>Close</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default QuoteView;
