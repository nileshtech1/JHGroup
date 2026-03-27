import React, {useEffect, useState} from 'react';
import {FlashList} from '@shopify/flash-list';
import {
  View,
  Text, 
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import Header from '../../ReusableComponent/Header';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NotificationStyle from '../../utils/Stylesheet/NotificationStyle';

const Notification = ({navigation}) => {
  const {NotificationQuoteStatusUpdateData} = useSelector(
    state => state.Notification,
  );
  const [notifications, setNotifications] = useState([]);
  const {InvoiceList} = useSelector(state => state.InvoiceList);

  const markAsRead = async notificationId => {
    try {
      const stored = await AsyncStorage.getItem('readNotifications');
      const readIds = stored ? JSON.parse(stored) : [];

      if (!readIds.includes(notificationId)) {
        const updatedIds = [...readIds, notificationId];
        await AsyncStorage.setItem(
          'readNotifications',
          JSON.stringify(updatedIds),
        );
      }
    } catch (error) {
      console.error('Error saving read status', error);
    }
  };

  const getReadNotifications = async () => {
    try {
      const stored = await AsyncStorage.getItem('readNotifications');
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading read notifications', error);
      return [];
    }
  };

  useEffect(() => {
    const {already_accepted_quotes} = NotificationQuoteStatusUpdateData || {};

    const parseJSONField = field => {
      try {
        const clean = field?.replace(/\\/g, '');
        return JSON.parse(clean);
      } catch (err) {
        return [];
      }
    };

   const loadNotifications = async () => {
  const readIds = await getReadNotifications();

  if (already_accepted_quotes?.length) {
    const invoiceRefs =
      InvoiceList?.invoices?.map(inv => inv.Reference?.toString()) || [];

    // Filter out quotes already invoiced
    const filteredQuotes = already_accepted_quotes.filter(
      quote =>
        !invoiceRefs.includes(quote?.quotation_serial_no?.toString()),
    );

    // Filter out quotes older than 30 days
    const now = new Date();
    const filteredRecentQuotes = filteredQuotes.filter(quote => {
      const createdDate = new Date(quote.updated_at);
      const diffTime = Math.abs(now - createdDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 30;
    });

    // Sort by date descending
    const sortedQuotes = [...filteredRecentQuotes].sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at),
    );

    const formatted = sortedQuotes.map(quote => {
      const cleanedQuote = {
        ...quote,
        storefront_job: parseJSONField(quote.storefront_job),
        residential_job: parseJSONField(quote.residential_job),
        commercial_job: parseJSONField(quote.commercial_job),
        image: parseJSONField(quote.image),
        swms: parseJSONField(quote.swms),
      };

      // Calculate days old
      const createdDate = new Date(quote.updated_at);
      const diffTime = Math.abs(now - createdDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      return {
        id: quote?.quotation_serial_no?.toString(),
        title: 'Quotation Accepted',
        body: `${quote.customer_name} accepted quotation`,
        image: cleanedQuote.image?.[0]?.path
          ? {
              uri: cleanedQuote.image[0].path.startsWith('http')
                ? cleanedQuote.image[0].path
                : `https://your-base-url.com/${cleanedQuote.image[0].path}`,
            }
          : null,
        isNew: !readIds.includes(quote.id?.toString()),
        read: readIds.includes(quote.id?.toString()),
        originalQuote: cleanedQuote,
        daysOld: diffDays, // add days old here
      };
    });

    setNotifications(formatted);
  }
};


    loadNotifications();
  }, [NotificationQuoteStatusUpdateData]);

  const handleNotificationPress = async notificationItem => {
    await markAsRead(notificationItem.id);

    const updatedNotifications = notifications.map(n =>
      n.id === notificationItem.id ? {...n, read: true, isNew: false} : n,
    );
    setNotifications(updatedNotifications);

    const isInvoiced = InvoiceList?.Invoices?.some(
      invoice =>
        invoice?.Reference ===
          notificationItem?.originalQuote?.quotation_serial_no ||
        invoice?.Reference === notificationItem?.originalQuote?.quotation_no,
    );

    if (isInvoiced) {
      Alert.alert(
        'Already Invoiced',
        'This quote has already been invoiced.',
        [
          {
            text: 'OK',
            style: 'cancel',
          },
          {
            text: 'View Invoice',
            onPress: () => {
              navigation.navigate('Revenue');
            },
          },
        ],
        {cancelable: true},
      );
      return;
    }

    navigation.navigate('QuoteView', {
      selectedQuote: notificationItem?.originalQuote,
    });
  };

  // const handleDeleteNotification = notificationId => {
  //   const updatedNotifications = notifications.filter(
  //     notification => notification.id !== notificationId,
  //   );
  //   setNotifications(updatedNotifications);
  // };

  return (
    <View style={NotificationStyle.container}>
      <Header notificationIcon={true} backButton={true} />
      <View style={{paddingHorizontal: 20, paddingTop: 15, flex : 1}}>
        {
          notifications.length > 0 ? (
            <FlashList
            data={notifications}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({item}) => (
              <TouchableOpacity
                style={[
                  NotificationStyle.notification,
                ]}
                onPress={() => handleNotificationPress(item)}>
                {item.image ? (
                  <Image
                    source={item.image}
                    style={NotificationStyle.notificationImage}
                  />
                ) : null}
                <View style={NotificationStyle.notificationHeader}>
                  <Text style={NotificationStyle.title}>
                    <Text style={NotificationStyle.idBackground}>
                      {' '}
                      {item.id}{' '}
                    </Text>
                    {'   '}
                    {item.title}
                  </Text>
                  <Text style={{fontStyle: 'italic', color: 'gray'}}>
                      {item.daysOld} day{item.daysOld > 1 ? 's' : ''} ago
                    </Text>
                  {/* <TouchableOpacity
                    style={NotificationStyle.deleteIcon}
                    onPress={() => handleDeleteNotification(item.id)}
                  >
                    <Icon name="delete" size={20} color="#ff4444" />
                  </TouchableOpacity> */}
                </View>
                <View style={NotificationStyle.notificationContent}>
                  <Text
                    style={[
                      NotificationStyle.message,
                      item.isNew && NotificationStyle.newMessage,
                    ]}>
                    {item.body}
                     
                  </Text>
                  
                  {!item.read && (
                    <Text style={item.daysOld <= 5 ? NotificationStyle.newTag : ''}>{item.daysOld <= 5 ? 'New' : ''}</Text>
                  )}
                </View>
              </TouchableOpacity>
            )}
          />
          ) : (
            <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'gray', fontSize: 16 }}>
            No notifications yet
          </Text>
        </View>
          )
        }
        
      </View>
    </View>
  );
};

export default Notification;
