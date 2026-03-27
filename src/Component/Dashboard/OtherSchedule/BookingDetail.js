import React, {useState, useEffect} from 'react';
import {FlashList} from '@shopify/flash-list';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal, 
  TextInput,
} from 'react-native';
import Header from '../../../ReusableComponent/Header';
import Colors from '../../../Assets/Style/Color';
import {quote_image_path} from '../../../Redux/NWConfig';
import StartStoreFlatlist from '../../../utils/Stylesheet/StartStoreFlatlistStyle';
import CustomTimePicker from '../../../ReusableComponent/CustomTimePicker';
import {Calendar} from 'react-native-calendars';
import moment from 'moment';
import {useDispatch, useSelector} from 'react-redux';
import {UpdateScheduleApi} from '../../../Redux/API/UpdateScheduleApi';
import {Switch} from 'react-native-paper';
import ConfirmationAlert from '../../../ReusableComponent/ConfirmationAlert';
import {GetScheduleApi} from '../../../Redux/API/GetScheduleApi';
const successAnimation = require('../../../Assets/Images/LottieAnimation/loginsuccessful.json'); // Adjust the path as needed

const BookingDetail = ({route, navigation}) => {
  const {event} = route.params;
  const job = event;

  const storefrontJobs = JSON.parse(event?.quotation?.storefront_job || '[]');
  const residentialJobs = JSON.parse(event?.quotation?.residential_job || '[]');
  const commercialJobs = JSON.parse(event?.quotation?.commercial_job || '[]');

  const imageZero = JSON.parse(event?.quotation?.image || '[]')[0];
  const [isModalToastVisible, setModalToastVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(event?.date);
  const [selectedStartTime, setSelectedStartTime] = useState(event?.start_time);
  const [selectedEndTime, setSelectedEndTime] = useState(event?.end_time);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeType, setTimeType] = useState('start');
  const [changeAddressToggled, setChangeAddressToggled] = useState(false);
  const [updatedAddress, setUpdatedAddress] = useState(
    job?.customer_address
      ? job?.customer_address
      : job?.quotation?.category_address || '',
  );
  const {LoginData} = useSelector(state => state.Login);

  const dispatch = useDispatch();

  useEffect(() => {
    if (modalVisible) {
      setUpdatedAddress(
        job?.customer_address
          ? job?.customer_address
          : job?.quotation?.category_address || '',
      );
      setChangeAddressToggled(false);
      setSelectedDate(job?.date);
    }
  }, [modalVisible, job]);

  const handleChangeBooking = () => {
    setModalVisible(true);
  };

  const handleSendBooking = () => {
    const id = job?.id;
    const name = job?.customer_name;
    const type = job?.type;
    const token = LoginData.token;
    const franchiseid = {
      franchise_id: LoginData?.user?.id,
    };
    const postData = {
      id: id,
      customer_name: name,
      type: type,
      ...(selectedDate && {date: moment(selectedDate).format('YYYY-MM-DD')}),
      ...(selectedStartTime && {start_time: selectedStartTime}),
      ...(selectedEndTime && {end_time: selectedEndTime}),
      ...(changeAddressToggled && {customer_address: updatedAddress}),
    };

    if (
      !postData.date &&
      !postData.start_time &&
      !postData.end_time &&
      !postData.address
    ) {
      setModalVisible(false);
      return;
    }
    dispatch(UpdateScheduleApi(postData))
      .then(res => {
        if (res.payload?.status === true) {
          setMessage(res.payload.message);
          dispatch(GetScheduleApi({token, franchiseid}));
          setModalVisible(false);
          setModalToastVisible(true);
          setSelectedDate('');
          setUpdatedAddress(job?.quotation?.category_address || '');
          setChangeAddressToggled(false);
        }
      })
      .catch(error => {
        console.error('Error updating booking:', error);
      });
  };

  const handleOpenTimePicker = type => {
    setTimeType(type);
    setShowTimePicker(true);
  };

  const handleDateSelect = date => {
    const dateObj = new Date(date.dateString);
    const formattedDate = moment(dateObj).format('YYYY-MM-DD');
    setSelectedDate(formattedDate);
    setDatePickerOpen(false);
  };

  const renderJobItem = ({item}) => (
    <TouchableOpacity style={StartStoreFlatlist.checkbox}>
      <Text style={StartStoreFlatlist.labelUp}>{item.job}</Text>
    </TouchableOpacity>
  );
  const onPressOk = () => {
    setModalToastVisible(false);
    navigation.navigate('Schedule');
  };

  return (
    <View style={styles.screen}>
      <Header backButton={true} notificationIcon={true} route="Schedule" />
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={[StartStoreFlatlist.card, styles.detailCard]}>
          <View style={styles.cardHeader}>
            <Text style={StartStoreFlatlist.title}>Booking Detail</Text>
            <TouchableOpacity
              style={styles.changeBookingButton}
              onPress={handleChangeBooking}>
              <Text style={styles.changeBookingButtonText}>Change Booking</Text>
            </TouchableOpacity>
          </View>

          <View style={StartStoreFlatlist.row}>
            <View style={StartStoreFlatlist.input}>
              <Text style={StartStoreFlatlist.value}>
                {job?.quotation?.category_type?.charAt(0).toUpperCase() +
                  job?.quotation?.category_type?.slice(1)}
              </Text>
            </View>
          </View>

          <View style={StartStoreFlatlist.checkboxContainer}>
            <View style={styles.jobsListWrap}>
              {job.quotation?.category_type === 'storefront' && (
                <FlashList
                  data={storefrontJobs}
                  renderItem={renderJobItem}
                  scrollEnabled={false}
                  keyExtractor={(item, index) => index.toString()}
                />
              )}

              {job.quotation?.category_type === 'residential' && (
                <FlashList
                  data={residentialJobs}
                  renderItem={renderJobItem}
                  scrollEnabled={false}
                  keyExtractor={(item, index) => index.toString()}
                />
              )}

              {job.quotation?.category_type === 'commercial' && (
                <FlashList
                  data={commercialJobs}
                  renderItem={renderJobItem}
                  scrollEnabled={false}
                  keyExtractor={(item, index) => index.toString()}
                />
              )}
            </View>

            {imageZero?.path && (
              <View style={StartStoreFlatlist.imgContainer}>
                <Image
                  source={{uri: quote_image_path + imageZero?.path}}
                  resizeMode="contain"
                  style={StartStoreFlatlist.image}
                />
              </View>
            )}
          </View>

          {[
            {label: 'Customer Name', value: job?.customer_name},
            {label: 'Email', value: job?.quotation?.customer_email},
            {label: 'Phone', value: job?.quotation?.customer_phone},
            {
              label: 'Address',
              value: job?.customer_address
                ? job?.customer_address
                : job?.quotation?.category_address || '',
            },
            {label: 'Date', value: job?.date},
          ].map((field, index) => (
            <View style={StartStoreFlatlist.valueLabel} key={index}>
              <Text style={StartStoreFlatlist.label}>{field.label}</Text>
              <View style={StartStoreFlatlist.input}>
                <Text style={StartStoreFlatlist.value}>{field.value}</Text>
              </View>
            </View>
          ))}

          <View style={StartStoreFlatlist.row}>
            <View style={styles.timeInfoBlock}>
              <Text style={StartStoreFlatlist.label}>Start</Text>
              <View style={StartStoreFlatlist.input}>
                <Text style={StartStoreFlatlist.value}>{job?.start_time}</Text>
              </View>
            </View>
            <View style={styles.timeInfoBlock}>
              <Text style={StartStoreFlatlist.label}>End</Text>
              <View style={StartStoreFlatlist.input}>
                <Text style={StartStoreFlatlist.value}>{job?.end_time}</Text>
              </View>
            </View>
          </View>

          <Text style={StartStoreFlatlist.label}>Job Notes</Text>
          <View style={StartStoreFlatlist.inputForNotes}>
            <Text style={StartStoreFlatlist.value}>
              {job?.quotation?.notes || 'No notes provided'}
            </Text>
          </View>
        </View>
      </ScrollView>

      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalInner}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Change Booking</Text>
            <Text style={styles.modalSubTitle}>
              Update date, time, and address for this booking.
            </Text>

            <Text style={styles.fieldLabel}>Select Date</Text>
            <TouchableOpacity
              style={styles.modalFieldButton}
              onPress={() => setDatePickerOpen(true)}>
              <Text style={styles.modalFieldButtonText}>
                {selectedDate
                  ? moment(selectedDate).format('DD-MM-YYYY')
                  : 'Select Date'}
              </Text>
            </TouchableOpacity>

            <Text style={styles.fieldLabel}>Select Time</Text>
            <View style={styles.timeRow}>
              <View style={styles.timePickerBlock}>
                <TouchableOpacity
                  style={styles.modalFieldButton}
                  onPress={() => handleOpenTimePicker('start')}>
                  <Text style={styles.modalFieldButtonText}>
                    {selectedStartTime || 'Select Start Time'}
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={styles.timePickerBlock}>
                <TouchableOpacity
                  style={styles.modalFieldButton}
                  onPress={() => handleOpenTimePicker('end')}>
                  <Text style={styles.modalFieldButtonText}>
                    {selectedEndTime || 'Select End Time'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Change Address?</Text>

              <View style={styles.switchWithLabels}>
                <Text
                  style={[
                    styles.toggleStateLabel,
                    !changeAddressToggled && styles.activeToggleLabel,
                  ]}>
                  NO
                </Text>
                <Switch
                  trackColor={{
                    false: Colors.red_crayola_color,
                    true: Colors.green_color,
                  }}
                  thumbColor={
                    changeAddressToggled
                      ? Colors.white_text_color
                      : Colors.white_text_color
                  }
                  ios_backgroundColor={Colors.white_text_color}
                  onValueChange={setChangeAddressToggled}
                  value={changeAddressToggled}
                  style={styles.switch}
                />
                <Text
                  style={[
                    styles.toggleStateLabel,
                    changeAddressToggled && styles.activeToggleLabel,
                  ]}>
                  YES
                </Text>
              </View>
            </View>

            {changeAddressToggled && (
              <View style={styles.addressInputWrap}>
                <TextInput
                  placeholder="Enter new address"
                  placeholderTextColor="#7E8EAA"
                  value={updatedAddress}
                  onChangeText={setUpdatedAddress}
                  style={styles.addressInput}
                  multiline
                />
              </View>
            )}

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setModalVisible(false)}>
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={handleSendBooking}>
                <Text style={styles.modalSaveButtonText}>Update Booking</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <CustomTimePicker
        visible={showTimePicker}
        selectedTime={new Date()}
        onClose={() => setShowTimePicker(false)}
        onConfirm={time => {
          if (timeType === 'start') {
            setSelectedStartTime(time);
          } else {
            setSelectedEndTime(time);
          }
          setShowTimePicker(false);
        }}
      />

      <Modal transparent animationType="slide" visible={datePickerOpen}>
        <View style={styles.modalContainer}>
          <View style={styles.modalInner}>
            <Text style={styles.modalTitle}>Select Date</Text>
            <Calendar
              onDayPress={handleDateSelect}
              markedDates={
                selectedDate
                  ? {
                      [selectedDate]: {
                        selected: true,
                        selectedColor: Colors.blue_theme_Color,
                      },
                    }
                  : {}
              }
            />
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={() => setDatePickerOpen(false)}>
              <Text style={styles.modalCancelButtonText}>Close Calendar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <ConfirmationAlert
        isVisible={isModalToastVisible}
        onOK={onPressOk}
        successAnimation={successAnimation}
        message={message}
        showCancelButton={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  contentContainer: {
    padding: 12,
    paddingBottom: 22,
  },
  detailCard: {
    marginHorizontal: 0,
    borderRadius: 14,
    borderColor: '#1C2A46',
    padding: 12,
    backgroundColor: '#0A111F',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  changeBookingButton: {
    backgroundColor: '#173B72',
    borderWidth: 1,
    borderColor: '#2A5DAD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  changeBookingButtonText: {
    color: Colors.white_text_color,
    fontSize: 13,
    fontWeight: '700',
  },
  timeInfoBlock: {
    flex: 1,
  },
  jobsListWrap: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 14,
  },
  modalInner: {
    backgroundColor: '#060D1A',
    padding: 16,
    borderRadius: 14,
    borderColor: '#1D2E4B',
    borderWidth: 1,
  },
  modalHandle: {
    width: 54,
    height: 5,
    borderRadius: 8,
    backgroundColor: '#2C3F63',
    alignSelf: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    color: '#E8EFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  modalSubTitle: {
    color: '#8A99B5',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },
  fieldLabel: {
    color: '#A8B6D0',
    marginBottom: 6,
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
  },
  modalFieldButton: {
    minHeight: 46,
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2A5DAD',
    backgroundColor: '#173B72',
    paddingHorizontal: 12,
  },
  modalFieldButtonText: {
    color: '#ECF2FF',
    fontSize: 14,
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 2,
  },
  timePickerBlock: {
    flex: 1,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 10,
  },
  toggleLabel: {
    color: '#D8E2F7',
    fontSize: 14,
    fontWeight: '700',
  },
  switchWithLabels: {
    // New style for the container of switch and labels
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleStateLabel: {
    fontSize: 14,
    color: '#8A99B5',
    fontWeight: 'bold',
  },
  activeToggleLabel: {
    color: '#ECF2FF',
  },
  switch: {
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#2A3957',
  },
  addressInputWrap: {
    borderWidth: 1,
    borderColor: '#253451',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#04080F',
  },
  addressInput: {
    color: '#E6EEFF',
    paddingVertical: 6,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  modalActionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  modalCancelButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: '#111A2C',
    borderWidth: 1,
    borderColor: '#2A3957',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelButtonText: {
    color: '#C0CBDF',
    fontWeight: '700',
    fontSize: 15,
  },
  modalSaveButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: '#1B4D90',
    borderWidth: 1,
    borderColor: '#3A79D4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSaveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});

export default BookingDetail;
