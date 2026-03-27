import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Pressable,
  Modal,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {Checkbox} from 'react-native-paper';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Header from '../../../ReusableComponent/Header';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import Colors from '../../../Assets/Style/Color';
import CustomTextInput from '../../../ReusableComponent/CustomTextInput';
import BottomSheetModal from '../../../ReusableComponent/BottomSheetModal';
import ConfirmationAlert from '../../../ReusableComponent/ConfirmationAlert';
import {Calendar} from 'react-native-calendars';
import ExpenseStyle from '../../../utils/Stylesheet/ExpenseStyle';
import {useDispatch, useSelector} from 'react-redux';
import {CreateExpenseApi} from '../../../Redux/API/CreateExpenseApi';
import ValidationErrorModal from '../../../ReusableComponent/ValidationErrorModal';

const successAnimation = require('../../../Assets/Images/LottieAnimation/loginsuccessful.json'); // Adjust the path as needed

const NewExpenses = ({navigation}) => {
  const [modalVisible1, setModalVisible1] = useState(false);
  const [isCalendarVisible, setCalendarVisible] = useState(false); // Calendar visibility
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isSwmsModalVisible, setSwmsModalVisible] = useState(false);
  const [contactId, setContactId] = useState('');
  const [paidToList, setPaidToList] = useState([]);
  const [dropdownVisibleIndex, setDropdownVisibleIndex] = useState(null); // Controls dropdown visibility
  const [expenseDropdownVisibleIndex, setExpenseDropdownVisibleIndex] =
    useState(null); // Controls dropdown visibility
  const dispatch = useDispatch();
  const {ExpenseLoading} = useSelector(state => state.CreateExpense);
  const {CustomerList} = useSelector(state => state.CustomerList);
  const {LoginData} = useSelector(state => state.Login);
  const {AccountList} = useSelector(state => state.AccountCode);
  const [expenseOptions, setExpenseOptions] = useState([]);
  const [selectedItemCode, setSelecteditemCode] = useState('');
  const [itemCodeOptions, setItemCodeOptions] = useState([]);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [errors, setErrors] = useState({});
 const [currentErrors, setCurrentErrors] = useState([]);
  const {ItemsList} = useSelector(state => state.ItemsJob);
  const [rows, setRows] = useState([
    {
      paidTo: '',
      datePaid: null,
      typeOfExpense: '',
      description: '',
      cost: '',
      gst: false,
      image: null,
      taxType: '',
    },
  ]);

  const [activeIndex, setActiveIndex] = useState(null);
  const [activeSubmitIndex, setActiveSubmitIndex] = useState([]);
  const [successIndex, setSuccessIndex] = useState([]);

  useEffect(() => {
    const fetchAccountList = async () => {
      if (AccountList && AccountList?.Accounts.length > 0) {
        setExpenseOptions(AccountList?.Accounts);
      }
    };
    fetchAccountList();
  }, [AccountList]);

  useEffect(() => {
    const fetchItemCodesList = async () => {
      if (ItemsList?.Items) {
        setItemCodeOptions(ItemsList?.Items);
      }
    };
    fetchItemCodesList();
  }, [ItemsList]);

  useEffect(() => {
    const fetchCustomerList = async () => {
      if (CustomerList && CustomerList?.franchise_customer.length > 0) {
        setPaidToList(CustomerList?.franchise_customer);
      }
    };
    fetchCustomerList();
  }, [CustomerList]);

  // Add a new row
  const addRow = () => {
    setRows([
      ...rows,
      {
        paidTo: '',
        datePaid: new Date(),
        typeOfExpense: '',
        description: '',
        cost: '',
        gst: false,
        image: null,
      },
    ]);
  };

  // Reset all fields to initial state
  const resetAllFields = () => {
    setRows([
      {
        paidTo: '',
        datePaid: null,
        typeOfExpense: '',
        description: '',
        cost: '',
        gst: false,
        image: null,
      },
    ]);
    setContactId('');
    setSelecteditemCode('');
    setActiveSubmitIndex([]);
  };

  const toggleDropdown = index => {
    setActiveIndex(index);
    setExpenseDropdownVisibleIndex(null);
    setDropdownVisibleIndex(dropdownVisibleIndex === index ? null : index);
  };
  const toggleDropdown1 = index => {
    setActiveIndex(index);
    setDropdownVisibleIndex(false);
    setExpenseDropdownVisibleIndex(
      expenseDropdownVisibleIndex === index ? null : index,
    );
  };

  const openSwmsModal = index => {
    setActiveIndex(index);
    setSwmsModalVisible(true);
  };

  const handleSwmsTakePhoto = () => {
    setSwmsModalVisible(false);
    launchCamera({}, response => {
      if (
        response.assets &&
        response.assets.length > 0 &&
        activeIndex !== null
      ) {
        const updatedRows = [...rows];
        updatedRows[activeIndex].image = response.assets[0];
        setRows(updatedRows);
      }
    });
  };

  const handleSwmsPickImage = () => {
    setSwmsModalVisible(false);
    launchImageLibrary({}, response => {
      if (
        response.assets &&
        response.assets.length > 0 &&
        activeIndex !== null
      ) {
        const updatedRows = [...rows];
        updatedRows[activeIndex].image = response.assets[0];
        setRows(updatedRows);
      }
    });
  };

  const handleImageRemove = index => {
    const updatedRows = [...rows];
    updatedRows[index].image = null;
    setRows(updatedRows);
  };

  const handleInputChange = (index, key, value) => {
    const updatedRows = [...rows];
    updatedRows[index][key] = value;
    setRows(updatedRows);
  };

  const handleSelectJob = (index, selectedJob) => {
    Keyboard.dismiss();
    setContactId(selectedJob?.ContactId);
    const updatedRows = [...rows];
    updatedRows[index].paidTo =
      selectedJob?.first_name + ' ' + selectedJob?.last_name;
    setRows(updatedRows);
    setDropdownVisibleIndex(null);
  };
  const handleSelectExpense = (index, selectedJob) => {

    Keyboard.dismiss();
    const updatedRows = [...rows];
    updatedRows[index].typeOfExpense = selectedJob?.Name;
    if (selectedJob.PurchaseDetails) {
      updatedRows[index].taxType = selectedJob?.PurchaseDetails?.TaxType;
    }
    setSelecteditemCode(selectedJob?.Code);
    setRows(updatedRows);
    setExpenseDropdownVisibleIndex(null);
  };

  const validateRow = (row, index) => {
  const errors = [];

  if (!row?.paidTo) errors.push(`Row ${index + 1}: Paid To is required`);
  if (!row?.datePaid) errors.push(`Row ${index + 1}: Date Paid is required`);
  if (!row?.typeOfExpense)
    errors.push(`Row ${index + 1}: Type of Expense is required`);
  if (!row?.cost) errors.push(`Row ${index + 1}: Cost is required`);
  return errors;
};

  const handleSaveRow = (index) => {
    const row = rows[index];
    const rowErrors = validateRow(row, index); 
    

    if (rowErrors.length > 0) {
      setErrors(prev => ({ ...prev, [index]: rowErrors }));
      setCurrentErrors(rowErrors);
      setShowValidationModal(true);
      return;
    } else {
      setModalVisible1(true);
    }
  };

  const clearTypeOfExpense = index => {
    const updatedRows = [...rows];
    updatedRows[index].typeOfExpense = '';
    setRows(updatedRows);
    setExpenseDropdownVisibleIndex(index);
  };

  const clearTypeSupplier = index => {
    const updatedRows = [...rows];
    updatedRows[index].paidTo = '';
    setRows(updatedRows);
    setDropdownVisibleIndex(index);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const handleOK = () => {
    setModalVisible(false);
    // navigation.navigate('Dashboard')
  };

  const handleDatePaidClick = index => {
    setSelectedRowIndex(index);
    setCalendarVisible(true);
  };
  const handleDateSelect = date => {
    if (selectedRowIndex !== null) {
      const updatedRows = [...rows];
      const selectedDate = new Date(date.timestamp);
      const year = selectedDate.getFullYear();
      const month = (selectedDate.getMonth() + 1).toString().padStart(2, '0');
      const day = selectedDate.getDate().toString().padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      updatedRows[selectedRowIndex].datePaid = formattedDate;
      setRows(updatedRows);
      setCalendarVisible(false);
    }
  };

  const handleCalendarClose = () => {
    setCalendarVisible(false);
  };
  const handleCloseAllDropdown = () => {
    setDropdownVisibleIndex(false);
    setExpenseDropdownVisibleIndex(false);
  };
 

  const handleAddRow = async index => {
    setModalVisible1(false);
    setActiveSubmitIndex(prev =>
      prev.includes(index) ? prev : [...prev, index],
    );
    const formData = new FormData();
    const row = rows[index];
    const id = LoginData?.user?.id;
    formData.append('franchise_id', id);
    formData.append('contact_id', contactId);
    formData.append('cost', row?.cost);
    formData.append('date_paid', row.datePaid);
    formData.append('description', row?.description);
    formData.append('GST', row?.gst);
    formData.append('paid_to', row?.paidTo);
    formData.append('type_of_expense', row?.typeOfExpense);
    formData.append('taxtype', row?.taxType);
    formData.append('ItemCode', selectedItemCode);

    if (row.image) {
      const imageUri = row?.image?.uri;
      const imageFile = {
        uri: imageUri,
        type: row.image.type,
        name: row.image.fileName,
      };
      formData.append('expense_image', imageFile);
    }

    console.log('Form Data:', formData); // Log the FormData object to inspect its contents

    dispatch(CreateExpenseApi(formData)).then(data => {
      if (data.payload.status === true) {
        setSuccessIndex(prev =>
          prev.includes(index) ? prev : [...prev, index],
        );
        setModalVisible(true);
        addRow();
        setSelecteditemCode('');
      }
    });
  };

  const handleCancel = index => {
    setModalVisible1(false);
    setActiveSubmitIndex(prev =>
      prev.includes(index) ? prev : [...prev, index],
    );
    const formData = new FormData();
    const row = rows[index];
    const id = LoginData?.user?.id;
    formData.append('franchise_id', id);
    formData.append('contact_id', contactId);
    formData.append('cost', row?.cost);
    formData.append('date_paid', row.datePaid);
    formData.append('description', row?.description);
    formData.append('GST', row?.gst);
    formData.append('paid_to', row?.paidTo);
    formData.append('type_of_expense', row?.typeOfExpense);
    formData.append('taxtype', row?.taxType);
    formData.append('ItemCode', selectedItemCode);

    if (row.image) {
      const imageUri = row?.image?.uri;
      const imageFile = {
        uri: imageUri,
        type: row.image.type,
        name: row.image.fileName,
      };
      formData.append('expense_image', imageFile);
    }

    dispatch(CreateExpenseApi(formData)).then(data => {
      if (data.payload.status === true) {
        setSuccessIndex(prev =>
          prev.includes(index) ? prev : [...prev, index],
        );
        setModalVisible(true);
      }
    });
  };
  return (
    <View style={ExpenseStyle.container}>
      <Header notificationIcon={true} />
      <ScrollView
        style={ExpenseStyle.contentContainer}
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}>
        <View style={ExpenseStyle.headerRow}>
          <View style={ExpenseStyle.headerTitleWrap}>
            <Text style={ExpenseStyle.title}>Add New Expense</Text>
            <Text style={ExpenseStyle.subtitle}>
              Track supplier expenses with proof and tax details.
            </Text>
          </View>
          <View style={ExpenseStyle.headerActionWrap}>
            <View style={ExpenseStyle.rowsPill}>
              <Text style={ExpenseStyle.rowsPillText}>{rows.length} Rows</Text>
            </View>
            <TouchableOpacity
              style={ExpenseStyle.resetButton}
              onPress={resetAllFields}>
              <VectorIcon
                icon="MaterialIcons"
                name="refresh"
                size={22}
                color={Colors.white_text_color}
              />
              <Text style={ExpenseStyle.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Pressable
          style={ExpenseStyle.mainContainer}
          onPress={handleCloseAllDropdown}>
          {rows.map((row, index) => (
            <View key={index} style={ExpenseStyle.rowWrapper}>
              <View style={ExpenseStyle.rowHeader}>
                <Text style={ExpenseStyle.rowTitle}>Expense #{index + 1}</Text>
                <View
                  style={
                    successIndex?.includes(index)
                      ? ExpenseStyle.submittedPill
                      : ExpenseStyle.draftPill
                  }>
                  <Text
                    style={
                      successIndex?.includes(index)
                        ? ExpenseStyle.submittedPillText
                        : ExpenseStyle.draftPillText
                    }>
                    {successIndex?.includes(index) ? 'Submitted' : 'Draft'}
                  </Text>
                </View>
              </View>

              {/* Paid To and Date Paid */}
              <View style={ExpenseStyle.topRow}>
                <View style={ExpenseStyle.supplierWrapper}>
                  <View style={ExpenseStyle.dropdownWrapper}>
                  <Text style={ExpenseStyle.label}>Supplier</Text>
                  <TouchableOpacity
                    style={{...ExpenseStyle.inputWithIcon, marginRight: 5}}
                    onPress={() => toggleDropdown(index)}>
                    <VectorIcon
                      icon="FontAwesome"
                      name="user"
                      style={ExpenseStyle.iconMargin}
                      size={20}
                      color={Colors.blue_theme_Color}
                    />
                    <TextInput
                      placeholder="Enter name"
                      placeholderTextColor={Colors.white_text_color}
                      value={row.paidTo}
                      onChangeText={text =>
                        handleInputChange(index, 'paidTo', text)
                      }
                      onFocus={() => toggleDropdown(index)}
                      style={{
                        flex: 1,
                        marginLeft: 5,
                        color: Colors.white_text_color,
                      }}
                    />

                    {row?.paidTo && (
                      <TouchableOpacity
                        onPress={() => clearTypeSupplier(index)}>
                        <VectorIcon
                          icon="Entypo"
                          name="cross"
                          style={ExpenseStyle.iconMargin}
                          size={20}
                          color={Colors.blue_theme_Color}
                        />
                      </TouchableOpacity>
                    )}
                  </TouchableOpacity>
                  {dropdownVisibleIndex === index && (
                    <ScrollView
                      style={ExpenseStyle.dropdown}
                      keyboardShouldPersistTaps="always"
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}>
                      {paidToList
                        .filter(
                          option =>
                            option?.contact_category?.includes('supplier') &&
                            (option?.first_name
                              .toLowerCase()
                              .includes(row?.paidTo?.toLowerCase()) ||
                              option?.last_name
                                .toLowerCase()
                                .includes(row?.paidTo?.toLowerCase())),
                        )
                        .map((option, optionIndex) => (
                          <TouchableOpacity
                            key={optionIndex}
                            onPress={() => handleSelectJob(index, option)}
                            style={ExpenseStyle.dropdownItem}>
                            <Text style={ExpenseStyle.dropdownText}>
                              {option?.first_name} {option?.last_name}
                            </Text>
                          </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}
                  </View>
                </View>

                {/* Date Paid */}
                <View style={ExpenseStyle.datePaidWrapper}>
                  <Text style={ExpenseStyle.label}>Date Paid</Text>
                  <TouchableOpacity
                    onPress={() => {
                      handleDatePaidClick(index);
                      handleCloseAllDropdown();
                    }}
                    style={ExpenseStyle.inputWithIcon}>
                    <VectorIcon
                      icon="MaterialCommunityIcons"
                      name="calendar-month-outline"
                      style={ExpenseStyle.iconMargin}
                      size={22}
                      color={Colors.blue_theme_Color}
                    />
                    <Text style={ExpenseStyle.dateText}>
                      {row?.datePaid
                        ? new Date(row?.datePaid).toLocaleDateString()
                        : 'Select date'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Type of Expense */}
              <View style={ExpenseStyle.dropdownWrapper}>
                <Text style={ExpenseStyle.label}>Type of Expense</Text>
                <TouchableOpacity
                  style={{...ExpenseStyle.inputWithIcon}}
                  onPress={() => toggleDropdown1(index)}>
                  <VectorIcon
                    icon="FontAwesome"
                    style={ExpenseStyle.iconMargin}
                    name="money"
                    size={20}
                    color={Colors.blue_theme_Color}
                  />
                  <TextInput
                    placeholder="Expense type"
                    placeholderTextColor={Colors.white_text_color}
                    value={row.typeOfExpense}
                    onChangeText={text =>
                      handleInputChange(index, 'typeOfExpense', text)
                    }
                    onFocus={() => toggleDropdown1(index)}
                    style={{
                      flex: 1,
                      marginLeft: 5,
                      color: Colors.white_text_color,
                    }}
                  />
                  {row?.typeOfExpense && (
                    <TouchableOpacity onPress={() => clearTypeOfExpense(index)}>
                      <VectorIcon
                        icon="Entypo"
                        style={ExpenseStyle.iconMargin}
                        name="cross"
                        size={20}
                        color={Colors.blue_theme_Color}
                      />
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
                {expenseDropdownVisibleIndex === index && (
                  <ScrollView
                    style={ExpenseStyle.dropdown}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="always"
                    nestedScrollEnabled={true}>
                    {itemCodeOptions
                      .filter(
                        option =>
                          option?.Code?.toLowerCase().includes('exp') &&
                          option?.Name?.toLowerCase().includes(
                            row.typeOfExpense?.toLowerCase(),
                          ),
                      )
                      .map((option, optionIndex) => (
                        <TouchableOpacity
                          key={optionIndex}
                          onPress={() => handleSelectExpense(index, option)}
                          style={ExpenseStyle.dropdownItem}>
                          <Text style={ExpenseStyle.dropdownText}>
                            {option?.Name}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </ScrollView>
                )}
              </View>

              {/* Description */}
              <CustomTextInput
                label="Description"
                placeholder="Enter details"
                icon="text-box"
                value={row.description}
                onChangeText={text =>
                  handleInputChange(index, 'description', text)
                }
                onFocus={() => handleCloseAllDropdown()}
                style={ExpenseStyle.textArea}
              />

              {/* Cost and GST */}
              <View style={ExpenseStyle.costRow}>
                <View style={ExpenseStyle.costInputWrap}>
                  <CustomTextInput
                    label="Cost"
                    placeholder="Enter cost"
                    icon="currency-usd"
                    value={row.cost}
                    keyboardType="numeric"
                    required={true}
                    onChangeText={text => handleInputChange(index, 'cost', text)}
                    onFocus={() => handleCloseAllDropdown()}
                  />
                </View>

                <View style={ExpenseStyle.gstWrap}>
                  <Text style={ExpenseStyle.label}>GST</Text>
                  <View style={ExpenseStyle.gstBox}>
                    <Checkbox
                      status={row.gst ? 'checked' : 'unchecked'}
                      onPress={() => handleInputChange(index, 'gst', !row.gst)}
                      color={Colors.blue_theme_Color}
                      uncheckedColor="#72778A"
                    />
                  </View>
                </View>
                <View style={ExpenseStyle.iconCOntainer}>
                  {row.image ? (
                    <>
                      <Image
                        source={{uri: row.image.uri}}
                        style={ExpenseStyle.image}
                      />
                      <TouchableOpacity
                        style={
                          index == 1 && !activeSubmitIndex.includes(index)
                            ? ExpenseStyle.iconHoverOnImage1
                            : ExpenseStyle.iconHoverOnImage
                        }
                        onPress={() => handleImageRemove(index)}>
                        <VectorIcon
                          icon="Entypo"
                          name="cross"
                          size={22}
                          color={'#FFFFFFFF'}
                        />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <TouchableOpacity
                      onPress={() => openSwmsModal(index)}
                      style={ExpenseStyle.cameraButton}>
                      <VectorIcon
                        icon="FontAwesome"
                        name="camera"
                        size={21}
                        color={Colors.blue_theme_Color}
                      />
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Save and Add Buttons */}
              <View style={ExpenseStyle.buttonRow}>
                <TouchableOpacity
                  style={
                    activeSubmitIndex.includes(index) &&
                    successIndex?.includes(index)
                      ? ExpenseStyle.submittedButton
                      : ExpenseStyle.button
                  }
                  onPress={() => {
                    handleSaveRow(index);
                    handleCloseAllDropdown();
                  }}>
                  <View style={ExpenseStyle.saveButtonContent}>
                    <VectorIcon
                      icon="MaterialIcons"
                      name={
                        activeSubmitIndex.includes(index) &&
                        successIndex?.includes(index)
                          ? 'check-circle'
                          : 'save'
                      }
                      size={18}
                      color="#E4E9F3"
                    />
                    <Text style={ExpenseStyle.saveButtonText}>Save Expense</Text>
                  </View>
                </TouchableOpacity>
              </View>
              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible1}
                onRequestClose={() => setModalVisible1(false)}>
                <View style={ExpenseStyle.modalBackground}>
                  <View style={ExpenseStyle.modalContainer}>
                    <Text style={ExpenseStyle.modalText}>
                      Do you Want to add a new expense?
                    </Text>
                    <View style={{flexDirection: 'row'}}>
                      <TouchableOpacity
                        style={ExpenseStyle.button1}
                        onPress={() => handleCancel(index)}>
                        <Text style={ExpenseStyle.buttonText}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={ExpenseStyle.button1}
                        onPress={() => handleAddRow(index)}>
                        <Text style={ExpenseStyle.buttonText}>Add</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Modal>
            </View>
          ))}
        </Pressable>
      </ScrollView>

      {isCalendarVisible && (
        <View style={ExpenseStyle.calendarModal}>
          <Calendar onDayPress={day => handleDateSelect(day)} />
          <TouchableOpacity
            style={ExpenseStyle.closeModalButton}
            onPress={handleCalendarClose}>
            <Text style={{color: 'white'}}>Close</Text>
          </TouchableOpacity>
        </View>
      )}
      <BottomSheetModal
        visible={isSwmsModalVisible}
        onClose={() => setSwmsModalVisible(false)}
        onTakePhoto={handleSwmsTakePhoto}
        onSelectFromGallery={handleSwmsPickImage}
      />
      <ConfirmationAlert
        isVisible={isModalVisible}
        onClose={closeModal}
        onOK={handleOK}
        successAnimation={successAnimation}
        message="Expense Details Saved Successfully!"
      />
      <View
        style={{
          justifyContent: 'center',
          alignSelf: 'center',
          position: 'absolute',
          backgroundColor: 'transparent',
          width: '100%',
          height: 800,
        }}>
        {ExpenseLoading && (
          <ActivityIndicator color={Colors.Neon_Blue_Theme_Color} size={100} />
        )}
      </View>
      <ValidationErrorModal
        visible={showValidationModal}
        errors={currentErrors}
        onClose={() => setShowValidationModal(false)}
      />
    </View>
  );
};

export default NewExpenses;
