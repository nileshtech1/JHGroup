import React, {useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Pressable,
} from 'react-native';
import {Switch} from 'react-native-paper';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import TimePickerModal from '../../../ReusableComponent/TimePickerModal';
import Colors from '../../../Assets/Style/Color';
import moment from 'moment';
import ScheduleModalStyle from '../../../utils/Stylesheet/ScheduleModalStyle';
import {useSelector} from 'react-redux';

const ScheduleModal = ({
  isModalVisible,
  setModalVisible,
  date,
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  selectCustomer,
  setSelectCustomer,
  customerlist,
  setCust,
  handleSave,
  cust,
  customerData,
  setInitialEndTime,
  calculateTotalTimeEst,
  setSelectDropdownVisbile,
  selectDropdownVisbile,
  handleSelectJob,
  handleRemove,
  setTitle,
  setAddress,
  address,
  title,
  setSelectedType,
  selectedType,
  setUpdatedAddress,
  updatedAddress,
  changeAddressToggled,
  setChangeAddressToggled,
}) => {
  const [modal1Visible, setModal1Visible] = useState(false);
  const [isEndTimePickerOpen, setIsEndTimePickerOpen] = useState(false);
  const {InvoiceList} = useSelector(state => state.InvoiceList);

  const toggleSelectCustomer = () => {
    setSelectDropdownVisbile(!selectDropdownVisbile);
  };

  const capitalizeFirstLetter = str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handleCheckboxToggle = type => {
    setSelectedType(type);
    setSelectDropdownVisbile(false);
    setSelectCustomer('');
    setTitle('');
    setAddress('');
    setUpdatedAddress('');
    setChangeAddressToggled(false);
    setCust(null);
  };

  const scheduleTypes = [
    {key: 'Job', label: 'Job', icon: 'briefcase-account-outline'},
    {key: 'Meeting', label: 'Meeting/Task', icon: 'account-group-outline'},
    {key: 'Quote', label: 'Quote', icon: 'file-document-outline'},
  ];

  return (
    <Modal
      visible={isModalVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setModalVisible(false)}>
      <View style={ScheduleModalStyle.modalContainer}>
        <Pressable
          style={ScheduleModalStyle.backgroundPressable}
          onPress={() => setModalVisible(false)}
        />
        <View style={ScheduleModalStyle.modalContentContainer}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={ScheduleModalStyle.scrollableContent}>
            <View style={ScheduleModalStyle.modalHandle} />
            <Text style={ScheduleModalStyle.modalText}>Schedule</Text>
            <Text style={ScheduleModalStyle.modalSubText}>
              Plan your day with clear timing and customer details.
            </Text>

            <Text style={ScheduleModalStyle.sectionLabel}>Schedule Type</Text>
            <View style={ScheduleModalStyle.typeSelectorRow}>
              {scheduleTypes.map(type => (
                <TouchableOpacity
                  key={type.key}
                  style={[
                    ScheduleModalStyle.typeOption,
                    selectedType === type.key &&
                      ScheduleModalStyle.typeOptionActive,
                  ]}
                  onPress={() => handleCheckboxToggle(type.key)}>
                  <VectorIcon
                    icon="MaterialCommunityIcons"
                    name={type.icon}
                    size={18}
                    color={
                      selectedType === type.key ? '#1A4FB8' : '#4E5D79'
                    }
                    style={ScheduleModalStyle.typeIcon}
                  />
                  <Text
                    style={[
                      ScheduleModalStyle.typeOptionText,
                      selectedType === type.key &&
                        ScheduleModalStyle.typeOptionTextActive,
                    ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedType === 'Job' ? (
              <View style={ScheduleModalStyle.sectionCard}>
                <View style={ScheduleModalStyle.dropdownWrapper}>
                <Text style={ScheduleModalStyle.label}>Select Customer</Text>
                <TouchableOpacity
                  style={ScheduleModalStyle.inputWithIcon}
                  onPress={toggleSelectCustomer}>
                  <VectorIcon
                    icon="FontAwesome"
                    name="user"
                    style={ScheduleModalStyle.iconMargin}
                    size={20}
                    color={Colors.Neon_Blue_Theme_Color}
                  />
                  <TextInput
                    placeholder="Select Customer"
                    placeholderTextColor="#7E8EAA"
                    value={selectCustomer}
                    editable={false}
                    style={ScheduleModalStyle.inputField}
                  />
                  {selectCustomer !== '' && (
                    <TouchableOpacity onPress={handleRemove}>
                      <VectorIcon
                        icon="FontAwesome"
                        name="times"
                        size={18}
                        color={Colors.Neon_Blue_Theme_Color}
                        style={ScheduleModalStyle.clearIcon}
                      />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>

                {selectDropdownVisbile && (
                  <ScrollView
                    style={ScheduleModalStyle.CustomerDropdown}
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={false}>
                    {customerlist
                      .filter(option => {
                        // Only show customers with status ACCEPTED
                        if (option.status !== 'ACCEPTED') return false;

                        // Filter out customers whose quotation_serial_no matches any Invoice reference
                        const isInvoiced = InvoiceList?.Invoices?.some(
                          invoice =>
                            invoice?.Reference === option?.quotation_serial_no,
                        );

                        return !isInvoiced;
                      })
                      .map((option, index) => (
                        <TouchableOpacity
                          key={
                            option.quotation_serial_no || `customer-${index}`
                          }
                          onPress={() =>
                            handleSelectJob(
                              option,
                              startTime,
                              setSelectCustomer,
                              setCust,
                              setEndTime,
                              setSelectDropdownVisbile,
                            )
                          }
                          style={ScheduleModalStyle.dropdownItem}>
                          <Text style={ScheduleModalStyle.dropdownText}>
                            {capitalizeFirstLetter(option.customer_name)}
                          </Text>
                          {option.quotation_serial_no && (
                            <Text style={ScheduleModalStyle.dropdownTextSmall}>
                              {option.quotation_serial_no}
                            </Text>
                          )}
                        </TouchableOpacity>
                      ))}
                  </ScrollView>
                )}

                {cust?.category_address && (
                  <>
                    <View style={ScheduleModalStyle.currentAddressWrap}>
                      <Text style={ScheduleModalStyle.label}>
                        Current Address
                      </Text>
                      <Text style={ScheduleModalStyle.currentAddressText}>
                        {cust.category_address}
                      </Text>
                    </View>
                    <View style={ScheduleModalStyle.toggleRow}>
                      <Text style={ScheduleModalStyle.label}>
                        Change Address?
                      </Text>

                      <View style={ScheduleModalStyle.switchWithLabels}>
                        <Text
                          style={[
                            ScheduleModalStyle.toggleStateLabel,
                            !changeAddressToggled &&
                              ScheduleModalStyle.activeToggleLabel,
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
                          style={ScheduleModalStyle.switch}
                        />
                        <Text
                          style={[
                            ScheduleModalStyle.toggleStateLabel,
                            changeAddressToggled &&
                              ScheduleModalStyle.activeToggleLabel,
                          ]}>
                          YES
                        </Text>
                      </View>
                    </View>
                  </>
                )}

                {changeAddressToggled && (
                  <View style={ScheduleModalStyle.AddressInput}>
                    <TextInput
                      placeholder="Enter new address"
                      placeholderTextColor={Colors.gray_text_color}
                      value={updatedAddress}
                      onChangeText={setUpdatedAddress}
                      style={ScheduleModalStyle.addressInputField}
                      multiline
                    />
                  </View>
                )}
                </View>
              </View>
            ) : selectedType === 'Quote' ? (
              <View style={ScheduleModalStyle.sectionCard}>
                <Text style={ScheduleModalStyle.label}>Title</Text>
                <TextInput
                  style={ScheduleModalStyle.inputWithIcon}
                  placeholder="Enter Quote Title"
                  value={title}
                  onChangeText={setTitle}
                  placeholderTextColor="#7E8EAA"
                />
                <Text style={ScheduleModalStyle.label}>Address</Text>
                <TextInput
                  style={ScheduleModalStyle.inputWithIcon}
                  placeholder="Enter Quote Address"
                  value={address}
                  onChangeText={setAddress}
                  placeholderTextColor="#7E8EAA"
                  multiline
                />
              </View>
            ) : selectedType === 'Meeting' ? (
              <View style={ScheduleModalStyle.sectionCard}>
                <Text style={ScheduleModalStyle.label}>Title</Text>
                <TextInput
                  style={ScheduleModalStyle.inputWithIcon}
                  placeholder="Enter Meeting/Task Title"
                  value={title}
                  onChangeText={setTitle}
                  placeholderTextColor="#7E8EAA"
                />
                <Text style={ScheduleModalStyle.label}>Address</Text>
                <TextInput
                  style={ScheduleModalStyle.inputWithIcon}
                  placeholder="Enter Meeting/Task Address"
                  value={address}
                  onChangeText={setAddress}
                  placeholderTextColor="#7E8EAA"
                  multiline
                />
              </View>
            ) : null}

            <View style={ScheduleModalStyle.sectionCard}>
              <Text style={ScheduleModalStyle.sectionLabel}>Time</Text>
              <View style={ScheduleModalStyle.timeSelectionContainer}>
              <View style={ScheduleModalStyle.timeBlock}>
                <Text style={ScheduleModalStyle.label}>Start Time</Text>
                <TouchableOpacity
                  style={ScheduleModalStyle.openButton}
                  onPress={() => setModal1Visible(true)}>
                  <VectorIcon
                    icon="MaterialCommunityIcons"
                    name="clock-start"
                    size={18}
                    color={Colors.white_text_color}
                    style={ScheduleModalStyle.timeIcon}
                  />
                  <Text style={ScheduleModalStyle.buttonText}>
                    {startTime
                      ? `${startTime.hour}:${startTime.minute.padStart(
                          2,
                          '0',
                        )} ${startTime.daySection}`
                      : 'Select Time'}
                  </Text>
                </TouchableOpacity>
                <TimePickerModal
                  visible={modal1Visible}
                  onClose={() => setModal1Visible(false)}
                  onSave={time => {
                    setStartTime(time);
                    const customerToUse = cust?.id ? cust : customerData;
                    const totalTime = calculateTotalTimeEst(customerToUse);
                    const totalEstHours = totalTime.hours;
                    const totalEstMinutes = totalTime.minutes;

                    const startTimeMoment = moment(
                      `${time.hour}:${time.minute} ${time.daySection}`,
                      'h:mm A',
                    )
                      .add(totalEstHours, 'hours')
                      .add(totalEstMinutes, 'minutes');

                    const maxEndTime = moment().hour(23).minute(0).second(0);
                    if (startTimeMoment.isAfter(maxEndTime)) {
                      startTimeMoment.hour(23).minute(0);
                    }

                    let nextHour24 = startTimeMoment.hours();
                    const nextMinute = startTimeMoment.minutes();
                    const nextPeriod = nextHour24 >= 12 ? 'PM' : 'AM';
                    if (nextHour24 > 12) nextHour24 -= 12;
                    else if (nextHour24 === 0) nextHour24 = 12;

                    const formattedEndTime = {
                      daySection: nextPeriod,
                      hour: nextHour24.toString(),
                      minute: nextMinute.toString().padStart(2, '0'),
                    };
                    setEndTime(formattedEndTime);
                  }}
                  initialTime={startTime}
                />
              </View>

              <View style={ScheduleModalStyle.timeBlock}>
                <Text style={ScheduleModalStyle.label}>End Time</Text>
                <TouchableOpacity
                  style={ScheduleModalStyle.openButton}
                  onPress={() => setIsEndTimePickerOpen(true)}>
                  <VectorIcon
                    icon="MaterialCommunityIcons"
                    name="clock-end"
                    size={18}
                    color={Colors.white_text_color}
                    style={ScheduleModalStyle.timeIcon}
                  />
                  <Text style={ScheduleModalStyle.buttonText}>
                    {endTime
                      ? `${endTime.hour}:${endTime.minute.padStart(2, '0')} ${
                          endTime.daySection
                        }`
                      : 'Select Time'}
                  </Text>
                </TouchableOpacity>
                <TimePickerModal
                  visible={isEndTimePickerOpen}
                  onClose={() => setIsEndTimePickerOpen(false)}
                  onSave={time => setEndTime(time)}
                  initialTime={endTime}
                />
              </View>
            </View>
            </View>

            <View style={ScheduleModalStyle.buttonsContainer}>
              <TouchableOpacity
                style={ScheduleModalStyle.button1}
                onPress={() => {
                  setModalVisible(false);
                }}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="close-circle-outline"
                  size={18}
                  color="#4E5D79"
                  style={ScheduleModalStyle.actionIcon}
                />
                <Text style={ScheduleModalStyle.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={ScheduleModalStyle.button2}
                onPress={handleSave}>
                <VectorIcon
                  icon="MaterialCommunityIcons"
                  name="content-save-outline"
                  size={18}
                  color={Colors.white_text_color}
                  style={ScheduleModalStyle.actionIcon}
                />
                <Text style={ScheduleModalStyle.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default ScheduleModal;
