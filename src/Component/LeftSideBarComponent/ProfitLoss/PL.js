import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  Modal,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Button} from 'react-native-paper';
import {Calendar} from 'react-native-calendars';
import Header from '../../../ReusableComponent/Header';
import IncomePLComponent from './IncomePLComponent';
// import CostOfSaleComponent from './CostOfSaleComponent';
import OperatingExpenses from './OperatingExpenses';
import TimePeriodModal from '../../../ReusableComponent/TimePeriodModal';
import SettingsModal from '../../../ReusableComponent/SettingsModal';
import Colors from '../../../Assets/Style/Color';
import PLStyle from '../../../utils/Stylesheet/PlStyle';
import {ProfitLossApi} from '../../../Redux/API/Profit&LossApi';
import {
  checkIcon,
  filterIcon,
  resetIcon,
  settingIcon,
} from '../../../Assets/Images';

const PL = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [comparessionRange, setComparessionRange] = useState('');
  const [isStartDateModalVisible, setIsStartDateModalVisible] = useState(false);
  const [isEndDateModalVisible, setIsEndDateModalVisible] = useState(false);
  const [comparisonModal, setComparisonModal] = useState(false);
  const [settingModal, setSettingModal] = useState(false);
  const [option, setOption] = useState('');
  const {LoginData} = useSelector(state => state.Login);
  const dispatch = useDispatch();

  const {ProfitLossData, ProfitLossLoading} = useSelector(
    state => state.ProfitLoss,
  );
  const reportRows = ProfitLossData?.data?.Reports?.[0]?.Rows || [];

  // ✅ Extract income data
  const incomeSection = reportRows.find(
    section => section.RowType === 'Section' && section.Title === 'Income',
  );
  const incomeData =
    incomeSection?.Rows?.filter(row => row.RowType === 'Row') || [];

  // ✅ Extract operating expenses data
  const opExpensesSection = reportRows.find(
    section =>
      section.RowType === 'Section' &&
      section.Title === 'Less Operating Expenses',
  );
  const opExpensesData =
    opExpensesSection?.Rows?.filter(row => row.RowType === 'Row') || [];

  // ✅ Extract Gross Profit and Net Profit
  const grossProfitRow = reportRows.find(
    section =>
      section.RowType === 'Section' &&
      section.Title === '' &&
      section.Rows?.[0]?.Cells?.[0]?.Value === 'Gross Profit',
  );
  const netProfitRow = reportRows.find(
    section =>
      section.RowType === 'Section' &&
      section.Title === '' &&
      section.Rows?.[0]?.Cells?.[0]?.Value === 'Net Profit',
  );

  const grossProfit = parseFloat(
    grossProfitRow?.Rows?.[0]?.Cells?.[1]?.Value || '0',
  );
  const netProfit = parseFloat(
    netProfitRow?.Rows?.[0]?.Cells?.[1]?.Value || '0',
  );
  const totalMonth = incomeData.reduce(
    (acc, row) => acc + parseFloat(row.Cells[1].Value || '0'),
    0,
  );

  const opExpensesTotal = opExpensesData.reduce(
    (acc, row) => acc + parseFloat(row.Cells[1].Value || '0'),
    0,
  );
  const opExpensesYearPercentage =
    grossProfit > 0 ? (opExpensesTotal / grossProfit) * 100 : 0;

  const opExpenseData = opExpensesData.map((row, index) => {
    const expenseValue = parseFloat(row.Cells[1].Value || '0');
    const expensePercentage =
      grossProfit > 0
        ? ((expenseValue / grossProfit) * 100).toFixed(2)
        : '0.00';

    return {
      id: `${row.Cells[0].Value}_${index}`, // Unique ID
      title: row.Cells[0].Value,
      month: row.Cells[1].Value,
      yearPercentage: expensePercentage,
    };
  });

  // ✅ Calendar date selection
  const handleDayPress = (day, type) => {
    if (type === 'start') {
      setStartDate(day.dateString);
      setIsStartDateModalVisible(false);
    } else {
      setEndDate(day.dateString);
      setIsEndDateModalVisible(false);
    }
  };

  const handleSelectTimePeriod = async period => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth(); // 0 = Jan, 3 = April

    const getStartOfQuarter = (year, month) => {
      const quarterStartMonth = Math.floor(month / 3) * 3;
      return new Date(year, quarterStartMonth, 1);
    };

    const getEndOfQuarter = (year, month) => {
      const start = getStartOfQuarter(year, month);
      return new Date(start.getFullYear(), start.getMonth() + 3, 0);
    };

    // Format date safely (no timezone issues)
    const formatAPIDate = date => {
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, '0');
      const day = `${date.getDate()}`.padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    let fromDate, toDate;

    switch (period.label) {
      case 'This month':
        fromDate = new Date(currentYear, currentMonth, 1);
        toDate = new Date(currentYear, currentMonth + 1, 0);
        break;

      case 'Last month': {
        const lastMonthDate = new Date(currentYear, currentMonth - 1, 1);
        const lastYear = lastMonthDate.getFullYear();
        const lastMonth = lastMonthDate.getMonth();
        fromDate = new Date(lastYear, lastMonth, 1);
        toDate = new Date(lastYear, lastMonth + 1, 0);
        break;
      }

      case 'This quarter':
        fromDate = getStartOfQuarter(currentYear, currentMonth);
        toDate = getEndOfQuarter(currentYear, currentMonth);
        break;

      case 'Last quarter': {
        const lastQuarterDate = new Date(currentYear, currentMonth - 3, 1);
        const year = lastQuarterDate.getFullYear();
        const month = lastQuarterDate.getMonth();
        fromDate = getStartOfQuarter(year, month);
        toDate = getEndOfQuarter(year, month);
        break;
      }

      case 'This financial year':
        fromDate = new Date(
          currentMonth < 6 ? currentYear - 1 : currentYear,
          6,
          1,
        );
        toDate = new Date(
          currentMonth < 6 ? currentYear : currentYear + 1,
          5,
          30,
        );
        break;

      case 'Last financial year': {
        const fyStart = new Date(
          currentMonth < 6 ? currentYear - 2 : currentYear - 1,
          6,
          1,
        );
        const fyEnd = new Date(
          currentMonth < 6 ? currentYear - 1 : currentYear,
          5,
          30,
        );
        fromDate = fyStart;
        toDate = fyEnd;
        break;
      }

      case 'Month to date':
        fromDate = new Date(currentYear, currentMonth, 1);
        toDate = today;
        break;

      case 'Quarter to date':
        fromDate = getStartOfQuarter(currentYear, currentMonth);
        toDate = today;
        break;

      case 'Year to date':
        fromDate = new Date(
          currentMonth < 6 ? currentYear - 1 : currentYear,
          6,
          1,
        );
        toDate = today;
        break;

      default:
        console.warn('Unknown period label:', period.label);
        return;
    }

    const formattedFromDate = formatAPIDate(fromDate);
    const formattedToDate = formatAPIDate(toDate);

    setStartDate(formattedFromDate);
    setEndDate(formattedToDate);
    setComparessionRange(period.range);
    setComparisonModal(false);
  };

  const handleSelectOption = selectedOption => {
    setOption(selectedOption);
    const id = LoginData?.user?.id;
    if (startDate && endDate) {
      const postData = {
        franchise_id: id,
        fromDate: startDate,
        toDate: endDate,
        paymentsOnly: selectedOption === 'Cash' ? true : false,
      };
      dispatch(ProfitLossApi(postData)).then(res => {
        setSettingModal(false);
      });
    } else {
      Alert.alert(
        'Start date and end date must be selected before applying the filter.',
      );
      setSettingModal(false);
    }
  };

  const handleFilterProfitLoss = async () => {
    const id = LoginData?.user?.id;
    const postData = {
      franchise_id: id,
      fromDate: startDate,
      toDate: endDate,
      paymentsOnly: option === 'Cash' ? true : false,
    };

    await dispatch(ProfitLossApi(postData)).then(res => {
      // console.log(res, 'Profit Loss API response');
    });
  };

  return (
    <View style={PLStyle.container}>
      <Header notificationIcon={true} />
      {ProfitLossLoading && (
        <View style={PLStyle.loaderContainer}>
          <ActivityIndicator color={Colors.Neon_Blue_Theme_Color} size={100} />
        </View>
      )}
      <Text style={PLStyle.title}>Profit & Loss (PL)</Text>

      <View style={PLStyle.dateFilterContainer}>
        <View style={PLStyle.dateRangeContainer}>
          <View style={PLStyle.dateInputRow}>
            <TouchableOpacity
              style={PLStyle.dateInputBox}
              onPress={() => setIsStartDateModalVisible(true)}>
              <TextInput
                style={PLStyle.dateInput}
                value={startDate}
                placeholder="Start Date"
                placeholderTextColor="#ccc"
                editable={false}
              />
            </TouchableOpacity>
            <Text style={PLStyle.toText}> - </Text>
            <TouchableOpacity
              style={PLStyle.dateInputBox}
              onPress={() => setIsEndDateModalVisible(true)}>
              <TextInput
                style={PLStyle.dateInput}
                value={endDate}
                placeholder="End Date"
                placeholderTextColor="#ccc"
                editable={false}
              />
            </TouchableOpacity>
          </View>
          <Button
            mode="contained"
            style={PLStyle.resetButton}
            contentStyle={PLStyle.resetButtonContent}
            labelStyle={PLStyle.resetButtonLabel}
            onPress={() => {
              setStartDate('');
              setEndDate('');
            }}>
            Reset
          </Button>
        </View>
        <View style={PLStyle.applyButtonWrapper}>
          <Button
            mode="contained"
            style={PLStyle.applyButton}
            onPress={() => setComparisonModal(true)}
            icon={filterIcon}>
            Filter
          </Button>
          <Button
            mode="contained"
            style={PLStyle.applyButton}
            onPress={() => setSettingModal(true)}
            icon={settingIcon}>
            Settings
          </Button>
          <Button
            mode="contained"
            style={PLStyle.applyButton}
            onPress={handleFilterProfitLoss}
            icon={checkIcon}>
            Apply
          </Button>
        </View>
      </View>

      {/* 🔽 Main Scrollable Content */}
      <ScrollView
        style={PLStyle.contentContainer}
        showsVerticalScrollIndicator={false}>
        <View style={PLStyle.sectionCard}>
          <IncomePLComponent
            data={incomeData.map((row, index) => {
              const value = parseFloat(row.Cells[1].Value || '0');
              return {
                id: `${row.Cells[0].Value}_${index}`,
                title: row.Cells[0].Value,
                month: row.Cells[1].Value,
                yearPercentage:
                  grossProfit > 0
                    ? ((value / grossProfit) * 100).toFixed(2)
                    : '0.00',
              };
            })}
            totalMonth={totalMonth}
            comparessionRange={comparessionRange}
            totalYearPercentage={
              totalMonth > 0
                ? ((grossProfit / totalMonth) * 100).toFixed(2)
                : '0.00'
            }
          />
        </View>

        {/* ❌ CostOfSaleComponent commented for now – data not extracted */}
        {/* <CostOfSaleComponent cosData={cosData} CostotalMonth={...} CostotalYearPercentage={...} /> */}

        {/* 🧮 Gross Profit */}
        <View style={PLStyle.highlightCard}>
          <View style={PLStyle.tableRow}>
            <View style={PLStyle.cell1}>
              <Text style={PLStyle.totalBoldText1}>Gross Profit</Text>
            </View>
            <View style={PLStyle.cell2}>
              <Text style={PLStyle.rowText}>$ {grossProfit.toFixed(2)}</Text>
            </View>
            <View style={PLStyle.cell3}>
              <Text style={PLStyle.rowText}>
                {totalMonth > 0
                  ? ((grossProfit / totalMonth) * 100).toFixed(2)
                  : '0.00'}
                %
              </Text>
            </View>
          </View>
        </View>

        {/* 🧾 Operating Expenses */}
        <View style={PLStyle.sectionCard}>
          <OperatingExpenses
            opExpenseData={opExpenseData}
            OpExpensetotalMonth={opExpensesTotal.toFixed(2)}
            OpExpensetotalYearPercentage={opExpensesYearPercentage.toFixed(2)}
          />
        </View>

        {/* 🧮 Net Profit */}
        <View style={PLStyle.netCard}>
          <View style={PLStyle.tableRow}>
            <View style={PLStyle.cell1}>
              <Text style={PLStyle.netProfit}>Net Profit</Text>
            </View>
            <View style={PLStyle.cell2}>
              <Text style={PLStyle.netProfit}>$ {netProfit.toFixed(2)}</Text>
            </View>
            <View style={PLStyle.cell3}>
              <Text style={PLStyle.netProfit}>
                {totalMonth > 0
                  ? ((netProfit / totalMonth) * 100).toFixed(2)
                  : '0.00'}
                %
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 📅 Start/End Date Calendar Modals */}
      <Modal
        visible={isStartDateModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsStartDateModalVisible(false)}>
        <View style={PLStyle.modalContainer}>
          <View style={PLStyle.modalContent}>
            <Calendar
              onDayPress={day => handleDayPress(day, 'start')}
              markedDates={{
                [startDate]: {selected: true, selectedColor: 'blue'},
              }}
            />
            <TouchableOpacity
              style={PLStyle.closeButton}
              onPress={() => setIsStartDateModalVisible(false)}>
              <Text style={PLStyle.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        visible={isEndDateModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsEndDateModalVisible(false)}>
        <View style={PLStyle.modalContainer}>
          <View style={PLStyle.modalContent}>
            <Calendar
              onDayPress={day => handleDayPress(day, 'end')}
              markedDates={{[endDate]: {selected: true, selectedColor: 'blue'}}}
            />
            <TouchableOpacity
              style={PLStyle.closeButton}
              onPress={() => setIsEndDateModalVisible(false)}>
              <Text style={PLStyle.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔳 Time Filter and Settings */}
      <TimePeriodModal
        visible={comparisonModal}
        onClose={() => setComparisonModal(false)}
        setComparisonModal={setComparisonModal}
        onSelectTimePeriod={handleSelectTimePeriod}
      />
      <SettingsModal
        visible={settingModal}
        onClose={() => setSettingModal(false)}
        onSelectOption={handleSelectOption}
      />
    </View>
  );
};

export default PL;
