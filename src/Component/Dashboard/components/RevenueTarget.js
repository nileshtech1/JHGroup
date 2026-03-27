import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import DashboardStyle from '../../../utils/Stylesheet/DashboardStyle';

const RevenueTarget = ({target, booked, actual, percentage, navigation}) => {
  return (
    <>
      <View style={DashboardStyle.rowContainer}>
        <View style={DashboardStyle.rowItem}>
          <Text style={DashboardStyle.rowLabel}>Target</Text>
          <Text style={DashboardStyle.rowValue}>${target?.toFixed(2)}</Text>
          <Text style={DashboardStyle.percentageLabel}>{target ? '100%' : '0%'}</Text>
        </View>
        <View style={DashboardStyle.rowItem}>
          <Text style={DashboardStyle.rowLabel}>Booked</Text>
          <Text style={DashboardStyle.rowValue}>${booked?.toFixed(2)}</Text>
          <Text style={DashboardStyle.percentageLabel}>{percentage?.bookedPercentage}%</Text>
        </View>
        <View style={DashboardStyle.rowItem}>
          <Text style={DashboardStyle.rowLabel}>Actual</Text>
          <Text style={DashboardStyle.rowValue}>${actual?.toFixed(2)}</Text>
          <Text style={DashboardStyle.percentageLabel}>{percentage?.paidPercentage}%</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={DashboardStyle.plButton} 
        onPress={() => navigation.navigate('P/L')}>
        <View style={DashboardStyle.buttonContent}>
          <Text style={DashboardStyle.plButtonText}>FY P/L</Text>
        </View>
      </TouchableOpacity>
    </>
  );
};

export default RevenueTarget;
