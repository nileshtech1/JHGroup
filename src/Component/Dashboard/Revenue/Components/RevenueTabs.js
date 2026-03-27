import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import RevenueRevenueStyle from '../../../../utils/Stylesheet/RevenueRevenueStyle';
import Quotes from '../Quotes';
import PaidInvoice from '../PaidInvoice';
import UnpaidInvoice from '../UnpaidInvoice';

const RevenueTabs = ({ activeTab, setActiveTab }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 'Quotes':
        return <Quotes />;
      case 'Paid':
        return <PaidInvoice />;
      case 'Unpaid':
        return <UnpaidInvoice />;
      default:
        return null;
    }
  };

  return (
    <View style={RevenueRevenueStyle.tabContainer}>
      <View style={RevenueRevenueStyle.tabHeader}>
        {['Unpaid', 'Quotes', 'Paid'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              RevenueRevenueStyle.tabButton,
              activeTab === tab && RevenueRevenueStyle.activeTab,
            ]}
            onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                RevenueRevenueStyle.tabText,
                activeTab === tab && RevenueRevenueStyle.activeTabText,
              ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={RevenueRevenueStyle.tabContent}>{renderContent()}</View>
    </View>
  );
};

export default RevenueTabs;
